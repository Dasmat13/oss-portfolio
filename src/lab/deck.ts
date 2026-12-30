import cloudURL from './art/trade.webp';
import islandsURL from './art/islands.webp';
import * as T from 'three';
import woodURL from './art/walnut.webp';
import skyURL from './art/voyage.webp';
import mapURL from './art/chart.webp';
import { surface } from './surfaces';

export function deck(canvas: HTMLCanvasElement, activate: (n: number) => void, hint: (text: string) => void) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(66, 1, 0.04, 220);
  const fog = new T.FogExp2(0xffb88a, 0.011);
  scene.fog = fog;
  const loader = new T.TextureLoader();
  function texture(url: string) {
    const tex = loader.load(url);
    tex.colorSpace = T.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }
  const sky = texture(skyURL),
    overhead = texture(cloudURL),
    timber = texture(woodURL),
    chart = texture(mapURL);
  sky.wrapS = T.MirroredRepeatWrapping;
  sky.repeat.x = 4;
  const skyMat = new T.ShaderMaterial({
    side: T.BackSide,
    uniforms: { sky: { value: sky }, clouds: { value: overhead }, day: { value: 0 }, level: { value: 1 } },
    vertexShader: `varying vec2 v;varying vec3 direction;
 void main(){
   v=uv;
   direction=position;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,
    fragmentShader: `uniform sampler2D sky,clouds;uniform float day,level;
 varying vec2 v;varying vec3 direction;
 void main(){
 // Keep the painted horizon at the original height and blend the pole in 3D.
 vec3 ray=normalize(direction);
 float altitude=clamp(ray.y,0.,1.);
 float y=.205+ray.y*(1.0-.22*altitude);
 vec3 dusk=texture2D(sky,vec2(v.x*4.,y)).rgb;
 dusk=mix(dusk,vec3(.012,.008,.077),smoothstep(.58,.92,altitude));
 vec3 noon=mix(vec3(.035,.29,.78),vec3(.84,.93,1.),smoothstep(.13,.78,dusk.r));
 vec3 cloud=texture2D(clouds,vec2(.62,.55)+ray.xz*vec2(.37,.38)).rgb;
 noon=mix(noon,cloud,smoothstep(.5,.9,altitude));
 vec3 c=mix(dusk,noon,day);
 vec3 grid=ray*72.;
 vec3 cell=floor(grid);
 float seed=fract(sin(dot(cell,vec3(12.9898,78.233,37.719)))*43758.5453);
 float star=1.-smoothstep(.02,.17,length(fract(grid)-.5));
 float moon=distance(ray,normalize(vec3(.36,1.,-.18)));
 float disc=1.-smoothstep(.063,.066,moon);
 float shade=smoothstep(.062,.065,distance(ray,normalize(vec3(.322,1.,-.15))));
 c+=(1.-day)*vec3(1.,.89,.69)*(star*step(.87,seed)*smoothstep(.58,.9,altitude)
    +disc*shade+.16*exp(-moon*9.));
 gl_FragColor=vec4(c*level,1.);
 #include <colorspace_fragment>
 }`,
  });
  const dome = new T.Mesh(new T.SphereGeometry(120, 96, 64), skyMat);
  dome.rotation.y = (3 * Math.PI) / 4;
  scene.add(dome);
  scene.background = new T.Color(0x392965);
  const fill = new T.HemisphereLight(0xffebcf, 0x9874ab, 1.36),
    sun = new T.DirectionalLight(0xffbf72, 2.9);
  sun.position.set(6, 8, -9);
  scene.add(sun, fill);
  const water = new T.ShaderMaterial({
    uniforms: { t: { value: 0 }, day: { value: 0 }, storm: { value: 0 } },
    vertexShader: `uniform float t;varying vec3 pos;
 void main(){vec3 p=position; p.y+=.19*sin(p.x*.79+t)*sin(p.z*.73+t)+.09*sin(2.*p.z+t*1.72);pos=p;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
    fragmentShader: `uniform float t,day,storm;varying vec3 pos;
 void main(){vec2 p=pos.xz;float d=length(p);float k=sin(3.*p.y+t*2.+sin(p.x*1.2+t))+sin(6.*p.y+t*3.3+sin(p.x*2.43+t)*2.)*.47+.33*sin(p.y*11.-t*1.9+p.x*3.);
 vec3 c=mix(vec3(.016,.059,.15),vec3(.01,.36,.44),day)+vec3(.024,.062,.085)*k;
 float spec=pow(max(0.,dot(normalize(p),normalize(vec2(.26,-1.)))),25.);
 c+=vec3(1.,.48,.18)*(1.-day*.65)*(.17+1.25*smoothstep(.3,1.4,k))*spec;
 c=mix(c,vec3(.72,.35,.39),smoothstep(18.,95.,d));c*=1.-.75*storm;
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`,
  });
  const sea = new T.Mesh(new T.PlaneGeometry(206, 206, 180, 180).rotateX(-Math.PI / 2), water);
  sea.position.y = -1.55;
  scene.add(sea);
  const plank = new T.MeshStandardMaterial({ map: timber, color: 0xe2b59e });
  const basic = (color: number) => new T.MeshBasicMaterial({ color });
  const dark = new T.MeshStandardMaterial({ color: 0x31171b }),
    iron = new T.MeshStandardMaterial({ color: 0x25212b }),
    gold = new T.MeshStandardMaterial({ color: 0xd48b3f, metalness: 0.18, roughness: 0.38 }),
    red = new T.MeshStandardMaterial({ color: 0x891d33 }),
    hemp = new T.MeshStandardMaterial({ color: 0x926441 });
  const fire = basic(0xffdc88);
  const cube = new T.BoxGeometry(),
    tube = new T.CylinderGeometry(1, 1, 1, 16),
    ball = new T.SphereGeometry(1, 16, 10);
  function put(
    parent: T.Object3D,
    g: T.BufferGeometry,
    m: T.Material,
    x: number,
    y: number,
    z: number,
    w = 1,
    h = 1,
    d = 1
  ) {
    const o = new T.Mesh(g, m);
    o.position.set(x, y, z);
    o.scale.set(w, h, d);
    parent.add(o);
    return o;
  }
  function group(x: number, y: number, z: number) {
    const o = new T.Group();
    o.position.set(x, y, z);
    scene.add(o);
    return o;
  }
  const box = (
    p: T.Object3D,
    m: T.Material,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number
  ) => put(p, cube, m, x, y, z, w, h, d);
  const cyl = (p: T.Object3D, m: T.Material, x: number, y: number, z: number, r: number, h: number) =>
    put(p, tube, m, x, y, z, r, h, r);
  function beam(p: T.Object3D, m: T.Material, a: number[], b: number[], r: number) {
    const v = new T.Vector3(...a),
      end = new T.Vector3(...b),
      delta = end.clone().sub(v);
    const o = cyl(p, m, 0, 0, 0, r, delta.length());
    o.position.lerpVectors(v, end, 0.5);
    o.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), delta.normalize());
    return o;
  }
  const hot: T.Mesh[] = [];
  function link(o: T.Mesh, n: number, title: string) {
    o.userData = { n, title };
    hot.push(o);
  }
  function sign(str: string, x: number, y: number, z: number, width: number, back = false) {
    const tex = surface(768, 144, (c) => {
      c.fillStyle = '#23141b';
      c.fillRect(0, 0, 768, 144);
      c.strokeStyle = '#d99d5a';
      c.lineWidth = 4;
      c.strokeRect(8, 8, 752, 128);
      c.fillStyle = '#ffe1aa';
      c.font = 'bold 57px Georgia';
      c.textAlign = 'center';
      c.fillText(str, 384, 91, 715);
    });
    const o = put(
      scene,
      new T.PlaneGeometry(width, width * 0.1875),
      new T.MeshBasicMaterial({ map: tex }),
      x,
      y,
      z
    );
    if (back) o.rotation.y = Math.PI;
    return o;
  }
  const brass = basic(0xf5b957);
  for (const x of [-2.48, -1.52, -0.56, 0.56, 1.52, 2.48]) {
    for (const z of [-7.74, -5.05, -2.36, 0.33, 3.02]) cyl(scene, gold, x, 0.001, z, 0.024, 0.005);
  }
  const halo = surface(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 2, 64, 64, 64);
    g.addColorStop(0, '#ffb13899');
    g.addColorStop(0.32, '#ff842626');
    g.addColorStop(1, '#ff682000');
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
  });
  const glow = new T.SpriteMaterial({
    map: halo,
    transparent: true,
    blending: T.AdditiveBlending,
    depthWrite: false,
  });
  function lantern(x: number, y: number, z: number) {
    cyl(scene, fire, x, y, z, 0.092, 0.28);
    for (const s of [-1, 1]) {
      cyl(scene, iron, x, y + s * 0.154, z, 0.128, 0.042);
      for (const j of [-1, 1]) cyl(scene, iron, x + s * 0.065, y, z + j * 0.065, 0.012, 0.31);
    }
    put(scene, new T.ConeGeometry(0.16, 0.12, 8), gold, x, y + 0.23, z);
    const sprite = new T.Sprite(glow);
    sprite.position.set(x, y, z);
    sprite.scale.setScalar(1.45);
    scene.add(sprite);
  }
  // Planks, gunwales and belaying posts.
  for (let i = -13; i <= 13; i++) box(scene, plank, i * 0.24, -0.07, 0.5, 0.237, 0.14, 17);
  for (const side of [-1, 1]) {
    box(scene, dark, side * 3.19, -0.68, 0.45, 0.17, 2.35, 17);
    for (let i = -8; i <= 4; i++) {
      box(scene, plank, side * 3.11, 0.59, i, 0.165, 1.19, 0.16);
      box(scene, gold, side * 3.11, 1.1, i, 0.17, 0.07, 0.17);
      if (i % 3 === 0) lantern(side * 3.11, 1.39, i);
    }
    for (const y of [0.51, 0.77, 1.08])
      box(scene, y === 0.77 ? gold : dark, side * 3.11, y, -2, 0.16, 0.08, 12.24);
    for (const z of [-6.8, -1.7, 2.7]) {
      const x = side * 2.52;
      cyl(scene, plank, x, 0.46, z, 0.345, 0.92);
      for (const y of [0.08, 0.29, 0.7, 0.86]) cyl(scene, iron, x, y, z, 0.352, 0.047);
    }
    for (const z of [-5, 0.1]) {
      const x = side * 2.51;
      box(scene, red, x, 0.31, z, 1, 0.36, 0.61);
      for (const j of [-1, 1]) cyl(scene, dark, x + 0.32 * j, 0.2, z, 0.2, 0.71).rotation.x = Math.PI / 2;
      cyl(scene, iron, x, 0.59, z, 0.17, 1.72).rotation.z = -side * 1.69;
      for (const u of [-0.55, 0.02, 0.78])
        cyl(scene, gold, x + u * side, 0.59 + u * 0.12, z, 0.18, 0.052).rotation.z = -side * 1.69;
    }
  }
  for (let i = -3; i <= 3; i++) box(scene, dark, i, 0.56, -7.94, 0.15, 1.1, 0.16);
  box(scene, plank, 0, 0.88, -7.94, 6.4, 0.3, 0.17);
  const mast = -3.9;
  cyl(scene, plank, 0, 5, mast, 0.22, 10);
  for (const y of [0.1, 0.23, 0.35, 1.5, 3.61, 7.51, 8.1]) cyl(scene, gold, 0, y, mast, 0.253, 0.083);
  for (const side of [-1, 1]) {
    for (let i = 0; i < 5; i++) beam(scene, hemp, [side * 3.09, 1, -5.6 + i * 0.73], [0, 8, mast], 0.019);
    for (let i = 0; i < 12; i++) {
      const k = i * 0.061;
      beam(
        scene,
        hemp,
        [side * 3.09 * (1 - k), 1 + 7 * k, -5.6 + 1.7 * k],
        [side * 3.09 * (1 - k), 1 + 7 * k, -2.68 - 1.22 * k],
        0.012
      );
    }
    beam(scene, dark, [0, 8, mast], [side * 3, 1, 3.9], 0.027);
  }
  const sailMap = surface(1024, 512, (c) => {
    c.fillStyle = '#ffdfae';
    c.fillRect(0, 0, 1024, 512);
    c.fillStyle = '#993047';
    c.fillRect(0, 470, 1024, 42);
    c.fillRect(0, 0, 1024, 20);
    c.strokeStyle = '#b68d6244';
    for (let x = 0; x < 1024; x += 64) c.strokeRect(x, 0, 64, 512);
    c.fillStyle = '#702438';
    c.textAlign = 'center';
    c.font = 'bold 152px Georgia';
    c.fillText('DH', 512, 292);
  });
  const cloth = new T.PlaneGeometry(9, 4.1, 34, 16),
    verts = cloth.attributes.position,
    base = verts.array.slice();
  put(
    scene,
    cloth,
    new T.MeshStandardMaterial({ map: sailMap, side: T.DoubleSide, emissive: 0x422012 }),
    0,
    5.63,
    mast - 0.26
  );
  beam(scene, dark, [-4.82, 7.71, mast], [4.82, 7.71, mast], 0.106);
  // Wheel, spokes and brass fittings.
  const helm = group(0, 1.08, 1.03);
  box(scene, dark, 0, 0.57, 0.86, 0.32, 1.17, 0.28);
  for (const r of [0.53, 0.61])
    put(helm, new T.TorusGeometry(r, 0.042, 8, 48), r > 0.55 ? gold : dark, 0, 0, 0);
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 5,
      x = Math.sin(a),
      y = Math.cos(a);
    beam(helm, dark, [0, 0, 0], [x * 0.8, y * 0.8, 0], 0.039);
    put(helm, ball, gold, x * 0.8, y * 0.8, 0, 0.056, 0.056, 0.056);
  }
  cyl(helm, gold, 0, 0, 0, 0.15, 0.16).rotation.x = Math.PI / 2;
  link(
    put(
      helm,
      new T.CircleGeometry(0.82, 36),
      new T.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }),
      0,
      0,
      0.09
    ),
    -1,
    'Open sea chart'
  );
  // Walk-through stern cabin.
  box(scene, plank, 0, 1.9, 8.91, 6.4, 3.8, 0.18);
  box(scene, dark, 0, 3.8, 6.45, 6.48, 0.22, 5.16);
  box(scene, red, 0, 0.015, 5.8, 2.5, 0.018, 3.62);
  for (const s of [-1, 1]) {
    box(scene, plank, s * 3.12, 1.9, 6.45, 0.16, 3.8, 5.1);
    box(scene, plank, s * 2, 1.9, 4.04, 2.27, 3.8, 0.2);
    box(scene, gold, s * 0.9, 1.36, 3.91, 0.072, 2.72, 0.07);
    box(scene, gold, s * 1.17, 0.028, 5.8, 0.032, 0.012, 3.56);
    lantern(s * 1.28, 1.95, 3.75);
    for (let i = 0; i < 4; i++) {
      box(scene, dark, s * 2.83, 0.52 + i * 0.53, 7.15, 0.48, 0.074, 2.55);
      for (let k = 0; k < 13; k++)
        box(
          scene,
          [red, hemp, iron, dark][(k + i) % 4],
          s * 2.83,
          0.75 + i * 0.53,
          6.04 + k * 0.18,
          0.4,
          0.37 + Math.sin(k * 12) * 0.08,
          0.159
        );
    }
  }
  box(scene, plank, 0, 3.22, 4.04, 1.96, 1.15, 0.2);
  link(sign('CAPTAIN’S CABIN', 0, 3.13, 3.921, 2.08, true), -3, 'Enter cabin');
  for (let i = -2; i <= 2; i++) box(scene, dark, i * 1.48, 1.9, 8.74, 0.11, 3.8, 0.17);
  box(scene, plank, 0, 0.9, 7.44, 4.36, 0.17, 1.45);
  for (const x of [-1.96, 1.96]) for (const z of [6.86, 7.97]) box(scene, dark, x, 0.45, z, 0.14, 0.9, 0.14);
  const monitor = box(scene, iron, 0, 1.77, 7.91, 2.34, 1.36, 0.14);
  link(monitor, -2, 'Launch engineering studio');
  const displayMap = sky.clone();
  displayMap.repeat.set(1, 1);
  const desk = put(
    scene,
    new T.PlaneGeometry(2.22, 1.25),
    new T.MeshBasicMaterial({ map: displayMap }),
    0,
    1.77,
    7.83
  );
  desk.rotation.y = Math.PI;
  link(sign('DASMAT  /  WORKSTATION', 0, 1.74, 7.815, 1.94, true), -2, 'Launch engineering studio');
  link(sign('RÉSUMÉ', -1.6, 1.19, 7.19, 0.93, true), 4, 'Résumé & contact');
  link(sign('CREDENTIALS', 1.6, 1.19, 7.19, 1.03, true), 3, 'Roles & awards');
  for (const s of [-1, 1]) {
    lantern(s * 1.94, 1.28, 7.85);
    cyl(scene, gold, s * 1.56, 1.125, 7.47, 0.16, 0.28);
  }
  const journal = box(scene, red, -1.47, 1.05, 6.98, 0.61, 0.12, 0.35);
  link(journal, 4, 'Résumé & contact');
  const cup = cyl(scene, gold, 1.49, 1.28, 7.56, 0.146, 0.33);
  link(cup, 3, 'Roles & awards');
  for (let j = -1; j <= 1; j += 2) {
    put(scene, new T.TorusGeometry(0.115, 0.024, 6, 22), gold, 1.49 + j * 0.15, 1.33, 7.56);
    box(scene, dark, j * 1.25, 1.82, 8.15, 0.16, 1.81, 0.34);
    for (let k = 0; k < 5; k++) box(scene, brass, j * 1.25, 1.2 + 0.24 * k, 7.97, 0.16, 0.024, 0.02);
  }
  const table = put(
    scene,
    new T.PlaneGeometry(1.59, 0.77),
    new T.MeshBasicMaterial({ map: chart }),
    0,
    1,
    7.18
  );
  table.rotation.set(-Math.PI / 2, 0, Math.PI);
  link(table, -1, 'Open sea chart');
  const cabinLight = new T.PointLight(0xffb363, 12, 6);
  cabinLight.position.set(0, 2.9, 6.45);
  scene.add(cabinLight);
  const shade = surface(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, '#090009ee');
    g.addColorStop(1, '#09000900');
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
  });
  const shadow = new T.MeshBasicMaterial({ map: shade, transparent: true, depthWrite: false });
  for (const x of [-2.48, 2.48])
    for (const z of [-6.8, -5, -1.7, 0.1, 2.7])
      put(scene, new T.PlaneGeometry(2, 1.6), shadow, x, 0.011, z).rotation.x = -Math.PI / 2;
  for (const z of [mast, 1])
    put(scene, new T.PlaneGeometry(2.5, 2), shadow, 0, 0.01, z).rotation.x = -Math.PI / 2;
  const mastLight = new T.PointLight(0xffa35d, 6, 6);
  mastLight.position.set(1.5, 2, 2.9);
  scene.add(mastLight);
  const ports: T.Group[] = [];
  const spray: T.Mesh[] = [];
  const titles = ['Go Harbor', 'Kubernetes Keep', 'Cloud Falls', 'Upstream Summit'];
  const views: T.MeshBasicMaterial[] = [];
  const atlas = texture(islandsURL);
  const splash = new T.MeshBasicMaterial({
    color: 0xe1f8ff,
    transparent: true,
    opacity: 0.56,
    depthWrite: false,
  });
  for (let i = 0; i < 4; i++) {
    const a = -0.81 + i * 0.54,
      g = group(Math.sin(a) * 37, -1.57, -Math.cos(a) * 37 - 6);
    ports.push(g);
    g.rotation.y = -a;
    const island = i ? atlas.clone() : atlas;
    island.repeat.set(0.493, 0.406);
    island.offset.set(i % 2 ? 0.506 : 0.004, i < 2 ? 0.589 : 0.08);
    const material = new T.MeshBasicMaterial({ map: island, alphaTest: 0.47 });
    views.push(material);
    const coast = put(g, new T.PlaneGeometry(17, 14), material, 0, 6.57, 0);
    link(coast, i + 10, titles[i]);
    if (i === 2) {
      for (let j = 0; j < 65; j++) spray.push(put(g, ball, splash, 0, 0, 0.16, 0.045, 0.17, 0.035));
    }
  }
  const bolt = group(0, 0, 0);
  const electric = basic(0xe0edff);
  let point = [-11, 26, -30];
  for (let i = 1; i <= 22; i++) {
    const next = [-11 + Math.sin(i * 38) * 1.8 + Math.sin(i * 2), 26 - i * 1.2, -30];
    beam(bolt, electric, point, next, 0.042);
    point = next;
  }
  const dolphins = [-1, 1].map((s) => {
    const g = group(s * 7, 0, 0);
    const blue = new T.MeshStandardMaterial({ color: 0x376281 });
    put(g, ball, blue, 0, 0, 0, 0.26, 0.25, 1.04);
    put(g, ball, blue, 0, -0.034, -1, 0.1, 0.081, 0.35);
    put(g, new T.ConeGeometry(0.19, 0.47, 4), blue, 0, 0.36, 0.04).rotation.x = 0.53;
    for (const k of [-1, 1]) {
      put(g, ball, blue, 0.26 * k, 0, 0.96, 0.44, 0.05, 0.16).rotation.y = -k * 0.43;
      put(g, ball, blue, 0.29 * k, -0.11, -0.32, 0.36, 0.06, 0.16).rotation.y = -k * 0.6;
    }
    return g;
  });
  const rainPoints = new Float32Array(1500 * 6);
  for (let i = 0; i < rainPoints.length; i += 6) {
    rainPoints[i] = Math.random() * 30 - 15;
    rainPoints[i + 1] = Math.random() * 14;
    rainPoints[i + 2] = rainPoints[i + 5] = Math.random() * 22 - 14;
    rainPoints[i + 3] = rainPoints[i] + 0.05;
    rainPoints[i + 4] = rainPoints[i + 1] - 0.33;
  }
  const rainGeo = new T.BufferGeometry();
  rainGeo.setAttribute('position', new T.BufferAttribute(rainPoints, 3));
  const rain = new T.LineSegments(
    rainGeo,
    new T.LineBasicMaterial({ color: 0xbbceff, transparent: true, opacity: 0.48 })
  );
  scene.add(rain);
  const mist = surface(128, 128, (c) => {
    const r = c.createRadialGradient(64, 64, 2, 64, 64, 64);
    r.addColorStop(0, '#fff5eacf');
    r.addColorStop(1, '#fff6ed00');
    c.fillStyle = r;
    c.fillRect(0, 0, 128, 128);
  });
  const clouds = new T.Group();
  scene.add(clouds);
  const vapour = new T.SpriteMaterial({ map: mist, transparent: true, depthWrite: false });
  for (let i = 0; i < 42; i++) {
    const o = new T.Sprite(vapour);
    o.position.set(Math.sin(i * 31) * 14, 8 + Math.sin(i * 71) * 3, 9 + Math.cos(i) * 8);
    o.scale.set(15, 7, 1);
    clouds.add(o);
  }
  // First-person motion and guided approaches share one camera.
  camera.position.set(14, 13, 3.54);
  const keys = new Set<string>(),
    dest = new T.Vector3(),
    ray = new T.Raycaster();
  let yaw = 1.23,
    pitch = -0.63,
    targetYaw = 0,
    targetPitch = 0,
    transit = true,
    mode = 0,
    still = false,
    paused = false,
    t = 0,
    frame = 0,
    last = 0,
    port = -1;
  function go(n: number) {
    keys.clear();
    transit = true;
    port = n - 3;
    const a = port >= 0 ? -0.81 + port * 0.54 : 0;
    if (n === 1) dest.set(0, 1.68, 4.88);
    else if (n === 0) dest.set(0, 1.78, 3.16);
    else dest.set(0, 1.89, -6.71);
    targetYaw = n === 1 ? Math.PI : -a;
    targetYaw += Math.round((yaw - targetYaw) / (2 * Math.PI)) * 2 * Math.PI;
    targetPitch = n === 0 ? -0.16 : n === 1 ? -0.09 : n === 2 ? 0.09 : 0.11;
  }
  function resize() {
    camera.aspect = canvas.clientWidth / canvas.clientHeight;
    camera.fov = camera.aspect < 0.82 ? 88 : 66;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.45));
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
  }
  function key(e: KeyboardEvent) {
    if (paused || e.ctrlKey || e.altKey || e.metaKey) return;
    const k = e.key.toLowerCase();
    if (e.type === 'keydown') keys.add(k);
    else keys.delete(k);
  }
  function clear() {
    keys.clear();
    drag = null;
  }
  let drag: { x: number; y: number; distance: number } | null = null;
  function hit(e: PointerEvent) {
    const b = canvas.getBoundingClientRect();
    ray.setFromCamera(
      new T.Vector2(((e.clientX - b.left) / b.width) * 2 - 1, 1 - ((e.clientY - b.top) / b.height) * 2),
      camera
    );
    return ray.intersectObjects(hot, false).find((h) => {
      const n = h.object.userData.n;
      if (n >= 10) return camera.position.z < 3.8 && h.uv && h.uv.y < 0.8;
      if (n === -3) return camera.position.z < 4;
      return h.object.position.z < 2 || camera.position.z > 3.92;
    })?.object.userData;
  }
  function pointer(e: PointerEvent) {
    if (paused) return;
    if (e.type === 'pointerdown') {
      canvas.setPointerCapture(e.pointerId);
      drag = { x: e.clientX, y: e.clientY, distance: 0 };
      hint('');
      return;
    }
    if (e.type === 'pointermove' && drag) {
      const dx = e.clientX - drag.x,
        dy = e.clientY - drag.y;
      drag.distance += Math.hypot(dx, dy);
      drag.x = e.clientX;
      drag.y = e.clientY;
      if (drag.distance > 4 && camera.position.y < 2.3) {
        transit = false;
        yaw += dx * 0.004;
        pitch = T.MathUtils.clamp(pitch + dy * 0.004, -1.08, 1.28);
      }
      return;
    }
    const data = hit(e);
    if (e.type === 'pointerup') {
      if (drag && drag.distance < 7 && data) activate(data.n);
      drag = null;
      hint('');
      return;
    }
    canvas.style.cursor = data ? 'pointer' : 'grab';
    hint(data?.title || '');
  }
  const stop = new AbortController(),
    options = { signal: stop.signal };
  window.addEventListener('resize', resize, options);
  window.addEventListener('keydown', key, options);
  window.addEventListener('keyup', key, options);
  window.addEventListener('blur', clear, options);
  for (const event of ['pointermove', 'pointerdown', 'pointerup'] as const)
    canvas.addEventListener(event, pointer, options);
  canvas.addEventListener('pointercancel', clear, options);
  resize();
  function draw(now: number) {
    frame = requestAnimationFrame(draw);
    const dt = Math.min(0.08, (now - last) * 0.001);
    last = now;
    if (paused || document.hidden) return;
    if (!still) t += dt;
    const pos = camera.position;
    const f = Number(keys.has('w')) - Number(keys.has('s')),
      r = Number(keys.has('d')) - Number(keys.has('a'));
    if ((f || r) && pos.y < 2.1) {
      transit = false;
      const pace = (dt * 3.5) / Math.hypot(f, r);
      let x = T.MathUtils.clamp(pos.x + (r * Math.cos(yaw) - f * Math.sin(yaw)) * pace, -2.66, 2.66);
      let z = T.MathUtils.clamp(pos.z - (f * Math.cos(yaw) + r * Math.sin(yaw)) * pace, -7.47, 6.54);
      if (z > 3.72 && z < 4.36 && Math.abs(x) > 0.68) {
        if (pos.z <= 3.72 || pos.z >= 4.36) z = pos.z;
        else x = pos.x;
      }
      if (Math.hypot(x, z - mast) > 0.48 && Math.hypot(x, z - 1) > 0.54) pos.set(x, 1.78, z);
    } else if (transit) {
      const k = still ? 1 : 1 - Math.exp(-dt * (pos.y > 2.4 ? 1.37 : 3.65));
      // Walk around the mainmast and helm on the guided route.
      const across = pos.y < 2.4 && ((pos.z > -3.9 && dest.z < -3.9) || (pos.z < -3.9 && dest.z > -3.9));
      if (across && !still) pos.x = T.MathUtils.lerp(pos.x, 1.65, k);
      pos.lerp(dest, k);
      yaw += (targetYaw - yaw) * k;
      pitch += (targetPitch - pitch) * k;
      if (pos.distanceTo(dest) < 0.005 && Math.abs(yaw - targetYaw) < 0.006) transit = false;
    }
    dome.position.copy(pos);
    camera.rotation.set(pitch, yaw, still ? 0 : Math.sin(t * 0.74) * 0.012, 'YXZ');
    clouds.visible = pos.y > 3.25 && !still;
    vapour.opacity = T.MathUtils.smoothstep(pos.y, 3.25, 9) * 0.74;
    for (let i = 0; i < ports.length; i++) {
      const a = -0.81 + i * 0.54,
        d = i === port ? 17 : 37;
      ports[i].position.lerp(
        new T.Vector3(Math.sin(a) * d, -1.57, -Math.cos(a) * d - 6),
        still ? 1 : 1 - Math.exp(-dt * 1.24)
      );
    }
    for (let i = 0; i < verts.count; i++)
      verts.setZ(i, -0.62 * Math.cos(base[i * 3 + 1] * 0.75) + 0.08 * Math.sin(3 * t + base[i * 3] * 2));
    verts.needsUpdate = true;
    helm.rotation.z = 0.13 * Math.sin(t * 0.86);
    water.uniforms.t.value = t;
    spray.forEach((o, i) => {
      const u = (i * 0.618 + t * 0.68) % 1;
      o.position.set(-0.13 + Math.sin(i * 27) * 0.43 + u * 0.32, 4.57 * (1 - u * u), 0.2 + u * 0.22);
      o.scale.y = 0.04 + u * 0.18;
    });
    dolphins.forEach((g, i) => {
      const phase = ((t * 0.3 + i * 0.53) % 1) * Math.PI;
      g.position.set(-4.4 + phase * 3, -1.98 + 2.18 * Math.sin(phase), -11 - i * 1.6);
      g.rotation.set(0, -Math.PI / 2, 0.65 * Math.cos(phase), 'ZXY');
    });
    const storm = mode === 2;
    const flash = storm && !still && t % 9 < 0.17 ? 2 : 0;
    bolt.rotation.y = targetYaw + 0.21;
    bolt.visible = flash > 0;
    views.forEach((m) => m.color.set(storm ? 0x8791bd : 0xffffff).multiplyScalar(1 + flash));
    sun.intensity = (storm ? 0.36 : mode === 1 ? 3.6 : 2.9) + flash;
    skyMat.uniforms.level.value = (storm ? 0.18 : 1) + flash;
    skyMat.uniforms.day.value = mode === 1 ? 1 : storm ? 0.82 : 0;
    rain.visible = storm && pos.z < 4;
    if (rain.visible && !still) {
      for (let i = 1; i < rainPoints.length; i += 6) {
        rainPoints[i] = (rainPoints[i] + 14 - dt * 12) % 14;
        rainPoints[i + 3] = rainPoints[i] - 0.33;
      }
      rainGeo.attributes.position.needsUpdate = true;
    }
    renderer.render(scene, camera);
  }
  frame = requestAnimationFrame(draw);
  return {
    go,
    move(k: string, on: boolean) {
      if (on) keys.add(k);
      else keys.delete(k);
    },
    settings(w: number, s: boolean, p: boolean) {
      mode = w;
      still = s;
      paused = p;
      if (p) clear();
      water.uniforms.day.value = Number(w === 1);
      water.uniforms.storm.value = Number(w === 2);
      fill.color.set(w === 2 ? 0x697393 : w === 1 ? 0xbdeaff : 0xffebcf);
      fog.color.set(w === 2 ? 0x555372 : w === 1 ? 0x9eceff : 0xffb88a);
    },
    dispose() {
      stop.abort();
      cancelAnimationFrame(frame);
      scene.traverse((o) => {
        if (o instanceof T.Mesh || o instanceof T.LineSegments || o instanceof T.Sprite) {
          o.geometry.dispose();
          o.material.map?.dispose();
          o.material.dispose();
        }
      });
      sky.dispose();
      overhead.dispose();
      renderer.dispose();
    },
  };
}
