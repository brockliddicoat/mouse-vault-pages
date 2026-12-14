// Physical coordinates in mm, anchored to the undeformed part. These are
// representative finishes. Board artwork does not encode an actual circuit.
export const palette = [
  '#38383a','#242426','#434244','#146046','#f6f5ee','#303135',
  '#242326','#325060','#e5e1d7','#999b9f','#949598','#8a8c90',
];

export function partFinish(part) {
  const role = (part.role+' '+part.name).toLowerCase();
  if (/pcb|circuit board/.test(role)) return 3;
  if (/skate|foot/.test(role)) return 4;
  if (/encoder|screw|spring|bearing|metal|magnet/.test(role)) return 10;
  if (/wheel|rubber/.test(role)) return 6;
  if (/lens|sensor/.test(role)) return 7;
  if (/switch/.test(role)) return 8;
  if (/battery/.test(role)) return 9;
  if (/bottom|base/.test(role)) return 1;
  if (/button/.test(role)) return 2;
  if (/shell|housing/.test(role)) return 0;
  return part.kind==='bits' ? 5 : 11;
}

export const finishGLSL = `
  float grit(vec3 p) {
    vec3 q=fract(floor(p)*vec3(.1031,.1030,.0973));
    q+=dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z)-.5;
  }
  // Dielectric texture, small areas of polish, metal brush lines and tread.
  // The output is a slope perturbation, in addition to the diffuse and
  // microfacet changes. Sampling stays independent of the light sequence.
  vec3 coat(vec3 p,int kind,inout vec3 albedo,inout float rough,inout float metal){
    if(kind<0) return vec3(0.);
    float fine=grit(p*8.7), g=grit(p*3.1);
    float amplitude=.06;
    if(kind==3) {
      vec2 cell=floor(p.xy/10.);
      int tag=(int(cell.x)*13+int(cell.y)*19+23)&31;
      vec2 d=mod(p.xy,10.)-5.;
      if((tag&2)>0)d=d.yx;
      vec2 a=abs(d);
      float via=length(d-vec2(3.85,-3.55));
      float route=p.x+clamp(p.y,-12.,-6.)-clamp(p.y,5.,10.)+clamp(p.y,25.,29.);
      float trace=abs(fract(route*1.62)-.5);
      albedo=vec3(.005,.071,.047)*(.78+.98*step(trace,.13));
      rough=.35;
      if(tag<7 && a.x<2.5 && a.y<2.) {
        albedo=vec3(.011,.012,.014);
        rough=.49;
        if(length(d-vec2(-1.95,1.45))<.23)albedo=vec3(.39);
        if(a.x<1.31 && abs(d.y-.34)<.34 && fract(d.y*4.)>.6)albedo=vec3(.13);
      } else if(tag>=7 && tag<23 && a.y<1.74 && a.x<1.28 && abs(fract(d.y*.85)-.5)<.32) {
        if(a.x>.73){albedo=vec3(.6,.61,.58);metal=.74;rough=.21;}
        else albedo=tag<15 ? vec3(.014) : vec3(.37,.22,.09);
      } else if(via<.36 || (tag<7 && a.x<2.36 && a.y<2.8 && fract(d.x*1.55)>.44)) {
        albedo=via<.14 ? vec3(.006) : vec3(.83,.47,.095);
        metal=.78; rough=.23;
      } else if(tag<7 && abs(max(a.x-2.95,a.y-3.22))<.074) {
        albedo=vec3(.76,.82,.79);
      }
    } else if(kind==6){
      float rib=cos(60.*atan(p.z,p.y));
      albedo*=.42+.76*smoothstep(-.65,-.12,rib);
      rough=.79; amplitude=.12;
    } else if(kind==10 || kind==9 || kind==12){
      float streak=grit(vec3(p.x*.08,p.y*11.,p.z*14.));
      albedo*=1.+streak*.31;
      metal=max(metal,kind==12 ? .32 : .64);
      rough=clamp(rough+streak*.18,.17,.55);
      amplitude=.035;
    } else if(kind==7 || kind==4){
      rough=kind==7 ? .085 : .29;
      metal=kind==7 ? .44 : .03;
      amplitude=.016;
    } else if(kind==0 || kind==2 || kind==11){
      vec2 spot=vec2((abs(p.x)-13.)/8.,(p.y-30.)/16.);
      float wear=kind==2 ? exp(-dot(spot,spot)) : .0;
      rough=.505-.21*wear;
      albedo*=1.+wear*.12+.04*sin(p.y*.55+sin(p.x*.3));
      amplitude=.095-.05*wear;
    }
    albedo*=1.+fine*.17+g*.09;
    rough=clamp(rough+fine*.095,.05,.92);
    return amplitude*vec3(g,fine,grit(p*7.5));
  }
  vec3 ribbon(vec3 r,float roughness) {
    float width=.015+roughness*.29;
    float edge=abs(abs(r.x)-.84);
    float a=1.-smoothstep(.025,width+.025,edge);
    float b=1.-smoothstep(.05,.05+width,abs(r.z-.59));
    return vec3(1.,.96,.91)*a*smoothstep(-.3,.3,r.z)
      + vec3(.77,.87,1.)*b*smoothstep(.17,.8,-r.y);
  }
`;

