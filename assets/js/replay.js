import { h, fetchJSON, url } from './data.js';
import { THREE } from './stage.js?v=mv45';
import { loadPress, loadCrush } from './replay-mesh.js?v=mv45';
import { makeRig, disposeTree } from './press-rig.js?v=mv45';
import { PathView } from './path-view.js?v=mv45';

const names = {hump_pad:'Palm Press', hump_press:'Flat Press', grip_pistons:'Side Grip', press:'Crush', pistons:'Squeeze'};
const button = (label, fn, style='') => h('button.btn'+style, {type:'button', onclick:fn}, label);
const force = n => Math.round(n).toLocaleString('en-US')+'\u00a0N';
const direction = () => new THREE.Vector3(-.69,.47,-.9).normalize();

export class ReplayPanel {
  constructor({stage, host, onTest}) {
    this.stage = stage;
    this.host = host;
    this.onTest = onTest;
    this.root = new THREE.Group();
    this.root.rotation.x = -Math.PI/2;
    this.trace = new PathView(stage, this.root);
    this.life = new AbortController();
    this.rigVisible = true;
    this.mode = 'Model';
    this.marker = h('span.failure-site', {'aria-hidden':'true', hidden:true});
    this.placeMarker = () => {
      const t = this.test;
      const atSite = t.frames ? this.value === t.onset : this.value === this.max && t.limit;
      if (!this.current || !atSite) {
        this.marker.hidden = true;
        return;
      }
      const point = this.root.localToWorld(new THREE.Vector3(...t.point));
      const {x,y,front} = this.stage.project(point);
      this.marker.hidden = !front;
      this.marker.style.transform = 'translate('+x+'px,'+y+'px) translate(-50%,-50%)';
    };
  }

  async open({replay, test, render}) {
    if (render === 'path' || render === 'path-stress') this.mode = 'Path Traced';
    if (render === 'stress') this.mode = 'Stress';
    this.tracedStress = render === 'path-stress';
    this.base = 'sim/replays/'+encodeURIComponent(replay)+'/';
    const signal = this.life.signal;
    const run = this.run = await fetchJSON(this.base+'run.json', {signal});
    if (run.geometry !== replay) throw new Error('The study uses a different model.');
    this.press = await loadPress(run, this.base, signal);
    signal.throwIfAborted();
    this.cases = [...run.cases, ...(run.crush || [])];
    this.choices = this.cases.map(t => button(names[t.key], () => this.select(t), '.case-button'));
    this.body = h('div.playback');
    this.host.replaceChildren(h('div.test-switch', {role:'group','aria-label':'Test'},this.choices),this.body);
    await this.select(this.cases.find(t => t.key === test) || this.cases[0]);
  }

  async select(test) {
    this.pause();
    this.trace.stop();
    this.pending?.abort();
    const {signal} = this.pending = new AbortController();
    this.test = test;
    this.choices.forEach((btn,i) => btn.setAttribute('aria-pressed', String(this.cases[i] === test)));
    if (this.current && this.current !== this.press) disposeTree(this.current.group);
    this.current = null;
    this.press.group.removeFromParent();
    disposeTree(this.rig?.root);
    this.rig = null;
    this.stage.invalidate();
    if (test.frames) {
      this.body.replaceChildren(h('p.panel-lede', {role:'status'},'Loading '+test.frames.length+' Frames…'));
      try {
        const result = await loadCrush(test, this.base, signal);
        if (signal.aborted) return;
        this.current = result;
      } catch (error) {
        if (signal.aborted) return;
        this.body.replaceChildren(h('p.note.is-bad', {role:'alert'},'Couldn’t load this recording.'),
          button('Try Again', () => this.select(test)));
        return;
      }
    } else this.current = this.press;
    this.rig = makeRig(test);
    this.rig.root.visible = this.rigVisible;
    this.root.add(this.current.group,this.rig.root);
    this.controls();
    this.draw(test.frames ? test.onset : 0);
    if (this.shown) this.frame();
  }

