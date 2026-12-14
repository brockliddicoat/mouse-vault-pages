// Parametric fixtures. The moving contact faces follow the study in millimetres.
import { THREE } from './stage.js?v=mv50';

export function disposeTree(group) {
  group?.removeFromParent();
  group?.traverse(child => {
    child.geometry?.dispose();
    child.material?.dispose();
  });
}

export function makeRig(test) {
  const root = new THREE.Group(), tools = [];
  const steel = ['#b9bbbe', .56, .23], bright = ['#e5e7ea', .58, .19], base = ['#92959a', .32, .45];
  const black = ['#202225', .22, .35], rubber = ['#383a3c', .04, .76], paint = ['#285e5c', .23, .36];
  function add(parent, geom, [color,metalness,roughness], x,y,z) {
    const mesh = new THREE.Mesh(geom, new THREE.MeshStandardMaterial({color,metalness,roughness}));
    mesh.position.set(x,y,z);
    parent.add(mesh);
    return mesh;
  }
  const box = (parent, mat, w,d,h, x,y,z) => add(parent, new THREE.BoxGeometry(w,d,h), mat, x,y,z);
  function cylinder(parent, mat, r,h, x,y,z, sides=56, end=r) {
    const part = add(parent, new THREE.CylinderGeometry(end,r,h,sides), mat,x,y,z+h/2);
    part.rotation.x = Math.PI/2;
    return part;
  }
  function bolt(parent,x,y,z,r) {
    cylinder(parent,steel,r*1.3,0.6,x,y,z,32);
    cylinder(parent,black,r,r,x,y,z+.6,24);
    cylinder(parent,['#080808',0,1],r*.53,.1,x,y,z+r+.6,6);
  }
  const side = test.key.startsWith('grip') || test.key === 'pistons';
  box(root, paint, 210,174,14,0,0,-14);
  box(root, steel, 208,172,1,0,0,-6.5);
  box(root, base, 206,170,5,0,0,-3.5);
  box(root, ['#afb1b5',.23,.57], 204,168,1,0,0,-.5);
  for (const x of [-1,1]) {
    for (const y of [-1,1]) bolt(root,54*x,72*y,0,2.8);
    if (!side) {
      const cx = x*88, cy = -9;
      cylinder(root,steel,14,2,cx,cy,0);
      cylinder(root,black,12,11,cx,cy,2,6);
      cylinder(root,bright,7.9,130,cx,cy,13);
      for (let i=0; i<9; i++) cylinder(root,base,8.08,.43,cx,cy,13+i,36);
      cylinder(root,black,11,7,cx,cy,134);
    }
  }
  if (side) {
    for (const sign of [-1,1]) {
      const tool = new THREE.Group();
      tool.rotation.y = sign*Math.PI/2;
      const r = (test.tools?.[0].width || 6)/2;
      cylinder(tool, rubber, r,3,0,0,0);
      cylinder(tool, steel, r,3,0,0,3,48,r*1.5);
      cylinder(tool, bright, r*1.5,32,0,0,6);
      cylinder(tool, black, 6,3,0,0,23);
      cylinder(tool, steel, 9,5,0,0,26);
      cylinder(tool, paint, 10,29,0,0,31);
      cylinder(tool, black, 10.2,4,0,0,60);
      cylinder(tool, steel, 6,4,0,0,64,6);
      root.add(tool);
      tools.push(tool);
    }
  } else {
    box(root,paint,208,48,20,0,-4,151);
    cylinder(root,black,23,8,0,-4,133);
    const tool = new THREE.Group();
    let top;
    if (test.key === 'hump_pad') {
      const r = test.tools[0].width/2;
      cylinder(tool,rubber,r-.6,.6,0,0,0,72,r);
      cylinder(tool,rubber,r,9.4,0,0,.6,72);
      cylinder(tool,bright,r+1,5,0,0,10,72);
      top = 15;
    } else {
      const wide = test.key === 'press';
      if (wide) {
        // Keep the footprint, thickness and contact height of the recorded
        // platen, but let the user see the shell through its centre.
        const plate=box(tool,['#a9c8df',.05,.18],80,140,8,0,0,4);
        // Treat the cutaway as one transparent boundary during refinement.
        plate.userData.cutaway=true;
        plate.material.transparent=true;
        plate.material.opacity=.16;
        plate.material.depthWrite=false;
        for (const s of [-1,1]) {
          for (const z of [.3,7.7]) {
            box(tool,steel,80,.48,.6,0,s*69.76,z);
            box(tool,steel,.48,140,.6,s*39.76,0,z);
          }
          for (const y of [-69.7,69.7]) box(tool,bright,.6,.6,8,s*39.7,y,4);
        }
        cylinder(tool,steel,18,1.5,0,0,6.5);
      } else box(tool,steel,70,70,8,0,0,4);
      top = 8;
    }
    cylinder(tool,black,16,6,0,0,top);
    cylinder(tool,black,16,4,0,0,top+6,64,12);
    cylinder(tool,bright,11,79,0,0,top+10,72);
    root.add(tool);
    tools.push(tool);
  }
  return {
    root,
    move(progress, scale) {
      tools.forEach((tool,i) => {
        if (test.frames) {
          const row = test.frames[progress];
          if (side) tool.position.set(row[3+i], ...test.station);
          else tool.position.set(0,0,row[3]);
        } else {
          const {start,delta} = test.tools[i];
          tool.position.set(...start.map((v,j) => v+delta[j]*progress*scale));
        }
      });
    },
  };
}
