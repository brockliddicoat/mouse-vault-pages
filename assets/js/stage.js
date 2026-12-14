import { CanvasView } from './canvas-view.js?v=mv51';
// The 3D stage: one canvas, one camera, studio lights that travel with the camera,
// free orbit, and drawing only when something changed.
// "The model is lit like a studio object: matte light-grey material on the paper background,
//  soft key + rim, a faint ground contact shadow only." — mouse-dev/site/DESIGN.md

import * as THREE from '../../vendor/three.module.js';
import { TrackballControls } from '../../vendor/TrackballControls.js';

export { THREE };

/** Read a CSS colour token (for example --stress-1) as a THREE.Color in the working colour space. */
export function tokenColor(name, fallback = '#888888') {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
  const color = new THREE.Color();
  // tokens may carry alpha (#rrggbbaa); three.js wants #rrggbb
  color.set(/^#[0-9a-f]{8}$/i.test(value) ? value.slice(0, 7) : value);
  return color;
}

export const OBJECT_GREY = '#cccccc'; // Neutral finish for the model in both themes.

// Light levels: [ambient, key, fill, rim]. With a matte material, ambient + key of about 3.1 (pi)
// shows a surface facing the key light at its own colour.
const LIGHTS = {
  studio: [1.0, 1.85, 0.4, 0.7],
  even: [2.45, 0.8, 0.2, 0.2],
};

/** View direction used everywhere, matching tools/make_thumbnails.py: from the front-left, above. */
export function threeQuarter(front = '-z', azimuthDeg = 40, elevationDeg = 27) {
  const azimuth = THREE.MathUtils.degToRad(azimuthDeg);
  const elevation = THREE.MathUtils.degToRad(elevationDeg);
  const direction = new THREE.Vector3(-Math.sin(azimuth) * Math.cos(elevation), Math.sin(elevation), -Math.cos(azimuth) * Math.cos(elevation));
  if (front === '+z') direction.set(-direction.x, direction.y, -direction.z);
  else if (front === '+x') direction.set(-direction.z, direction.y, direction.x);
  else if (front === '-x') direction.set(direction.z, direction.y, -direction.x);
  return direction;
}

export class Stage {
  /** @param {HTMLElement} host element that will contain the canvas (position: relative/sticky) */
  constructor(host) {
    this.host = host;
    this.canvas = document.createElement('canvas');
    this.canvas.setAttribute('aria-label', 'Interactive 3D view. Drag to turn, pinch or scroll to zoom.');
    this.canvas.tabIndex = 0;
    host.prepend(this.canvas);

    const attributes = { antialias: true, alpha: true, powerPreference: 'high-performance' };
    const context = this.canvas.getContext('webgl2', attributes);
    if (context) {
      this.renderer = new THREE.WebGLRenderer({ ...attributes, canvas: this.canvas, context });
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      this.renderer.outputColorSpace = THREE.SRGBColorSpace;
      this.renderer.toneMapping = THREE.NoToneMapping;
      this.renderer.localClippingEnabled = true;
      this.renderer.setClearColor(0x000000, 0);
    } else {
      this.renderer = new CanvasView(this.canvas);
    }

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(24, 1, 0.1, 5000);
    this.camera.position.set(-120, 90, -150);
    this.scene.add(this.camera);

    // A fixed studio: the lights are children of the camera, so turning the model never
    // leaves it in the dark. Key from the upper left, weak fill from the right, rim from behind.
    this.ambient = new THREE.HemisphereLight(0xffffff, 0xb8b8b4, LIGHTS.studio[0]);
    this.scene.add(this.ambient);
    this.key = this.#cameraLight(LIGHTS.studio[1], [-0.8, 1.5, 0.7]);
    this.fill = this.#cameraLight(LIGHTS.studio[2], [1.3, 0.3, 0.5]);
    this.rim = this.#cameraLight(LIGHTS.studio[3], [0.4, 1.0, -3.2]);

    this.controls = new TrackballControls(this.camera, this.canvas);
    this.controls.staticMoving = true;
    this.controls.rotateSpeed = 1.6;
    this.controls.zoomSpeed = 1.0;
    this.controls.panSpeed = 0.3;
    this.controls.keys = [];

    this.bounds = new THREE.Box3(new THREE.Vector3(-60, -20, -60), new THREE.Vector3(60, 20, 60));
    this.viewDirection = threeQuarter('-z');
    this.onFrame = new Set(); // callbacks run after every draw (used to place callout dots)
    this.shadow = this.#makeShadow();
    this.shadow.userData.groundShadow = true;
    this.scene.add(this.shadow);

    this._dirty = true;
    this._request = 0;
    this._active = false;
    this.controls.addEventListener('start', () => { this._active = true; this.invalidate(); });
    this.controls.addEventListener('end', () => { this._active = false; this.invalidate(); });
    this.controls.addEventListener('change', () => this.invalidate());
    for (const type of ['pointerdown', 'pointermove', 'pointerup', 'pointercancel', 'wheel']) {
      this.canvas.addEventListener(type, () => this.invalidate(), { passive: true });
    }
    this.canvas.addEventListener('keydown', (event) => this.#key(event));
    this.canvas.addEventListener('webglcontextlost', (event) => { event.preventDefault(); this.contextLost = true; });
    this.canvas.addEventListener('webglcontextrestored', () => { this.contextLost = false; this.invalidate(); });

    this._resize = new ResizeObserver(() => this.resize());
    this._resize.observe(host);
    const watchDensity = () => {
      // Moving between displays can change pixel density without changing CSS size.
      matchMedia('(resolution: ' + window.devicePixelRatio + 'dppx)').addEventListener('change',watchDensity,{once:true});
      this.resize();
    };
    watchDensity();
  }

  #cameraLight(intensity, position) {
    const light = new THREE.DirectionalLight(0xffffff, intensity);
    light.position.set(position[0], position[1], position[2]);
    light.target.position.set(0, 0, -1.2);
    this.camera.add(light, light.target);
    return light;
  }

  #makeShadow() {
    const size = 128;
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = size;
    const context = canvas.getContext('2d');
    const gradient = context.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    gradient.addColorStop(0, 'rgba(0,0,0,0.30)');
    gradient.addColorStop(0.5, 'rgba(0,0,0,0.10)');
    gradient.addColorStop(1, 'rgba(0,0,0,0)');
    context.fillStyle = gradient;
    context.fillRect(0, 0, size, size);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    const material = new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false, side: THREE.FrontSide, toneMapped: false });
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material);
    plane.rotation.x = -Math.PI / 2; // faces up; seen from below it is culled, so it never covers the underside
    plane.renderOrder = -1;
    plane.name = 'contact shadow';
    plane.visible = false;
    return plane;
  }

  /**
   * 'studio' models the shape (grey object, soft key and rim).
   * 'even' keeps colours true for the stress map: mostly ambient, a little key so the form still reads.
   */
  setLight(mode = 'studio') {
    const [ambient, key, fill, rim] = LIGHTS[mode] || LIGHTS.studio;
    this.ambient.intensity = ambient;
    this.key.intensity = key;
    this.fill.intensity = fill;
    this.rim.intensity = rim;
    this.invalidate();
  }

  /** Tell the stage what it is looking at. The shadow is laid under `box`. */
  setBounds(box, { shadow = true } = {}) {
    this.bounds.copy(box);
    const size = box.getSize(new THREE.Vector3());
    const centre = box.getCenter(new THREE.Vector3());
    this.shadow.visible = shadow;
    this.shadow.scale.set(size.x * 1.3, size.z * 1.15, 1);
    this.shadow.position.set(centre.x, box.min.y - Math.max(size.y, 1) * 0.004, centre.z);
    this.invalidate();
  }

  /** Put the camera on the standard three-quarter view, far enough to see everything. */
  frame(direction = this.viewDirection, margin = this.playbackBounds ? this.replayMargin ?? 1.12 : 1.12) {
    if(this.playbackBounds)this.replayMargin=margin;
    this.viewDirection = direction.clone().normalize();
    this.camera.up.set(0, 1, 0);
    this.#place(this.bounds, this.viewDirection, margin);
  }

  /** Keep looking from where the person is looking, but step back (or in) until `box` fits. */
  fit(box = this.bounds, margin = 1.12) {
    const direction = this.camera.position.clone().sub(this.controls.target);
    if (direction.lengthSq() < 1e-9) direction.copy(this.viewDirection);
    this.#place(box, direction.normalize(), margin);
  }

  #place(box, dir, margin) {
    const centre = box.getCenter(new THREE.Vector3());
    const radius = Math.max(box.getBoundingSphere(new THREE.Sphere()).radius, 1);
    const right = new THREE.Vector3().crossVectors(this.camera.up, dir);
    if (right.lengthSq() < 1e-9) right.set(1, 0, 0); // looking straight down the up axis
    right.normalize();
    const up = new THREE.Vector3().crossVectors(dir, right);
    const tanV = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
    const tanH = tanV * Math.max(this.camera.aspect, 0.1);
    let distance = radius * 0.5;
    const corner = new THREE.Vector3();
    for (const x of [box.min.x, box.max.x]) for (const y of [box.min.y, box.max.y]) for (const z of [box.min.z, box.max.z]) {
      corner.set(x, y, z).sub(centre);
      const depth = corner.dot(dir);
      distance = Math.max(distance, depth + (Math.abs(corner.dot(right)) * margin) / tanH, depth + (Math.abs(corner.dot(up)) * margin) / tanV);
    }
    this.camera.position.copy(centre).addScaledVector(dir, distance);
    this.controls.target.copy(centre);
    this.controls.minDistance = radius * 0.4;
    this.controls.maxDistance = Math.max(radius * 9, distance * 2.5);
    this.camera.lookAt(centre);
    this.controls.update();
    this.automaticFit=this.playbackBounds ? {box,margin,position:this.camera.position.clone(),centre} : null;
    this.invalidate();
  }

  resize() {
    // The canvas fills the content area. Borders are outside its pixels.
    const width = Math.max(1, this.host.clientWidth);
    const height = Math.max(1, this.host.clientHeight);
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    if (this.renderer.isWebGLRenderer && ratio !== this.renderer.getPixelRatio()) this.renderer.setPixelRatio(ratio);
    this.renderer.setSize(width, height, false);
    this.playbackCanvas?.setSize(width,height);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.controls.handleResize();
    // A narrower viewport must not crop a freshly framed press. Respect
    // any manual orbit, pan or zoom since the last explicit fit.
    const fit=this.automaticFit;
    if(this.playbackBounds && fit && this.camera.position.distanceToSquared(fit.position)<1e-8 &&
       this.controls.target.distanceToSquared(fit.centre)<1e-8)this.fit(fit.box,fit.margin);
    this.invalidate();
  }

  // When the WebGL implementation is itself a software rasterizer, drawing
  // the replay directly on a 2D surface avoids a costly GPU emulation step.
  // Leave controls and the original viewer's renderer attached to its canvas.
  usePlaybackCanvas(enabled) {
    if (enabled === !!this.playbackCanvas) return;
    if (enabled) {
      const layer = document.createElement('canvas');
      layer.className = 'playback-surface';
      layer.setAttribute('aria-hidden','true');
      layer.style.pointerEvents = 'none';
      this.canvas.after(layer);
      this.canvas.style.opacity = '0';
      this.playbackCanvas = new CanvasView(layer);
      this.playbackCanvas.setSize(this.host.clientWidth,this.host.clientHeight);
    } else {
      this.playbackCanvas.canvas.remove();
      this.playbackCanvas = null;
      this.canvas.style.removeProperty('opacity');
    }
    this.invalidate();
  }

  invalidate() {
    this._dirty = true;
    if (!this._request) this._request = requestAnimationFrame(() => this.#tick());
  }

  #tick() {
    this._request = 0;
    this.controls.update();
    if (this._dirty) {
      this._dirty = false;
      // keep the depth range tight around the model: large CAD files z-fight otherwise
      const bounds=this.playbackBounds || this.bounds;
      const sphere=bounds.getBoundingSphere(new THREE.Sphere());
      let distance=this.camera.position.distanceTo(sphere.center);
      let reach=Math.max(sphere.radius*2.2,1);
      if(this.playbackBounds){
        // Using a sphere around the entire press puts the near plane next
        // to the camera, losing depth precision at the bed and skates.
        const forward=this.camera.getWorldDirection(new THREE.Vector3());
        const size=bounds.getSize(new THREE.Vector3());
        distance=forward.dot(sphere.center.sub(this.camera.position));
        reach=12+.5*(Math.abs(forward.x)*size.x+Math.abs(forward.y)*size.y+Math.abs(forward.z)*size.z);
      }
      this.camera.near = Math.max(0.05, distance - reach);
      this.camera.far = Math.max(this.camera.near + 1, distance + reach);
      this.camera.updateProjectionMatrix();
      this.beforePlayback?.();
      (this.playbackCanvas || this.renderer).render(this.scene, this.camera);
      for (const callback of this.onFrame) callback();
    }
    if (this._active && !this._request) this._request = requestAnimationFrame(() => this.#tick());
  }

  /** Arrow keys turn the model; + and - zoom; 0 resets. For people who do not use a pointer. */
  #key(event) {
    const step = THREE.MathUtils.degToRad(event.shiftKey ? 3 : 12);
    const offset = this.camera.position.clone().sub(this.controls.target);
    const up = this.camera.up.clone().normalize();
    const right = new THREE.Vector3().crossVectors(up, offset).normalize();
    if (event.key === 'ArrowLeft') { offset.applyAxisAngle(up, -step); }
    else if (event.key === 'ArrowRight') { offset.applyAxisAngle(up, step); }
    else if (event.key === 'ArrowUp') { offset.applyAxisAngle(right, -step); this.camera.up.applyAxisAngle(right, -step); }
    else if (event.key === 'ArrowDown') { offset.applyAxisAngle(right, step); this.camera.up.applyAxisAngle(right, step); }
    else if (event.key === '+' || event.key === '=') { offset.multiplyScalar(0.88); }
    else if (event.key === '-' || event.key === '_') { offset.multiplyScalar(1.14); }
    else if (event.key === '0') { this.frame(); event.preventDefault(); return; }
    else return;
    event.preventDefault();
    const length = THREE.MathUtils.clamp(offset.length(), this.controls.minDistance, this.controls.maxDistance);
    this.camera.position.copy(this.controls.target).add(offset.setLength(length));
    this.camera.lookAt(this.controls.target);
    this.invalidate();
  }

  /** Project a world point to stage pixels. Returns {x, y, front} (front=false when behind the camera). */
  project(point, out = {}) {
    const vector = point.clone().project(this.camera);
    const rect = this.host.getBoundingClientRect();
    out.x = (vector.x * 0.5 + 0.5) * rect.width;
    out.y = (-vector.y * 0.5 + 0.5) * rect.height;
    out.front = vector.z < 1;
    return out;
  }

  /** A PNG of the current view (used by the self-check page). */
  snapshot() {
    this.renderer.render(this.scene, this.camera);
    return this.canvas.toDataURL('image/png');
  }
}
