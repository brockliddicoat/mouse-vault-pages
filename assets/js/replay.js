import { loadControls } from './load-control.js?v=mv51';
import { h, fetchJSON, url } from './data.js';
import { THREE } from './stage.js?v=mv51';
import { loadPress, loadCrush } from './replay-mesh.js?v=mv51';
import { makeRig, disposeTree } from './press-rig.js?v=mv51';
import { PathView } from './path-view.js?v=mv51';
import { LiveLight } from './live-light.js?v=mv51';
import { FractureView } from './fracture-view.js?v=mv51';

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
    this.mode = 'Path Traced';
    this.live = new LiveLight(stage);
    stage.canvas.addEventListener('webglcontextrestored',()=>{
      if(this.shown && this.current && this.mode==='Path Traced'){
        this.syncTrace();
        this.stage.invalidate();
      }
    },{signal:this.life.signal});
    this.fractures = new FractureView(stage);
    this.highlight = true;
    this.xray = false;
    this.speed = 1;
    this.targets = new Map();
    this.stopMode = 'end';
    this.onVisibility = () => { if (document.hidden) this.pause(); };
    this.marker = h('span.failure-site', {'aria-hidden':'true', hidden:true});
    this.placeMarker = () => {
      const t = this.test;
      if (this.current && this.xray && this.highlight && t.frames) this.fractures.draw(this.current,this.value);
      else this.fractures.hide();
      const atSite = t.frames ? this.pose === t.onset : this.value === this.max && t.limit;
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
    if (render === 'model') this.mode = 'Model';
    if (render === 'path' || render === 'path-stress') this.mode = 'Path Traced';
    if (render === 'stress') this.mode = 'Stress';
    this.tracedStress = render === 'path-stress';
    this.base = 'sim/replays/'+encodeURIComponent(replay)+'/';
    const signal = this.life.signal;
    const run = this.run = await fetchJSON(this.base+'run.json?v=mv51', {signal});
    if (run.geometry !== replay) throw new Error('The study uses a different model.');
    this.press = await loadPress(run, this.base, signal);
    signal.throwIfAborted();
    this.cases = [...run.cases, ...(run.crush || [])];
    this.directions = run.crush?.length ? run.crush : run.cases;
    this.choices = this.directions.map((t,i) => button(names[t.key], () => {
      if (this.current && this.direction===i) return;
      const cases=this.test?.frames ? this.run.crush : this.run.cases;
      this.select(cases[i] || t);
    }, '.case-button'));
    this.body = h('div.playback');
    this.host.replaceChildren(h('div.test-switch', {role:'group','aria-label':'Test'},this.choices),this.body);
    await this.select(this.cases.find(t => t.key === test) || run.crush?.[0] || this.cases[0]);
  }

  async select(test) {
    this.pause();
    this.trace.stop();
    this.live.clear();
    this.stage.host.removeAttribute('data-trace');
    this.fractures.hide();
    this.pending?.abort();
    const {signal} = this.pending = new AbortController();
    this.test = test;
    this.direction = (test.frames ? this.run.crush : this.run.cases).indexOf(test);
    this.choices.forEach((btn,i) => btn.setAttribute('aria-pressed', String(this.direction === i)));
    if (this.current && this.current !== this.press) disposeTree(this.current.group);
    this.current = null;
    this.press.group.removeFromParent();
    disposeTree(this.rig?.root);
    this.rig = null;
    this.stage.invalidate();
    if (test.frames) {
      this.body.replaceChildren(h('p.panel-lede', {role:'status'},'Loading '+test.frames.length+' Frames…'));
      try {
        const result = await loadCrush(test, this.base, signal,this.press.product);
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
    this.draw(0);
    if (this.shown) this.frame();
  }

  controls() {
    const t = this.test, crush = !!t.frames;
    this.max = crush ? t.frames.length-1 : 100;
    this.clock = new Float64Array(this.max+1);
    if (crush) {
      this.flight = t.frames.findIndex(row => row[2] === 'flight');
      this.peak = t.frames.reduce((j,row,i) => row[1] > t.frames[j][1] ? i : j, 0);
      // A short lead-in, a hold at the first crack and slow motion during
      // flight. Every frame remains individually addressable.
      this.debris = t.key === 'pistons' ? t.pieces[0].first : Math.max(t.onset,this.peak-3);
      for (let i=1;i<=this.max;i++) {
        const dt = (t.frames[i][0]-t.frames[i-1][0])*1000;
        const duration = i <= t.onset ? 1600/t.onset : i === t.onset+1 ? 700 :
          i >= this.flight ? Math.max(42,dt*10) : Math.max(55,dt*.75);
        this.clock[i] = this.clock[i-1]+duration;
      }
    } else for (let i=1;i<=this.max;i++) this.clock[i]=i*60;
    const speed = h('select',{'aria-label':'Playback Speed',onchange:e=>{this.speed=Number(e.target.value);}},
      [.25,.5,1,2].map(v=>h('option',{value:v,selected:v===this.speed},v+'×')));
    this.frameBack = button('−',()=>{this.pause();this.draw(Math.max(0,this.value-1));});
    this.frameNext = button('+',()=>{this.pause();this.draw(Math.min(this.max,this.value+1));});
    this.frameBack.setAttribute('aria-label','Previous Frame');
    this.frameNext.setAttribute('aria-label','Next Frame');
    this.frameInfo = h('span.frame-info');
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
      markMode();
      this.draw(this.value);
    },'.mode-button'));
    this.trace.status = h('span.trace-note');
    this.legend = h('div.heat-key', h('span','0%'),h('i'),h('span','100%'));
    const stressToggle = h('label.sim-check',h('input',{type:'checkbox', checked:this.tracedStress, onchange:e=>{
      this.tracedStress = e.target.checked;
      markMode();
      this.draw(this.value);
    }}),'Stress Colors');
    const markMode = () => {
      views.forEach((b,i) => b.setAttribute('aria-pressed',String(modes[i] === this.mode)));
      this.onTest?.(t.key, this.mode === 'Path Traced' ? (this.tracedStress ? 'path-stress' : 'path') :
        this.mode === 'Stress' ? 'stress' : 'model');
      stressToggle.hidden = !reviewedLoad || this.mode !== 'Path Traced';
      this.legend.hidden = !this.stressVisible();
      this.trace.status.hidden = this.mode !== 'Path Traced';
    };
    markMode();
    const check = (label, initial, change) => h('label.sim-check',
      h('input', {type:'checkbox', checked:initial, onchange:e => change(e.target.checked)}),label);
    const fitRig=button('Fit Press',()=>{
      const box=new THREE.Box3().setFromObject(this.rig.root);
      this.stage.fit(box,1.04);
    },'.fit-press');
    fitRig.hidden=!this.rigVisible;
    const rig = check('Test Rig', this.rigVisible, checked => {
      this.rig.root.visible = this.rigVisible = checked;
      fitRig.hidden=!checked;
      this.stage.shadow.visible = !checked && this.mode!=='Path Traced';
      this.draw(this.value);
    });
    this.scale = crush ? 1 : t.scale;
    const xray = crush && check('X-Ray Trails',this.xray,checked => {
      this.xray=checked;
      this.stage.invalidate();
    });
    if (crush) xray.hidden = !this.highlight;
    const highlights = crush && check('Highlights',this.highlight,checked => {
      this.highlight=checked;
      xray.hidden=!checked;
      this.draw(this.value);
    });
    const magnify = !crush && t.scale>1 && check('Motion ×'+t.scale, true, checked => {
      this.scale = checked ? t.scale : 1;
      this.draw(this.value);
    });
    const settings=loadControls(this);
    const skip=crush ? button('Debris',()=>{
      this.pause();
      this.draw(this.debris);
      if(this.stopAt.at===this.max)this.play();
    },'.btn-quiet') : null;
    const note = crush ? h('p.sim-caution','Contact-corrected replay. Motion after the first crack is illustrative.') :
      t.note ? h('p.sim-caution',t.note) : null;
    const grip = t.tools?.length === 2;
    const summary = crush
      ? h('p',t.force.replace('; a finer mesh says', '. A finer mesh puts it at'))
      : t.limit ? h('p','The '+t.role+' reaches its estimated material limit at about '+force(t.limit)+(grip ? ' per side.' : '.')+
        (t.joint && t.joint < t.limit ? ' A modeled joint may give way sooner, around '+force(t.joint)+'.' : '')) : null;
    const method = crush ?
      'Before the first break, target loads interpolate between recorded samples. First Break shows the event force and travel with the first saved cracked frame. Later targets use the first saved frame at or above the requested load. A rigid '+(t.key === 'press' ? 'plate presses down on the shell' : 'pair of pistons squeezes the sides')+
        '. The solver removes failed elements. The original study omitted some contacts. To keep the parts separated, a second pass adjusts the displayed positions at each frame, including the starting fit. It can redirect debris substantially. This does not recalculate forces, stresses or the first crack. Energy estimates lose accuracy during crushing.' :
      'The solver scales displacement and stress linearly as the load rises. The replay stops before any fracture. The detailed model follows nearby points on the solved mesh. Untested parts stay still.';
    const link = this.onTest ?
      h('a',{href:url('mouse.html?id='+encodeURIComponent(this.run.id))},'View Model and Downloads') :
      h('a',{href:url('simulations.html?model='+encodeURIComponent(this.run.id)+'&test='+t.key)},'All Simulations');
    this.body.replaceChildren(...[
      settings,
      h('div.sim-reading', this.metric,this.caption),
      h('div.sim-transport',this.start,this.range,skip),
      h('div.sim-timing', this.frameBack, this.frameInfo, this.frameNext, speed),
      h('div.sim-mode', {role:'group','aria-label':'Rendering'},views),
      this.legend,this.trace.status,
      h('div.sim-options',rig,fitRig,magnify,highlights,xray,stressToggle),
      crush ? h('p.fragment-key',h('span','Fractures'),h('span','Loose Pieces')) : null,
      h('section.sim-summary',h('h2',crush ? 'First Break' : t.limit ? 'Linear Estimate' : 'Motion Only'),
        note,summary, reviewedLoad ? h('p','Physical testing is needed to confirm these estimates.') : null,
        !crush && !this.press.detailed ? h('p','Showing the solver mesh because the detailed model is unavailable.') : null,
        h('details.disc',h('summary','How to Read This Test'),h('div.disc-body',
          h('p',method),
          (crush || t.limit) ? h('p','The red ring marks the predicted starting location on the undeformed shell. It can also mark a surface inside the model.') : null,
          reviewedLoad ? h('p','The stress view shows the solver mesh. Blue is low stress, red is the material limit and gray marks areas excluded from the calculation.') : null,
          h('p','In Path Traced mode, motion uses a 1 mm grid for indirect light. Pause to trace the full mesh. Surface finishes and wear are illustrative. Batteries and board-mounted components are omitted.'),
          crush ? h('p','The intact scan follows the recorded motion. At failure, the fracture mesh shows the splits. Wheel motion is fitted for display and contributes no load. Highlights mark exposed fracture faces and detached pieces. X-Ray Trails also shows hidden pieces and their recent paths through the shell. Flight plays in slow motion.') : null,
          t.key==='press' ? h('p','The glass plate shows the contact area. Its reflections and focused light approximate a beveled glass sheet. The solver treats the plate as rigid.') : null,
          crush ? h('p','The first crack starts '+t.location+'. The press and grip studies use different contact and material assumptions.') :
            h('p','Motion magnification affects only displacement on screen. Force and model dimensions stay unchanged.')))),
      h('div.sim-target', link)
    ].filter(Boolean));
  }

  stressVisible() {
    return this.mode === 'Stress' || (this.mode === 'Path Traced' && this.tracedStress);
  }

  draw(value) {
    const test = this.test;
    this.value = value;
    this.range.value = value;
    const atStop=value===this.stopAt.at;
    const pose=this.pose=atStop ? this.stopAt.pose ?? value : value;
    const progress=test.frames ? pose : pose/100;
    const perSide=test.perSide ?? test.tools?.length===2;
    let measured;
    if (test.frames) {
      this.body.querySelector('.fragment-key').hidden = !this.highlight;
      const i=Math.floor(pose),row=test.frames[i],f=pose-i;
      // The event occurs between saved poses. Use its force and travel
      // together, including when the user steps to this frame manually.
      const event=pose===test.onset && test.breakN!=null &&
        (!atStop || this.stopAt.load==null || this.stopAt.load===test.breakN);
      const travel=event ? test.breakTravel : row[1]+(f ? f*(test.frames[i+1][1]-row[1]) : 0);
      const load=event ? test.breakN : atStop && this.stopAt.load!=null ? this.stopAt.load : test.loads?.[i];
      measured=load;
      const loose = test.pieces.filter(p => p.first <= pose).length;
      const label=pose===test.onset ? 'First Break' : loose ? loose+(loose===1 ? ' Loose Piece' : ' Loose Pieces') :
        pose>test.onset ? 'Fracture' : '';
      const units=perSide ? 'Per Side' : '';
      const length=Math.max(0,travel).toFixed(2)+' mm';
      this.metric.textContent=load==null ? length : load.toFixed(1)+' N';
      this.caption.textContent=[units,load==null ? '' : length,label].filter(Boolean).join(', ');
      this.frameInfo.textContent=f ? 'Interpolated' : 'Frame '+(value+1)+' of '+test.frames.length;
    } else {
      measured=progress*(test.limit || 0);
      this.frameInfo.textContent = this.scale === 1 ? 'Actual Motion' : 'Motion ×'+this.scale;
      this.metric.textContent = test.limit ? (test.limit*progress).toFixed(1)+' N' : value+'%';
      this.caption.textContent = test.limit ? Math.round(pose)+'% of Limit'+(perSide ? ', Per Side' : '') : 'Replay Progress';
    }
    this.range.setAttribute('aria-valuetext',this.metric.textContent+', '+this.caption.textContent);
    this.start.textContent = this.playing ? 'Pause' : value >= this.stopAt.at ? 'Replay' : 'Play';
    this.frameBack.disabled = value === 0;
    this.frameNext.disabled = value === this.max;
    this.live.restoreSoftware();
    this.current.draw(test, progress, this.scale, this.stressVisible(),this.highlight);
    this.rig.move(progress, this.scale,measured);
    this.syncTrace();
    this.stage.invalidate();
  }

  syncTrace() {
    if(this.shown)this.stage.shadow.visible=!this.rigVisible && this.mode!=='Path Traced';
    if (!this.shown || this.mode !== 'Path Traced' || !this.current) {
      this.trace.stop();
      this.live.clear();
      this.stage.host.removeAttribute('data-trace');
      return;
    }
    this.live.update(this.root,this.current.group,this.rig.root,this.test,
      this.test.frames ? this.pose : this.pose/100,this.scale);
    this.stage.host.dataset.trace = this.live.gpu ? 'webgl' : 'software';
    if (this.playing) {
      this.trace.stop();
      this.trace.status.textContent = 'Live Path Tracing';
    } else this.trace.start();
  }

  play() {
    if (this.playing || !this.current || !this.shown || this.start.disabled) return;
    this.playing = true;
    const stop=this.stopAt.at;
    if (this.value >= stop) this.value = 0;
    let elapsed = this.clock[this.value], last = performance.now();
    this.draw(this.value);
    const step = now => {
      // Limit jumps on slower devices. Let playback slow down rather than
      // silently skipping the first crack or the short debris sequence.
      elapsed += Math.max(0, Math.min(250,now-last))*this.speed;
      last = now;
      let value = this.value;
      while (value<stop && this.clock[value+1]<=elapsed) {
        value++;
        if (this.test.frames && (value===this.test.onset || value===this.peak || value===this.flight)) break;
      }
      if (value!==this.value) this.draw(value);
      if (value===stop) this.pause();
      else this.animation = requestAnimationFrame(step);
    };
    this.animation = requestAnimationFrame(step);
  }

  pause() {
    if (!this.playing) return;
    cancelAnimationFrame(this.animation);
    this.playing = false;
    this.start.textContent = this.value >= this.stopAt.at ? 'Replay' : 'Play';
    this.syncTrace();
    this.stage.invalidate();
  }

  frame() {
    const {min,max} = this.press.bounds;
    const bounds = new THREE.Box3(new THREE.Vector3(min.x,-2,-max.y),new THREE.Vector3(max.x,max.z+13,-min.y));
    this.stage.playbackBounds=this.rig ? new THREE.Box3().setFromObject(this.rig.root).union(bounds) : bounds;
    this.stage.setBounds(bounds,{shadow:!this.rigVisible && this.mode!=='Path Traced'});
    this.stage.setLight('studio');
    const crush = this.test.frames;
    this.stage.frame(crush ? new THREE.Vector3(-.86,.29,-.78).normalize() : direction(),crush ? 1.25 : 1.14);
  }

  show() {
    this.shown = true;
    this.stage.usePlaybackCanvas(!!this.stage.renderer.isWebGLRenderer && !this.live.gpu);
    if (this.root.parent !== this.stage.scene) this.stage.scene.add(this.root);
    this.stage.host.append(this.marker);
    this.stage.onFrame.add(this.placeMarker);
    document.addEventListener('visibilitychange',this.onVisibility);
    this.frame();
    if (this.current) this.syncTrace();
  }

  hide() {
    this.shown = false;
    this.stage.playbackBounds=null;
    this.stage.automaticFit=null;
    this.stage.usePlaybackCanvas(false);
    this.pause();
    this.trace.stop();
    this.live.clear();
    this.stage.host.removeAttribute('data-trace');
    this.fractures.hide();
    document.removeEventListener('visibilitychange',this.onVisibility);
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
