import * as T from 'three';
import sky from './art/voyage.webp';
import { surface } from './surfaces';

export function ocean(canvas: HTMLCanvasElement) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(46, 1, 0.1, 300);
  const ship = new T.Group();
  scene.add(ship, new T.HemisphereLight(0xffe7ce, 0xa988cf, 1.8));
  const light = new T.DirectionalLight(0xffd595, 3);
  light.position.set(4, 4, -3);
  scene.add(light);
  const sunset = new T.TextureLoader().load(sky);
  sunset.colorSpace = T.SRGBColorSpace;
  const uniforms = {
    sky: { value: sunset },
    aspect: { value: 1 },
    clock: { value: 0 },
    center: { value: 0 },
    distanceToShip: { value: 11.78 },
    heading: { value: 0 },
    tint: { value: new T.Color() },
  };
  const backdrop = new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      uniforms,
      depthWrite: false,
      depthTest: false,
      vertexShader: `varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}`,
      fragmentShader: `
 varying vec2 v;
 uniform sampler2D sky;
 uniform float aspect,clock,center,distanceToShip,heading;
 uniform vec3 tint;
 void main(){
 float x=(v.x-.5)*aspect;
 float y=v.y-.5;
 float width=max(1.58,aspect);
 vec2 tex=vec2(.5+x/width,.17+y*1.777/width);
 vec3 color=texture2D(sky,tex).rgb;
 if(y<0.){
 float depth=2.591/max(.001,-y);
 vec2 p=vec2(x*depth,depth-clock*3.);
 float wave=sin(p.y*2.4+sin(p.x*1.22+clock)*1.4)+.5*sin(p.y*5.7-p.x*1.8+sin(p.x*3.4))+.3*sin(p.y*9.4+p.x*2.);
 float fade=smoothstep(.0,.15,-y);
 float ripple=wave*fade;
 vec3 reflection=texture2D(sky,vec2(tex.x+ripple*.026,.17-y*.78+ripple*.065)).rgb;
 color=mix(vec3(.016,.032,.115),reflection,.35+.24*ripple);
 color+=vec3(1.,.56,.2)*exp(-abs(tex.x-.16-.5+ripple*.028)*32.)*smoothstep(-.8,.85,wave);
 vec2 local=mat2(cos(heading),-sin(heading),sin(heading),cos(heading))*vec2(p.x-center,depth-distanceToShip);
 float dz=local.y;
 float dx=abs(local.x);
 float wake=abs(dx-.74+dz*.41+ripple*.26);
 color+=vec3(.62,.75,.96)*smoothstep(.8,1.55,wave)*(1.-smoothstep(.05,.64,wake))*smoothstep(-10.,-2.,dz)*(1.-smoothstep(0.,1.,dz));
 color*=1.-.8*exp(-dx*dx*.53-dz*dz*.28);
 color=mix(texture2D(sky,tex).rgb,color,smoothstep(.0,.067,-y));
 }
 gl_FragColor=vec4(color*tint,1.);
 #include <colorspace_fragment>
 }`,
    })
  );
  backdrop.frustumCulled = false;
  backdrop.renderOrder = -10;
  scene.add(backdrop);
  const wood = new T.MeshStandardMaterial({ color: 0x532332 }),
    brass = new T.MeshStandardMaterial({ color: 0xf6a94b }),
    dark = new T.MeshStandardMaterial({ color: 0x261629 });
  const canvasMap = surface(512, 384, (c) => {
    c.fillStyle = '#ffdda4';
    c.fillRect(0, 0, 512, 384);
    c.fillStyle = '#b7673d';
    for (let i = 0; i <= 512; i += 64) c.fillRect(i, 0, 1, 384);
    c.strokeStyle = '#a9452b';
    c.lineWidth = 7;
    c.strokeRect(12, 12, 488, 360);
    c.fillStyle = '#373050';
    c.font = 'bold 118px monospace';
    c.textAlign = 'center';
    c.fillText('</>', 256, 235);
  });
  const sail = new T.MeshStandardMaterial({ map: canvasMap, side: T.DoubleSide, emissive: 0x935025 });
  const lamp = new T.MeshBasicMaterial({ color: 0xffd678 });
  function part(geo: T.BufferGeometry, mat: T.Material, x: number, y: number, z: number) {
    const mesh = new T.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    ship.add(mesh);
    return mesh;
  }
  function beam(x: number, y: number, z: number, w: number, h: number, d: number, m: T.Material = wood) {
    return part(new T.BoxGeometry(w, h, d), m, x, y, z);
  }
  function rope(a: number[], b: number[]) {
    const path = new T.LineCurve3(new T.Vector3(...a), new T.Vector3(...b));
    part(new T.TubeGeometry(path, 1, 0.009, 4), dark, 0, 0, 0);
  }
  for (const [y, r, h, m] of [
    [0.22, 0.88, 0.49, wood],
    [0.45, 0.9, 0.08, brass],
    [0.55, 0.91, 0.14, dark],
    [0.64, 0.92, 0.045, brass],
  ] as const) {
    const hull = part(new T.CylinderGeometry(r, r - h * 0.36, h, 18), m, 0, y, 0);
    hull.scale.z = 2.36;
  }
  beam(0, 0.75, 1.12, 1.27, 0.53, 0.68);
  beam(0, 1.04, 1.12, 1.4, 0.08, 0.8, brass);
  for (let i = -2; i <= 2; i++) beam(i * 0.23, 0.8, 1.47, 0.14, 0.19, 0.03, lamp);
  for (const s of [-1, 1]) {
    for (let i = -3; i <= 3; i++) {
      const x = s * 0.9 * Math.sqrt(1 - (i * 0.23) ** 2);
      beam(x, 0.78, i * 0.49, 0.05, 0.31, 0.05, brass);
      if (i < 3)
        rope([x, 0.91, i * 0.49], [s * 0.9 * Math.sqrt(1 - ((i + 1) * 0.23) ** 2), 0.91, (i + 1) * 0.49]);
    }
    rope([0, 4.51, 0], [s * 0.68, 0.7, 1.4]);
    rope([0, 4.51, 0], [s * 0.68, 0.7, -1.4]);
  }
  beam(0, 2.63, 0, 0.086, 4.04, 0.086);
  beam(0, 0.8, -2.21, 0.065, 0.065, 1.46).rotation.x = 0.28;
  rope([0, 4.56, 0], [0, 1, -2.88]);
  for (const [height, w, h] of [
    [3.03, 2.74, 1.81],
    [4.29, 1.91, 1.14],
  ]) {
    beam(0, height, 0, w + 0.25, 0.065, 0.065, dark);
    const fabric = new T.PlaneGeometry(w, h, 24, 12);
    const p = fabric.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i) / w,
        y = p.getY(i) / h;
      p.setXYZ(
        i,
        x * w * (1.1 - y * 0.2),
        y * h + 0.32 * x * x,
        -0.12 - 0.48 * Math.cos(y * Math.PI) * (1 - 2 * x * x)
      );
    }
    fabric.computeVertexNormals();
    part(fabric, sail, 0, height - h / 2, 0);
  }
  // Triangular foresail, tapered at the bow.
  const jib = new T.BufferGeometry();
  jib.setAttribute(
    'position',
    new T.Float32BufferAttribute([0, 3.63, -0.68, 0, 1.13, -2.56, 0, 1.2, -0.74], 3)
  );
  jib.computeVertexNormals();
  part(jib, new T.MeshStandardMaterial({ color: 0xffc080, emissive: 0x753116, side: T.DoubleSide }), 0, 0, 0);
  for (const side of [-1, 1])
    for (let j = -3; j <= 3; j++) {
      const x = side * 0.84 * Math.sqrt(1 - (j * 0.215) ** 2);
      part(new T.SphereGeometry(0.055, 8, 6), lamp, x, 0.29, j * 0.426);
    }
  const flag = beam(0.42, 4.59, 0, 0.87, 0.23, 0.025, new T.MeshStandardMaterial({ color: 0xff3839 }));
  const birds = Array.from({ length: 8 }, () => {
    const bird = new T.Group();
    scene.add(bird);
    for (const s of [-1, 1]) {
      const wing = new T.Mesh(new T.ConeGeometry(0.046, 0.41, 3), dark);
      wing.position.x = s * 0.18;
      bird.add(wing);
    }
    return bird;
  });
  // Surface flecks break against the waterline independently of the ship's roll.
  const froth = new T.InstancedMesh(
    new T.SphereGeometry(1, 6, 4),
    new T.MeshBasicMaterial({ color: 0xffedcb, transparent: true, opacity: 0.68, depthWrite: false }),
    128
  );
  const fleck = new T.Object3D();
  scene.add(froth);
  const palette = [0xffffff, 0xa8dfff, 0xffb683, 0xbb94ff].map((c) => new T.Color(c));
  const reduce =
    !canvas.hasAttribute('data-paused') && matchMedia('(prefers-reduced-motion: reduce)').matches;
  let t = 0,
    last = 0,
    frame = 0,
    port = 0,
    angle = -0.84;
  let drawn = false;
  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    drawn = false;
    renderer.setPixelRatio(Math.min(1.6, devicePixelRatio));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.position.set(0, 2.2, w / h <= 1 ? 18 : 11.78);
    camera.updateProjectionMatrix();
    uniforms.aspect.value = camera.aspect;
  }
  resize();
  window.addEventListener('resize', resize);
  function draw(now: number) {
    frame = requestAnimationFrame(draw);
    const dt = Math.min(0.065, (now - last) * 0.001);
    last = now;
    if (document.hidden || canvas.closest('[inert]')) return;
    const frozen = canvas.dataset.paused === 'true';
    if (frozen && drawn && sunset.image) return;
    if (!reduce) t += dt;
    const ease = reduce ? 1 : 1 - Math.exp(-dt * 2.1);
    angle += ([-0.84, 0.48, -1.19, 0.86][port] - angle) * ease;
    uniforms.tint.value.lerp(palette[port], ease);
    uniforms.clock.value = t;
    const x = camera.aspect <= 1 ? 0 : camera.aspect * 1.22;
    uniforms.center.value = x;
    uniforms.distanceToShip.value = camera.position.z;
    uniforms.heading.value = angle;
    ship.position.set(x, -0.065 + 0.05 * Math.sin(1.7 * t), 0);
    ship.rotation.set(0.035 * Math.sin(1.7 * t), angle, 0.055 * Math.sin(1.25 * t));
    froth.position.set(x, 0, 0);
    froth.rotation.y = angle;
    for (let i = 0; i < froth.count; i++) {
      const u = (i * 0.618 + t * 0.51) % 1;
      const theta = i * 2.4;
      const r = 0.86 + 0.34 * u;
      fleck.position.set(
        Math.sin(theta) * r,
        0.024 + 0.034 * Math.sin(i * 9 + t * 5),
        Math.cos(theta) * r * 2.15 + u * 0.3
      );
      const size = 0.12 * Math.sin(u * Math.PI);
      fleck.scale.set(size, 0.024, size * 1.9);
      fleck.updateMatrix();
      froth.setMatrixAt(i, fleck.matrix);
    }
    froth.instanceMatrix.needsUpdate = true;
    flag.rotation.y = 0.27 * Math.sin(4 * t);
    birds.forEach((bird, i) => {
      bird.position.set(
        ((t * 0.84 + i * 0.95) % 24) - 11,
        6 + Math.sin(i * 4 + t * 0.5) * 0.62,
        -9 - i * 0.56
      );
      bird.children.forEach(
        (wing, j) => (wing.rotation.z = (j ? 1 : -1) * (1.3 + 0.45 * Math.sin(t * 5 + i)))
      );
    });
    renderer.render(scene, camera);
    drawn = !!sunset.image;
  }
  frame = requestAnimationFrame(draw);
  return {
    go(i: number) {
      port = i;
    },
    dispose() {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      scene.traverse((o) => {
        if (o instanceof T.Mesh) {
          o.geometry.dispose();
          o.material.dispose();
        }
      });
      froth.dispose();
      sunset.dispose();
      canvasMap.dispose();
      renderer.dispose();
    },
  };
}
