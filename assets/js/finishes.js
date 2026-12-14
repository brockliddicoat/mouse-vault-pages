// Physical coordinates in mm, anchored to the undeformed part. These are
// representative finishes. Boards have a plain, unpopulated surface.
export const palette = [
  '#38383a','#242426','#434244','#224339','#f6f5ee','#303135',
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
    uvec3 q=uvec3(ivec3(floor(p)));
    uint h=(q.x*1597334677u)^(q.y*3812015801u)^(q.z*2798796415u);
    h=(h^(h>>16u))*2246822519u;
    return float(h^(h>>13u))*(1./4294967296.)-.5;
  }

  // Isolated, tapered drag marks. Dimensions are in material space, so they
  // turn with the object and never crawl with the camera or the noise seed.
  float scratch(vec2 p,float size) {
    vec2 slot=vec2(size,.42*size);
    vec2 cell=floor(p/slot);
    float rnd=grit(vec3(cell,19.));
    if(rnd<-.14)return 0.;
    vec2 local=p-slot*(cell+.5);
    float x=local.x/size;
    float depth=abs(local.y-(fract(rnd*31.1)-.5)*slot.y*.63
      -local.x*(fract(rnd*27.3)-.5)*.56-.27*x*x);
    return (1.-smoothstep(.02,.115,depth))*(1.-smoothstep(.095,.41,abs(x)))*(.51+rnd);
  }
  float polish(vec3 p,int id){
    vec2 pad=vec2((abs(p.x)-14.)/8.5,(p.y-34.)/13.);
    vec2 palm=vec2((p.x-3.)/19.,(p.y+25.)/18.);
    vec2 grip=vec2((abs(p.x)-28.)/4.5,(p.y-3.)/15.);
    if(id==2)return exp(-dot(pad,pad));
    return max(.78*exp(-dot(palm,palm))*smoothstep(18.,31.,p.z),
               exp(-dot(grip,grip))*smoothstep(3.,11.,p.z)*(1.-smoothstep(19.,27.,p.z)));
  }
  vec3 coat(vec3 p,int kind,inout vec3 albedo,inout float rough,inout float metal){
    if(kind<0 || kind==17) return vec3(0.);
    float fine=grit(p*8.7), g=grit(p*3.1);
    float amplitude=.06;
    vec2 sheet=vec2(p.x+.63*p.y+.31*p.z,p.y-.51*p.x+.91*p.z);
    if(kind==3) {
      albedo=vec3(.016,.053,.041);
      metal=.0; rough=.58;
      return vec3(0.);
    } else if(kind==6){
      float rib=cos(60.*atan(p.z,p.y));
      albedo*=.42+.76*smoothstep(-.65,-.12,rib);
      rough=.79; amplitude=.12;
    } else if(kind==13){
      // Satin enamel worn through to bright steel in small chips.
      float chip=scratch(sheet,13.)*max(.0,.57+g);
      albedo=mix(albedo,vec3(.37,.385,.4),chip);
      rough-=.15*chip;metal+=.48*chip;amplitude=.047;
    } else if(kind==14){
      float brush=grit(vec3(p.x*.032,p.y*9.5,p.z*.17));
      float score=scratch(p.xy,24.)+.65*scratch(sheet.yx,12.);
      float sweep=cos(length(p.xy-vec2(30.,-7.))*6.4);
      albedo*=.98+brush*.13+sweep*.024+score*.42;
      rough+=brush*.08-.19*score;
      amplitude=.035;
    } else if(kind==15){
      albedo*=.97+.27*scratch(sheet,6.);
      amplitude=.09;
    } else if(kind==10 || kind==9 || kind==12 || kind==16){
      float streak=grit(vec3(p.x*.07,p.y*.09,p.z*14.));
      float score=scratch(sheet,10.);
      if(kind==16){
        float rub=grit(vec3(p.x*10.,p.y*10.,.01*p.z));
        albedo*=.94+.095*streak+.075*rub;
        rough+=.11*rub+.12*score;
        amplitude=.011;
      }else{
        albedo*=1.+streak*.22+score*.35;
        metal=max(metal,kind==12 ? .32 : .64);
        rough=clamp(rough+streak*.16-.15*score,.15,.55);
        amplitude=.027;
      }
    } else if(kind==7 || kind==4){
      if(kind==4)albedo*=1.-.25*scratch(p.xy,9.);
      rough=kind==7 ? .085 : .29;
      metal=kind==7 ? .44 : .03;
      amplitude=.016;
    } else if(kind==0 || kind==2 || kind==11 || kind==1){
      float wear=kind==1 ? 0. : polish(p,kind);
      float scuff=scratch(sheet,10.)+.48*scratch(sheet.yx,6.);
      float finger=.5+.5*cos(length(p.xy-vec2(13.,32.))*12.);
      rough=(kind==1 ? .58 : .52)-(.25+.018*finger)*wear+.1*scuff;
      albedo*=1.+wear*.13+.51*scuff+.024*sin(p.y*.55+sin(p.x*.3));
      amplitude=.095-.065*wear;
    }
    float tooth=kind==16 || kind==14 ? .35 : 1.;
    albedo*=1.+(fine*.17+g*.09)*tooth;
    rough=clamp(rough+fine*.095*tooth,.05,.92);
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
function blend(a,b,v){
  const t=Math.max(0,Math.min(1,(v-a)/(b-a)));
  return t*t*(3-2*t);
}
function scratch(x,y,size){
  const w=.42*size,i=Math.floor(x/size),j=Math.floor(y/w);
  const rnd=grain(i,j,19);
  if(rnd<-.14)return 0;
  const u=x-size*(i+.5),v=y-w*(j+.5),s=u/size;
  const d=Math.abs(v-(fract(rnd*31.1)-.5)*w*.63-u*(fract(rnd*27.3)-.5)*.56-.27*s*s);
  return (1-blend(.02,.115,d))*(1-blend(.095,.41,Math.abs(s)))*(.51+rnd);
}
export function coat(o,id,x,y,z) {
  o.nx=o.ny=o.nz=0;
  if(id<0 || id===17)return;
  const f=grain(x*8.7,y*8.7,z*8.7),g=grain(x*3.1,y*3.1,z*3.1);
  const sx=x+.63*y+.31*z,sy=y-.51*x+.91*z;
  let amount=.06, tone=1;
  if(id===3) {
    o.r=.016; o.g=.053; o.b=.041;
    o.metal=0; o.rough=.58;
    return;
  } else if(id===6) {
    tone=.42+.76*blend(-.65,-.12,Math.cos(60*Math.atan2(z,y)));
    o.rough=.79; amount=.12;
  } else if(id===13){
    const chip=scratch(sx,sy,13)*Math.max(0,.57+g);
    o.r+=(.37-o.r)*chip;o.g+=(.385-o.g)*chip;o.b+=(.4-o.b)*chip;
    o.rough-=.15*chip;o.metal+=.48*chip;amount=.047;
  } else if(id===14){
    const brush=grain(x*.032,y*9.5,z*.17);
    const score=scratch(x,y,24)+.65*scratch(sy,sx,12);
    const sweep=Math.cos(Math.sqrt((x-30)**2+(y+7)**2)*6.4);
    tone=.98+brush*.13+sweep*.024+score*.42;
    o.rough+=brush*.08-.19*score;amount=.035;
  } else if(id===15){
    tone=.97+.27*scratch(sx,sy,6);amount=.09;
  } else if(id===9||id===10||id===12||id===16) {
    const streak=grain(x*.07,y*.09,z*14),score=scratch(sx,sy,10);
    if(id===16){
      const rub=grain(x*10,y*10,.01*z);
      tone=.94+.095*streak+.075*rub;
      o.rough+=.11*rub+.12*score;amount=.011;
    }else{
      tone=1+streak*.22+score*.35;
      o.metal=Math.max(o.metal,id===12 ? .32 : .64);
      o.rough=Math.max(.15,Math.min(.55,o.rough+streak*.16-.15*score));
      amount=.027;
    }
  } else if(id===7||id===4) {
    if(id===4)tone=1-.25*scratch(x,y,9);
    o.rough=id===7 ? .085 : .29; o.metal=id===7 ? .44 : .03; amount=.016;
  } else if(id===0||id===2||id===11||id===1) {
    const squared=(a,b)=>a*a+b*b;
    const wear=id===1 ? 0 : id===2 ? Math.exp(-squared((Math.abs(x)-14)/8.5,(y-34)/13)) :
      Math.max(.78*Math.exp(-squared((x-3)/19,(y+25)/18))*blend(18,31,z),
        Math.exp(-squared((Math.abs(x)-28)/4.5,(y-3)/15))*blend(3,11,z)*(1-blend(19,27,z)));
    const scuff=scratch(sx,sy,10)+.48*scratch(sy,sx,6);
    const finger=.5+.5*Math.cos(Math.sqrt(squared(x-13,y-32))*12);
    o.rough=(id===1 ? .58 : .52)-(.25+.018*finger)*wear+.1*scuff;
    tone=1+wear*.13+.51*scuff+.024*Math.sin(y*.55+Math.sin(x*.3));
    amount=.095-.065*wear;
  }
  const tooth=id===16||id===14 ? .35 : 1;
  tone*=1+(f*.17+g*.09)*tooth;
  o.r*=tone; o.g*=tone; o.b*=tone;
  o.rough=Math.max(.05,Math.min(.92,o.rough+f*.095*tooth));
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