// Worker and canvas implementation. One scratch record per rendering context.
function grain(x,y,z) {
  let h=Math.imul(Math.floor(x),1597334677)^Math.imul(Math.floor(y),3812015801)^Math.imul(Math.floor(z),2798796415);
  h=Math.imul(h^(h>>>16),2246822519);
  return ((h^(h>>>13))>>>0)/4294967296-.5;
}
const fract=x=>x-Math.floor(x);
export function coat(o,id,x,y,z) {
  o.nx=o.ny=o.nz=0;
  if(id<0)return;
  const f=grain(x*8.7,y*8.7,z*8.7),g=grain(x*3.1,y*3.1,z*3.1);
  let amount=.06, tone=1+f*.17+g*.09;
  if(id===3) {
    const tag=(Math.floor(x/10)*13+Math.floor(y/10)*19+23)&31;
    let u=fract(x/10)*10-5, v=fract(y/10)*10-5;
    if(tag&2){const temp=u;u=v;v=temp;}
    const a=Math.abs(u),b=Math.abs(v),via=(u-3.85)**2+(v+3.55)**2;
    o.rough=.35;
    if(tag<7 && a<2.5 && b<2) {
      o.r=o.g=o.b=(u+1.95)**2+(v-1.45)**2<.053 ? .39 : .012;
      if(a<1.31 && Math.abs(v-.34)<.34 && fract(v*4)>.6)o.r=o.g=o.b=.13;
      o.rough=.49;
    } else if(tag>=7 && tag<23 && b<1.74 && a<1.28 && Math.abs(fract(v*.85)-.5)<.32) {
      if(a>.73){o.r=.6;o.g=.61;o.b=.58;o.metal=.74;o.rough=.21;}
      else if(tag<15)o.r=o.g=o.b=.014;
      else {o.r=.37;o.g=.22;o.b=.09;}
    } else if(via<.13 || tag<7 && a<2.36 && b<2.8 && fract(u*1.55)>.44) {
      o.r=.83; o.g=.47; o.b=.095; o.metal=.78; o.rough=.23;
      if(via<.02)o.r=o.g=o.b=.006;
    } else if(tag<7 && Math.abs(Math.max(a-2.95,b-3.22))<.074){
      o.r=.76;o.g=.82;o.b=.79;
    } else {
      o.r=.005; o.g=.071; o.b=.047;
      const route=x+Math.max(-12,Math.min(-6,y))-Math.max(5,Math.min(10,y))+Math.max(25,Math.min(29,y));
      tone*=Math.abs(fract(route*1.62)-.5)<.13 ? 1.76 : .78;
    }
  } else if(id===6) {
    tone*=Math.cos(60*Math.atan2(z,y))<-.32 ? .42 : 1.18;
    o.rough=.79; amount=.12;
  } else if(id===9||id===10||id===12) {
    const streak=grain(x*.08,y*11,z*14);
    tone*=1+streak*.31;
    o.metal=Math.max(o.metal,id===12 ? .32 : .64);
    o.rough=Math.max(.17,Math.min(.55,o.rough+streak*.18));
    amount=.035;
  } else if(id===7||id===4) {
    o.rough=id===7 ? .085 : .29; o.metal=id===7 ? .44 : .03; amount=.016;
  } else if(id===0||id===2||id===11) {
    const wear=id===2 ? Math.exp(-(((Math.abs(x)-13)/8)**2+((y-30)/16)**2)) : 0;
    tone*=1+wear*.12+.04*Math.sin(y*.55+Math.sin(x*.3));
    o.rough=.505-.21*wear; amount=.095-.05*wear;
  }
  o.r*=tone; o.g*=tone; o.b*=tone;
  o.rough=Math.max(.05,Math.min(.92,o.rough+f*.095));
  o.nx=g*amount; o.ny=f*amount; o.nz=grain(x*7.5,y*7.5,z*7.5)*amount;
}

// Use the same finish in the regular model viewer. A part's local reference
// coordinates are frozen before the assembly moves or a replay begins.
export function materialFor(THREE,id=-1) {
  const mat = new THREE.MeshStandardMaterial({
    color:palette[id] || '#ffffff', roughness:.48, metalness:.035,
    vertexColors:id<0, side:THREE.DoubleSide,
  });
  mat.userData.finish=id;
  mat.customProgramCacheKey=()=> 'finish-'+id;
  mat.onBeforeCompile=shader=>{
    shader.vertexShader=`
      attribute vec3 restPoint;
      attribute float finishId;
      varying vec3 surfacePoint;
      varying float surfaceKind;
    `+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      surfacePoint=restPoint;
      surfaceKind=`+(id<0?'finishId':id+'.0')+';');
    shader.fragmentShader=finishGLSL+`
      varying vec3 surfacePoint;
      varying float surfaceKind;
    `+shader.fragmentShader.replace('#include <metalnessmap_fragment>',`
      #include <metalnessmap_fragment>
      vec3 tooth=coat(surfacePoint,int(floor(surfaceKind+.5)),diffuseColor.rgb,roughnessFactor,metalnessFactor);
    `).replace('#include <normal_fragment_maps>',`
      #include <normal_fragment_maps>
      normal=normalize(normal+tooth);
    `).replace('#include <opaque_fragment>',`
      vec3 reflected=reflect(-normalize(vViewPosition),normal);
      outgoingLight+=ribbon(reflected,roughnessFactor)*(.055+.16*metalnessFactor);
      #include <opaque_fragment>
    `);
  };
  return mat;
}
