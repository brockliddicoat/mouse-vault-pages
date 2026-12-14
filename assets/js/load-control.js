import { h } from './data.js';

// The event was measured between poses. Interpolate only along the intact
// loading branch. Once connectivity changes use a recorded pose, never a
// blend between separate fragments. Loads are per piston in the side test.
export function stopPoint(t, mode, target) {
  const end=t.frames ? t.frames.length-1 : 100;
  if(mode==='break' && t.frames)return {at:t.onset,load:t.breakN};
  if(mode!=='force' || !Number.isFinite(target) || target<=0)return {at:end};
  if(!t.frames) {
    if(!t.limit || target>t.limit)return {at:end};
    const pose=100*target/t.limit;
    return {at:Math.ceil(pose),pose,load:target};
  }
  if(target<t.breakN) {
    for(let i=1;i<=t.onset;i++){
      const hi=i===t.onset ? t.breakN : t.loads[i],lo=t.loads[i-1];
      if(hi<target)continue;
      const endTravel=i===t.onset ? t.breakTravel : t.frames[i][1];
      const fraction=(target-lo)/(hi-lo);
      const delta=t.frames[i][1]-t.frames[i-1][1];
      const span=i===t.onset ? (endTravel-t.frames[i-1][1])/delta : 1;
      return {at:i,pose:i-1+fraction*span,load:target};
    }
  }
  const at=t.loads.findIndex((f,i)=>f>=target || (i===t.onset && t.breakN>=target));
  return at<0 ? {at:end} : {at,load:at===t.onset && target<=t.breakN ? t.breakN : t.loads[at]};
}

const option=(value,label,selected=false)=>h('option',{value,selected},label);
const field=(label,control)=>h('label.run-field',h('span',label),control);

export function loadControls(panel) {
  const t=panel.test, crush=!!t.frames, side=t.key==='pistons'||t.tools?.length===2;
  const canSet=crush ? t.loads?.length===t.frames.length && t.breakN>0 : !!t.limit;
  const fields=h('div.run-settings');
  if(panel.run.crush?.length){
    const options=panel.cases.filter(c=>(c.key==='pistons'||c.tools?.length===2)===side);
    const names={press:'Glass Plate',pistons:'Pistons',hump_pad:'Palm Pad',hump_press:'Flat Plate',grip_pistons:'Grip Pads'};
    const fixture=h('select',{'aria-label':'Fixture',onchange:e=>panel.select(options.find(c=>c.key===e.target.value))},
      options.map(c=>option(c.key,names[c.key],c===t)));
    fields.append(field('Fixture',fixture));
  }
  panel.stopAt={at:panel.max};
  if(!canSet && !crush)return fields.childElementCount ? fields : null;
  const maxLoad=canSet ? Math.floor((crush ? Math.max(...t.loads) : t.limit)*10)/10 : 0;
  const initial=panel.stopMode==='break' && crush ? 'break' : panel.stopMode==='force' && canSet ? 'force' : 'end';
  const mode=h('select',{'aria-label':'Stop At'},
    option('end',crush ? 'End of Test' : 'Material Limit'),
    crush && option('break','First Break'),canSet && option('force','Target Force'));
  mode.value=initial;
  fields.append(field('Stop At',mode));
  const unit=side ? 'N per side' : 'N';
  const target=h('input',{type:'number',inputmode:'decimal',min:.1,max:maxLoad,step:.1,
    'aria-label':'Target Force in Newtons'+(side ? ' per Side' : ''),required:true,
    value:panel.targets.get(t.key) ?? Math.max(.1,Math.floor((t.breakN || t.limit || 0)*.6))});
  const hint=h('span.run-hint');
  const force=h('label.run-target',h('span','Force'),target,h('span',unit),hint);
  fields.append(force);
  const sync=()=>{
    force.hidden=target.disabled=mode.value!=='force';
    const newtons=target.valueAsNumber;
    const invalid=!target.disabled && !target.validity.valid;
    panel.start.disabled=invalid;
    target.setAttribute('aria-invalid',String(invalid));
    if(!target.disabled){
      hint.textContent=invalid ? 'Enter 0.1 to '+maxLoad+' '+unit+' in steps of 0.1.' :
        'Up to '+maxLoad+' '+unit+'.'+(crush && newtons>=t.breakN ?
          ' Stops at the first recorded frame that reaches the target. Loads after the break are illustrative.' : '');
      if(!invalid)panel.targets.set(t.key,newtons);
    }
    panel.stopAt=stopPoint(t,mode.value,invalid ? 0 : newtons);
  };
  const update=()=>{
    panel.pause();
    panel.stopMode=mode.value;
    sync();
    panel.draw(panel.value>panel.stopAt.at ? 0 : panel.value);
  };
  mode.addEventListener('change',()=>{update();if(!target.disabled){target.focus();target.select();}});
  target.addEventListener('input',update);
  target.addEventListener('keydown',e=>{
    if(e.key==='Enter' && target.reportValidity()){e.preventDefault();panel.play();}
  });
  sync();
  return fields;
}
