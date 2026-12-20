import { landscapes } from "./landscapes";
import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

export function buildWorld(canvas: HTMLCanvasElement, fail: () => void) {
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
  });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(36, 1, 0.1, 50);
  const world = new T.Group();
  scene.add(world, new T.HemisphereLight(0xffecd0, 0x9295ff, 1.65));
  const sun = new T.DirectionalLight(0xffc283, 3.2);
  sun.position.set(4, 3, 1);
  scene.add(sun);
  let seed = 612;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const ball = new T.SphereGeometry(1, 14, 10);
  const paints = new Map<string, T.MeshStandardMaterial>();
  function piece(
    parent: T.Object3D,
    color: string,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    geo: T.BufferGeometry = ball,
  ) {
    if (!paints.has(color))
      paints.set(color, new T.MeshStandardMaterial({ color, roughness: 0.95 }));
    const m = new T.Mesh(geo, paints.get(color));
    m.position.set(x, y, z);
    m.scale.set(w, h, d);
    parent.add(m);
    return m;
  }
  const rock = new T.IcosahedronGeometry(1, 22),
    pos = rock.attributes.position,
    colors = [];
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i),
      y = pos.getY(i),
      z = pos.getZ(i);
    const r =
      1 +
      0.024 * Math.sin(9 * x + 4 * y) * Math.cos(8 * z) +
      0.015 * Math.sin(14 * y - 3 * z);
    pos.setXYZ(i, x * r, y * r, z * r);
    const c = new T.Color("#38355c")
      .lerp(new T.Color("#ae7264"), Math.max(0, y * 0.85 + 0.24))
      .lerp(new T.Color("#efbd70"), Math.max(0, y * 3 - 1.75))
      .multiplyScalar(0.84 + rand() * 0.24);
    colors.push(c.r, c.g, c.b);
  }
  rock.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  rock.computeVertexNormals();
  world.add(
    new T.Mesh(rock, new T.MeshStandardMaterial({ vertexColors: true })),
  );
  function surface(x: number, z: number) {
    const g = new T.Group();
    g.position.set(x, Math.sqrt(1 - x * x - z * z), z);
    g.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), g.position);
    world.add(g);
    return g;
  }
  const cone = new T.CylinderGeometry(0.46, 1, 1, 11, 1, true);
  const embers = new T.MeshStandardMaterial({ emissive: 0xffb144 });
  for (const [x, z, h] of [
    [-0.55, -0.18, 0.31],
    [0.6, -0.25, 0.23],
    [0.81, 0.18, 0.12],
  ]) {
    const g = surface(x, z);
    piece(g, "#995548", 0, h * 0.36, 0, h * 0.72, h, h * 0.72, cone);
    piece(g, "#e4a060", 0, h * 0.85, 0, h * 0.34, 0.026, h * 0.34);
    const pit = piece(g, "#462f46", 0, h * 0.91, 0, h * 0.26, 0.016, h * 0.26);
    if (h > 0.15) pit.material = embers;
  }
  const blade = new T.ConeGeometry(1, 1, 4);
  const groundStart = world.children.length;
  for (let i = 0; i < 210; i++) {
    const a = rand() * Math.PI * 2,
      rad = 0.22 + rand() * 0.76;
    const g = surface(Math.cos(a) * rad, Math.sin(a) * rad),
      s = 0.012 + rand() * 0.042;
    if (i % 3)
      piece(g, i % 2 ? "#d89a63" : "#ab6956", 0, 0, 0, s, s * 0.72, s * 0.92);
    else
      for (let j = -1; j <= 1; j++)
        piece(
          g,
          i % 2 ? "#ffd37c" : "#ab7844",
          j * 0.012,
          0.025,
          0,
          0.009,
          s * 2,
          0.009,
          blade,
        ).rotation.z = -j * 0.38;
  }
  // Batch the stationary stones and grass by paint.
  const batches = new Map<T.Material, T.BufferGeometry[]>();
  for (const group of world.children.slice(groundStart)) {
    group.updateMatrixWorld();
    group.traverse((m) => {
      if (!(m instanceof T.Mesh)) return;
      const parts = batches.get(m.material) ?? [];
      parts.push(m.geometry.clone().applyMatrix4(m.matrixWorld));
      batches.set(m.material, parts);
    });
    world.remove(group);
  }
  batches.forEach((parts, paint) => {
    world.add(new T.Mesh(mergeGeometries(parts), paint));
    parts.forEach((part) => part.dispose());
  });
  blade.dispose();
  const rose = surface(0.08, 0.27);
  piece(rose, "#355745", 0, 0.19, 0, 0.009, 0.2, 0.009);
  for (const sign of [-1, 1])
    piece(
      rose,
      "#528454",
      sign * 0.04,
      0.21 + sign * 0.04,
      0,
      0.065,
      0.022,
      0.025,
    ).rotation.z = sign * 0.58;
  const flower = new T.Group();
  rose.add(flower);
  flower.position.y = 0.405;
  for (let i = 0; i < 17; i++) {
    const a = i * 2.4,
      r = 0.018 + i * 0.004;
    const p = piece(
      flower,
      ["#941833", "#d41f39", "#fc3941", "#ff6857"][Math.floor(i / 5)],
      r * Math.sin(a),
      -0.003 * i,
      r * Math.cos(a),
      0.066,
      0.077,
      0.025,
    );
    p.rotation.order = "YXZ";
    p.rotation.y = a;
    p.rotation.x = 0.15 + i * 0.04;
  }
  const box = new T.BoxGeometry();
  const chair = surface(-0.29, 0.36);
  chair.rotation.y = -0.68;
  for (const x of [-0.055, 0.055])
    for (const z of [-0.05, 0.05])
      piece(
        chair,
        "#603d35",
        x,
        z < 0 ? 0.14 : 0.055,
        z,
        0.012,
        z < 0 ? 0.31 : 0.15,
        0.012,
        box,
      );
  for (const y of [0.21, 0.266])
    piece(chair, "#ad6040", 0, y, -0.05, 0.13, 0.04, 0.014, box);
  piece(chair, "#c87a45", 0, 0.13, 0, 0.15, 0.025, 0.14, box);
  const dome = new T.Mesh(
    new T.CapsuleGeometry(0.21, 0.39, 10, 32),
    new T.MeshPhongMaterial({
      color: 0xaddfff,
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
    }),
  );
  dome.position.y = 0.21;
  rose.add(dome);
  const update = landscapes(scene, piece, rand, box);
  const stars = [];
  for (let i = 0; i < 1800; i++)
    stars.push((rand() - 0.5) * 24, (rand() - 0.5) * 14, -rand() * 7 - 4);
  const dust = new T.Points(
    new T.BufferGeometry().setAttribute(
      "position",
      new T.Float32BufferAttribute(stars, 3),
    ),
    new T.PointsMaterial({
      size: 0.02,
      color: 0xffe1ae,
      transparent: true,
      opacity: 0.78,
    }),
  );
  scene.add(dust);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let angle = 0,
    drag: number | null = null,
    frame = 0,
    progress = 0;
  function resize() {
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
    renderer.setSize(innerWidth, innerHeight, false);
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
  }
  function down(e: PointerEvent) {
    canvas.setPointerCapture(e.pointerId);
    drag = e.clientX;
  }
  function move(e: PointerEvent) {
    if (drag !== null) {
      angle += (e.clientX - drag) * 0.009;
      drag = e.clientX;
    }
  }
  function release() {
    drag = null;
  }
  let data = "",
    moves: number[] = [],
    previous = 0;

  function draw(t: number) {
    const mobile = innerWidth <= 760 && innerHeight > 500;
    const target = Math.min(5, Math.max(0, scrollY / innerHeight));
    if (data !== canvas.dataset.moves) {
      data = canvas.dataset.moves || "";
      moves = data.split(",").map(Number);
    }
    const instant = reduced.matches || Math.abs(target - progress) > 1.6;
    progress = instant
      ? Math.round(target)
      : progress + (target - progress) * 0.12;
    if (!instant && t - previous < 24) {
      frame = requestAnimationFrame(draw);
      return;
    }
    previous = t;
    const p = progress,
      zoom = Math.sin((Math.PI * Math.min(2, p)) / 2) ** 2;
    const time = reduced.matches ? 0 : t * 0.0004;
    const phase = moves[0] + 1;
    const light = Math.cos((phase * 2 * Math.PI) / 11);
    sun.intensity = 2.5 + light;
    sun.position.y = 2 + light * 1.6;
    world.rotation.y = angle + 0.22 - p * 0.32 + Math.sin(time) * 0.045;
    world.rotation.x = 0.23 - 0.14 * zoom;
    flower.scale.setScalar(1 + zoom * 0.22 + 0.022 * Math.sin(3 * time));
    dust.rotation.z = 0.015 * Math.sin(time * 0.3);
    camera.position.z =
      (mobile
        ? Math.max(5.6, 4.18 / camera.aspect)
        : Math.max(5.25, 6.9 / camera.aspect)) *
      (1 - zoom * 0.42);
    const span = camera.position.z * Math.tan(Math.PI / 10);
    world.position.set(
      mobile ? 0 : span * camera.aspect * 0.4,
      (mobile ? 0.22 : -0.15) * span - zoom * 0.91 + Math.sin(time) * 0.014,
      0,
    );
    const away = T.MathUtils.smoothstep(p, 1, 2);
    world.visible = p < 2.96;
    world.scale.setScalar(
      (1 - away * (moves[2] ? 0.93 : 0.74)) *
        (1 - T.MathUtils.smoothstep(p, 2, 2.96)),
    );
    world.position.y -= span * 0.28 * away;
    world.position.x -= span * 0.1 * away;
    dome.visible = moves[1] === 2 && p > 0.45 && p < 1.65;
    flower.children.forEach(
      (petal, i) => (petal.rotation.x = 0.15 + i * (moves[1] ? 0.077 : 0.04)),
    );
    update(
      p,
      time,
      moves,
      reduced.matches,
      mobile ? 0 : span * camera.aspect * 0.4,
      span * (mobile ? 0.29 : 0),
      span *
        Math.min(mobile ? 0.51 : 0.72, camera.aspect * (mobile ? 0.8 : 0.31)),
    );
    renderer.render(scene, camera);
    frame = requestAnimationFrame(draw);
  }
  resize();
  draw(0);
  window.addEventListener("resize", resize);
  canvas.addEventListener("pointerdown", down);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("lostpointercapture", release);
  canvas.addEventListener("webglcontextlost", fail);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("resize", resize);
    canvas.removeEventListener("pointerdown", down);
    canvas.removeEventListener("pointermove", move);
    canvas.removeEventListener("lostpointercapture", release);
    canvas.removeEventListener("webglcontextlost", fail);
    const resources = new Set<T.BufferGeometry | T.Material>(paints.values());
    scene.traverse((m) => {
      if (m instanceof T.Mesh || m instanceof T.Points || m instanceof T.Line) {
        if (m instanceof T.InstancedMesh) m.dispose();
        resources.add(m.geometry);
        resources.add(m.material);
      }
    });
    resources.forEach((r) => r.dispose());
    renderer.dispose();
  };
}