  controls() {
    const t = this.test, crush = !!t.frames;
    this.max = crush ? t.frames.length-1 : 100;
    this.start = button('Play', () => this.playing ? this.pause() : this.play(), '.btn-primary');
    this.metric = h('output');
    this.caption = h('span');
    this.range = h('input', {type:'range', min:0, max:this.max, step:1, 'aria-label':crush ? 'Frame' : 'Load Percentage',
      oninput: e => { this.pause(); this.draw(+e.target.value); }});
    const reviewedLoad = crush || !!t.limit;
    if (!reviewedLoad && this.mode === 'Stress') this.mode = 'Model';
    if (!reviewedLoad) this.tracedStress = false;
    const modes = reviewedLoad ? ['Model','Stress','Path Traced'] : ['Model','Path Traced'];
    const views = modes.map(mode => button(mode, () => {
      this.mode = mode;
      if (mode === 'Path Traced') this.pause();
      markMode();
      this.draw(this.value);
    },'.mode-button'));
    this.trace.status = h('span.trace-note', {role:'status'});
    this.legend = h('div.heat-key', h('span','0%'),h('i'),h('span','100%'));
    const stressToggle = h('label.sim-check',h('input',{type:'checkbox', checked:this.tracedStress, onchange:e=>{
      this.tracedStress = e.target.checked;
      markMode();
      this.draw(this.value);
    }}),'Stress Colors');
    const markMode = () => {
      views.forEach((b,i) => b.setAttribute('aria-pressed',String(modes[i] === this.mode)));
      this.onTest?.(t.key, this.mode === 'Path Traced' ? (this.tracedStress ? 'path-stress' : 'path') :
        this.mode === 'Stress' ? 'stress' : '');
      stressToggle.hidden = !reviewedLoad || this.mode !== 'Path Traced';
      this.legend.hidden = !this.stressVisible();
      this.trace.status.hidden = this.mode !== 'Path Traced';
    };
    markMode();
    const check = (label, initial, change) => h('label.sim-check',
      h('input', {type:'checkbox', checked:initial, onchange:e => change(e.target.checked)}),label);
    const rig = check('Test Rig', this.rigVisible, checked => {
      this.rig.root.visible = this.rigVisible = checked;
      this.stage.shadow.visible = !checked;
      this.stage.invalidate();
    });
    this.scale = 1;
    const magnify = !crush && t.scale>1 && check('Motion ×'+t.scale, false, checked => {
      this.scale = checked ? t.scale : 1;
      this.draw(this.value);
    });
    const jump = button(crush ? 'First Crack' : t.limit ? 'At Limit' : 'End', () => {
      this.pause();
      this.draw(crush ? t.onset : this.max);
    },'.btn-quiet');
    const note = crush ? h('p.sim-caution','Unreviewed simulation. Motion after the first crack is illustrative.') :
      t.note ? h('p.sim-caution',t.note) : null;
    const grip = t.tools?.length === 2;
    const summary = crush
      ? h('p',t.force.replace('; a finer mesh says', '. A finer mesh puts it at'))
      : t.limit ? h('p','The '+t.role+' reaches its estimated material limit at about '+force(t.limit)+(grip ? ' per side.' : '.')+
        (t.joint && t.joint < t.limit ? ' A modeled joint may give way sooner, around '+force(t.joint)+'.' : '')) : null;
    const method = crush ?
      'A rigid '+(t.key === 'press' ? 'plate presses down on the shell' : 'pair of pistons squeezes the sides')+
        '. The solver removes failed elements. The shell can pass through internal parts, and the model loses energy accuracy as crushing continues. Real plastic can bend further before cracking.' :
      'The solver scales displacement and stress linearly as the load rises. The replay stops before any fracture. The detailed model follows nearby points on the solved mesh. Untested parts stay still.';
    const link = this.onTest ?
      h('a',{href:url('mouse.html?id='+encodeURIComponent(this.run.id))},'View Model and Downloads') :
      h('a',{href:url('simulations.html?model='+encodeURIComponent(this.run.id)+'&test='+t.key)},'All Simulations');
    this.body.replaceChildren(
      h('div.sim-reading', this.metric,this.caption),
      h('div.sim-transport',this.start,this.range,jump),
      h('div.sim-mode', {role:'group','aria-label':'Rendering'},views),
      this.legend,this.trace.status,
      h('div.sim-options',rig,magnify,stressToggle),
      h('section.sim-summary',h('h2',crush ? 'First Crack' : t.limit ? 'Linear Estimate' : 'Motion Only'),
        note,summary, reviewedLoad ? h('p','Physical testing is needed to confirm these estimates.') : null,
        !crush && !this.press.detailed ? h('p','Showing the solver mesh because the detailed model is unavailable.') : null,
        h('details.disc',h('summary','How to Read This Test'),h('div.disc-body',
          h('p',method),
          (crush || t.limit) ? h('p','The red ring marks the predicted starting location on the undeformed shell. It can also mark a surface inside the model.') : null,
          reviewedLoad ? h('p','The stress view shows the solver mesh. Blue is low stress, red is the material limit and gray marks areas excluded from the calculation.') : null,
          crush ? h('p','The first crack starts '+t.location+'. The press and grip studies use different contact and material assumptions.') :
            h('p','Motion magnification affects only displacement on screen. Force and model dimensions stay unchanged.')))),
      h('div.sim-target', link)
    );
  }

