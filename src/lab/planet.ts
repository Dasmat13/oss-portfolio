import * as T from 'three';

// Object-space noise keeps the bands anchored to the planet as it rotates.
export function planet(radius: number, ice: boolean) {
  const mat = new T.ShaderMaterial({
    uniforms: { cold: { value: ice ? 1 : 0 } },
    vertexShader: `
 varying vec3 pos, viewNormal, toEye;
 void main(){
    pos=normalize(position);
    viewNormal=normalMatrix*normal;
    vec4 p=modelViewMatrix*vec4(position,1.);
    toEye=-p.xyz;
    gl_Position=projectionMatrix*p;
 }`,
    fragmentShader: `
 varying vec3 pos, viewNormal, toEye;
 uniform float cold;
 float hash(vec3 p){
   p=fract(p*.1031);
   p+=dot(p,p.yzx+33.33);
   return fract((p.x+p.y)*p.z);
 }
 float noise(vec3 p){
   vec3 i=floor(p),f=fract(p);
   f=f*f*(3.-2.*f);
   vec2 o=vec2(0.,1.);
   return mix(mix(mix(hash(i),hash(i+o.yxx),f.x),mix(hash(i+o.xyx),hash(i+o.yyx),f.x),f.y),
              mix(mix(hash(i+o.xxy),hash(i+o.yxy),f.x),mix(hash(i+o.xyy),hash(i+o.yyy),f.x),f.y),f.z);
 }
 void main(){
   vec3 p=normalize(pos);
   vec3 n=normalize(viewNormal);
   float rim=pow(1.-max(0.,dot(n,normalize(toEye))),3.);
   float wind=noise(p*5.)*.16+noise(p*16.)*.04+noise(p*48.)*.015;
   float bands=noise(vec3(p.x,(p.y+wind)*28.,p.z))*.68+noise(p*26.)*.18+.14*sin(190.*(p.y+wind));
   vec3 warm=mix(vec3(.21,.025,.015),vec3(1.7,.7,.32),smoothstep(.15,.8,bands));
   vec3 blue=mix(vec3(.002,.03,.18),vec3(.05,1.,1.6),smoothstep(.1,.84,bands));
   float light=smoothstep(-.32,.94,dot(n,normalize(vec3(.83,.45,.14))));
   vec3 color=mix(warm,blue,cold)*(.07+light);
   color+=rim*mix(vec3(1.,.42,.18),vec3(.13,.88,1.),cold)*(.45+light);
   gl_FragColor=vec4(color,1.);
   #include <colorspace_fragment>
 }`
  });
  const body = new T.Group();
  const sphere = new T.Mesh(new T.SphereGeometry(radius, 72, 48), mat);
  body.add(sphere);
  const plane = new T.Group();
  plane.rotation.set(-1.25, 0, 0.3, 'ZXY');
  body.add(plane);
  const rings = new T.ShaderMaterial({
    uniforms: { tint: { value: new T.Color(ice ? 0x71ecff : 0xffba7a) } },
    vertexShader: `
    varying vec2 ringPos;
    void main(){
      ringPos=position.xy;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,
    fragmentShader: `
    varying vec2 ringPos;
    uniform vec3 tint;
    void main(){
      float d=(length(ringPos)-1.21)/.81;
      float density=.4+.12*sin(160.*d)+.1*cos(55.*d)+.055*sin(400.*d);

      density*=smoothstep(.018,.026,abs(d-.68));
      density*=smoothstep(.0,.09,d)*(1.-smoothstep(.84,1.,d));
      gl_FragColor=vec4(tint,density);
      #include <colorspace_fragment>
    }`,
    transparent: true,
    side: T.DoubleSide,
    depthWrite: false
  });
  const band = new T.Mesh(new T.RingGeometry(1.21, 2.02, 128), rings);
  band.scale.setScalar(radius);
  plane.add(band);
  body.rotation.z = 0.27;
  return { body, sphere };
}
