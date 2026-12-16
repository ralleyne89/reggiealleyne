import reliefUrl from "./portrait-relief.bin?url";
import { useEffect, useRef } from "react";
import * as T from "three";

export default function HeroBust({ portrait }: { portrait: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (
      motion.matches ||
      !canvas.getContext("webgl2", { alpha: true, antialias: true })
    )
      return;
    const renderer = new T.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
    });
    // Blender relief grid, row-major bytes encoding (z + 0.25) * 540.
    const geo = new T.PlaneGeometry((2 * 1122) / 1402, 2, 128, 160);
    const scene = new T.Scene();
    const cam = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
    cam.position.z = 3;
    const light = new T.Vector2();
    const mat = new T.ShaderMaterial({
      transparent: true,
      side: T.DoubleSide,
      uniforms: { photo: { value: null }, key: { value: light } },
      vertexShader: `varying vec2 st; varying vec3 N;
   void main(){st=uv; N=normalMatrix*normal; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `uniform sampler2D photo; uniform vec2 key; varying vec2 st; varying vec3 N;
   void main(){
    vec4 c=texture2D(photo,st);
    vec3 n=normalize(N);
    vec3 l=normalize(vec3(key.x-.45,key.y+.45,1.));
    float rim=pow(1.-max(0.,n.z),2.)*smoothstep(.0,.8,dot(n,normalize(vec3(.9+key.x*.4,.35,.1))));
    vec3 rgb=c.rgb*(.90+.14*dot(n,l))+vec3(.09,.16,.32)*rim;
    gl_FragColor=vec4(rgb,c.a);
    #include <colorspace_fragment>
   }`,
    });
    const mesh = new T.Mesh(geo, mat);
    scene.add(mesh);
    let ready = false,
      visible = false,
      dead = false,
      frame = 0;
    const target = new T.Vector2();
    function draw() {
      frame = 0;
      if (motion.matches) {
        hide();
        return;
      }
      if (!ready || !visible || dead || document.hidden) return;
      light.lerp(target, 0.115);
      mesh.rotation.set(-light.y * 0.048, light.x * 0.093, 0);
      renderer.render(scene, cam);
      canvas.style.visibility = "visible";
      canvas.dataset.ready = "true";
      if (light.distanceTo(target) > 0.001) request();
    }
    function request() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    function reset() {
      target.set(0, 0);
      request();
    }
    function move(e: PointerEvent) {
      if (!visible || e.pointerType === "touch") return;
      target.set(
        (2 * e.clientX) / innerWidth - 1,
        1 - (2 * e.clientY) / innerHeight,
      );
      request();
    }
    function hide() {
      delete canvas.dataset.ready;
      canvas.style.visibility = "hidden";
    }
    function preference() {
      if (motion.matches) hide();
      else reset();
    }
    const resize = new ResizeObserver(() => {
      const w = canvas.clientWidth,
        h = canvas.clientHeight;
      if (!w || !h) return;
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
      renderer.setSize(w, h, false);
      cam.top = Math.max(1, ((1122 / 1402) * h) / w);
      cam.bottom = -cam.top;
      cam.right = (cam.top * w) / h;
      cam.left = -cam.right;
      cam.updateProjectionMatrix();
      request();
    });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      request();
    });
    observer.observe(canvas);
    resize.observe(canvas);
    const abort = new AbortController();
    const texture = new T.TextureLoader().load(portrait, () => {
      if (dead) return;
      texture.colorSpace = T.SRGBColorSpace;
      mat.uniforms.photo.value = texture;
      fetch(reliefUrl, { signal: abort.signal })
        .then((r) => {
          if (!r.ok) throw new Error("Missing relief");
          return r.arrayBuffer();
        })
        .then((buf) => {
          const z = new Uint8Array(buf),
            p = geo.attributes.position;
          if (dead || z.length !== p.count) return;
          z.forEach((v, i) => p.setZ(i, v / 540 - 0.25));
          geo.computeVertexNormals();
          ready = true;
          request();
        })
        .catch(hide);
    });
    window.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", reset);
    document.addEventListener("visibilitychange", request);
    motion.addEventListener("change", preference);
    canvas.addEventListener("webglcontextlost", hide);
    canvas.addEventListener("webglcontextrestored", request);
    return () => {
      dead = true;
      abort.abort();
      hide();
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", reset);
      document.removeEventListener("visibilitychange", request);
      motion.removeEventListener("change", preference);
      canvas.removeEventListener("webglcontextlost", hide);
      canvas.removeEventListener("webglcontextrestored", request);
      texture.dispose();
      geo.dispose();
      mat.dispose();
      renderer.dispose();
    };
  }, [portrait]);
  return <canvas ref={ref} className="hero-bust" aria-hidden="true" />;
}