  stressVisible() {
    return this.mode === 'Stress' || (this.mode === 'Path Traced' && this.tracedStress);
  }

  draw(value) {
    const test = this.test;
    this.value = value;
    this.range.value = value;
    const progress = test.frames ? value : value/100;
    if (test.frames) {
      const [,travel,phase] = test.frames[value];
      this.metric.textContent = Math.max(0,travel).toFixed(2)+' mm';
      const label = value === test.onset ? 'First Crack' : ({press:'Pressing',retract:'Retracting',flight:'Released'})[phase] || 'Travel';
      this.caption.textContent = label+', Frame '+(value+1)+' of '+test.frames.length;
    } else {
      this.metric.textContent = test.limit ? force(test.limit*progress) : value+'%';
      this.caption.textContent = test.limit ? value+'% of Limit'+(test.tools.length === 2 ? ', per Side' : '') : 'Replay Progress';
    }
    this.range.setAttribute('aria-valuetext',this.metric.textContent+', '+this.caption.textContent);
    this.start.textContent = this.playing ? 'Pause' : value === this.max ? 'Replay' : 'Play';
    this.current.draw(test, progress, this.scale, this.stressVisible());
    this.rig.move(progress, this.scale);
    this.syncTrace();
    this.stage.invalidate();
  }

  syncTrace() {
    if (this.shown && this.mode === 'Path Traced' && !this.playing) this.trace.start();
    else this.trace.stop();
    if (this.playing && this.mode === 'Path Traced') this.trace.status.textContent = 'Pause to refine the lighting.';
  }

  play() {
    this.playing = true;
    if (this.value === this.max) this.value = 0;
    const {frames} = this.test;
    const initial = frames ? frames[this.value][0]*1000 : this.value*50;
    const start = performance.now()-initial;
    this.draw(this.value);
    const step = now => {
      const elapsed = now-start;
      let value = this.value;
      if (frames) {
        while (value < this.max && frames[value+1][0]*1000 <= elapsed) value++;
      } else value = Math.min(this.max, Math.max(value, Math.floor(elapsed/50)));
      if (value !== this.value) this.draw(value);
      if (value === this.max) this.pause();
      else this.animation = requestAnimationFrame(step);
    };
    this.animation = requestAnimationFrame(step);
  }

  pause() {
    if (!this.playing) return;
    cancelAnimationFrame(this.animation);
    this.playing = false;
    this.start.textContent = this.value === this.max ? 'Replay' : 'Play';
    this.syncTrace();
    this.stage.invalidate();
  }

  frame() {
    const {min,max} = this.press.bounds;
    const bounds = new THREE.Box3(new THREE.Vector3(min.x,-2,-max.y),new THREE.Vector3(max.x,max.z+13,-min.y));
    this.stage.setBounds(bounds,{shadow:!this.rigVisible});
    this.stage.setLight('studio');
    this.stage.frame(direction(),1.14);
  }

  show() {
    this.shown = true;
    if (this.root.parent !== this.stage.scene) this.stage.scene.add(this.root);
    this.stage.host.append(this.marker);
    this.stage.onFrame.add(this.placeMarker);
    this.frame();
    if (this.current) this.syncTrace();
  }

  hide() {
    this.shown = false;
    this.pause();
    this.trace.stop();
    this.stage.onFrame.delete(this.placeMarker);
    this.marker.remove();
    this.root.removeFromParent();
    this.stage.invalidate();
  }

  dispose() {
    this.hide();
    this.life.abort();
    this.pending?.abort();
    if (this.current !== this.press) disposeTree(this.current?.group);
    disposeTree(this.rig?.root);
    disposeTree(this.press?.group);
  }
}
