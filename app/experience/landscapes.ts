import * as T from "three";
type Paint = (
  parent: T.Object3D,
  color: string,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  geo?: T.BufferGeometry,
) => T.Mesh;
export function landscapes(
  scene: T.Scene,
  paint: Paint,
  rand: () => number,
  box: T.BufferGeometry,
) {
  function group(parent: T.Object3D, x = 0, y = 0, z = 0) {
    const g = new T.Group();
    g.position.set(x, y, z);
    parent.add(g);
    return g;
  }
  const flock = group(scene),
    system = group(scene),
    field = group(scene),
    night = group(scene);
  const gold = "#ffbe55",
    cream = "#fff3cc",
    ink = "#292139",
    red = "#cf5320";
  const cone = new T.ConeGeometry(1, 1, 8);
  function star(parent: T.Group, x: number, y: number, z: number, r: number) {
    const g = group(parent, x, y, z);
    for (let i = 0; i < 2; i++)
      paint(g, cream, 0, 0, 0, r * 0.19, r, 0.012).rotation.z =
        (i * Math.PI) / 2;
    return g;
  }
  const birds = Array.from({ length: 9 }, (_, i) => {
    const side = i % 2 ? -1 : 1,
      n = Math.ceil(i / 2);
    const g = group(flock, side * n * 0.21, 0.33 - n * 0.15, -n * 0.12);
    g.scale.setScalar(1 - n * 0.09);
    paint(g, cream, 0, 0, 0, 0.05, 0.05, 0.18);
    paint(g, cream, 0, 0.055, 0.15, 0.034, 0.035, 0.14).rotation.x = -0.42;
    paint(g, gold, 0, 0.109, 0.31, 0.023, 0.017, 0.06);
    return [-1, 1].map((sign) => {
      const wing = group(g);
      paint(
        wing,
        cream,
        sign * 0.145,
        0,
        -0.04,
        0.17,
        0.019,
        0.074,
      ).rotation.y = sign * 0.28;
      return wing;
    });
  });
  const planets = Array.from({ length: 6 }, (_, i) => {
    const g = group(system);
    paint(
      g,
      ["#985365", "#af723f", "#506685", "#568588", "#714973", "#87603e"][i],
      0,
      0,
      0,
      0.49,
      0.49,
      0.49,
      new T.IcosahedronGeometry(1, 3),
    );
    const prop = group(g, 0, 0.48);
    if (i === 0) {
      paint(prop, gold, 0, 0.08, 0, 0.23, 0.09, 0.23);
      for (let j = 0; j < 8; j++)
        paint(
          prop,
          gold,
          0.18 * Math.sin((j * Math.PI) / 4),
          0.19,
          0.18 * Math.cos((j * Math.PI) / 4),
          0.08,
          0.23,
          0.08,
          cone,
        );
    } else if (i === 1) {
      paint(prop, ink, 0, 0.04, 0, 0.32, 0.04, 0.29);
      paint(prop, ink, 0, 0.17, 0, 0.17, 0.29, 0.17, box);
      paint(prop, red, 0, 0.08, 0, 0.18, 0.06, 0.18, box);
    } else if (i === 2) {
      for (let j = 0; j < 3; j++)
        paint(
          prop,
          "#9db7cf",
          0,
          0.21,
          0,
          1,
          1,
          1,
          new T.TorusGeometry(0.19 + j * 0.045, 0.012, 8, 40),
        ).rotation.y = j * 0.68;
    } else if (i === 3) {
      for (let j = 0; j < 7; j++)
        star(
          prop,
          Math.sin(j * 5) * 0.31,
          0.11 + j * 0.072,
          Math.cos(j * 5) * 0.12,
          0.065,
        );
    } else if (i === 4) {
      paint(prop, ink, 0, 0.24, 0, 0.025, 0.29, 0.025);
      paint(prop, cream, 0, 0.58, 0, 0.1, 0.15, 0.1);
      paint(prop, ink, 0, 0.76, 0, 0.17, 0.14, 0.17, cone);
      prop.add(new T.PointLight(0xffad32, 0.6, 1.6));
      prop.children[3].position.y = 0.55;
    } else {
      for (let j = 0; j < 4; j++)
        paint(
          prop,
          [red, cream, ink, gold][j],
          0,
          0.055 + j * 0.1,
          0,
          0.46,
          0.098,
          0.36,
          box,
        ).rotation.y = j * 0.44;
    }
    return g;
  });
  const wheat = new T.InstancedMesh(
    new T.ConeGeometry(0.012, 0.34, 4),
    new T.MeshStandardMaterial({ color: gold }),
    950,
  );
  const stem = new T.Object3D();
  for (let i = 0; i < 950; i++) {
    const x = rand() * 2.2 - 1.1,
      z = rand() * 0.94 - 0.52;
    stem.position.set(x, -0.33 - 0.27 * x * x, z);
    stem.scale.y = 0.55 + rand() * 0.94;
    stem.rotation.z = -0.4 + rand() * 0.5;
    stem.updateMatrix();
    wheat.setMatrixAt(i, stem.matrix);
  }
  field.add(wheat);
  paint(field, "#ae652b", 0, -0.68, 0, 1.08, 0.35, 0.52);
  const fox = group(field, 0, -0.17, 0.21);
  paint(fox, red, 0, 0.15, 0, 0.13, 0.22, 0.125);
  paint(fox, cream, -0.04, 0.16, 0.08, 0.076, 0.144, 0.06);
  const head = group(fox, -0.056, 0.36, 0);
  paint(head, red, 0, 0, 0, 0.165, 0.135, 0.14);
  for (const sign of [-1, 1]) {
    paint(
      head,
      red,
      0.1 * sign,
      0.133,
      0,
      0.074,
      0.21,
      0.065,
      cone,
    ).rotation.z = -0.24 * sign;
    paint(head, ink, sign * 0.069, 0.023, 0.126, 0.014, 0.018, 0.012);
  }
  paint(head, cream, 0, -0.041, 0.12, 0.083, 0.05, 0.08);
  paint(head, ink, 0, -0.03, 0.19, 0.023, 0.016, 0.016);
  head.rotation.y = -0.6;
  const tail = group(fox, 0.07, 0.04);
  paint(tail, red, 0.16, 0, 0, 0.23, 0.086, 0.1);
  paint(tail, cream, 0.35, 0, 0, 0.093, 0.067, 0.071);
  for(let i=0;i<4;i++){
    const ridge=new T.Shape()
    ridge.moveTo(-5,-4)
    for(let j=0;j<=160;j++){
      const x=j/16-5
      ridge.lineTo(x,-.15-i*.19+.14*Math.cos(x*2+i*2)+.04*Math.sin(x*4+i))
    }
    ridge.lineTo(5,-4)
    ridge.closePath()
    const dune=new T.Mesh(new T.ShapeGeometry(ridge),new T.MeshBasicMaterial({color:[0xf7b76e,0xca7556,0x854459,0x392742][i]}))
    dune.position.z=.03*i
    night.add(dune)
  }
  const points = [
    [-0.71, 0.53],
    [-0.4, 0.31],
    [-0.11, 0.62],
    [0.13, 0.21],
    [0.42, 0.34],
    [0.68, 0.76],
    [0.84, 0.51],
  ].map(([x, y]) => new T.Vector3(x, y, 0));
  const line = new T.Line(
    new T.BufferGeometry().setFromPoints(points),
    new T.LineBasicMaterial({
      color: 0xffda88,
      transparent: true,
      opacity: 0.7,
    }),
  );
  night.add(line);
  const lights = points.map((v) => star(night, v.x, v.y, 0, 0.08));
  let turn = 0;
  return (
    p: number,
    time: number,
    moves: number[],
    instant: boolean,
    x: number,
    y: number,
    size: number,
  ) => {
    const [, , flight, adult, day, joined] = moves;
    [flock, system, field, night].forEach((g, i) => {
      const diff = i + 2 - p;
      g.visible = Math.abs(diff) < 0.96;
      g.position.set(x + diff * size * 0.52, y + diff * size * 0.85, 0);
      g.scale.setScalar(
        size * (1 - T.MathUtils.smoothstep(Math.abs(diff), 0.12, 0.96)),
      );
    });
    birds.forEach((pair, i) =>
      pair.forEach(
        (wing, j) =>
          (wing.rotation.z =
            (j ? 1 : -1) * (0.23 + 0.65 * Math.sin(time * 9 + i))),
      ),
    );
    flock.rotation.y = -0.44 + Math.sin(time) * 0.14;
    flock.position.y += size * (flight ? 0.28 : 0.05);
    turn = instant ? adult : turn + (adult - turn) * 0.1;
    planets.forEach((g, i) => {
      const a = ((i - turn) * Math.PI) / 3;
      g.position.set(
        0.97 * Math.sin(a),
        0.24 - 0.53 * Math.cos(a),
        0.55 * Math.cos(a),
      );
      g.scale.setScalar(0.57 + 0.34 * Math.cos(a));
      g.rotation.y = time * 0.4 + i;
      if (i === 4) g.children[1].children[3].visible = Math.sin(time * 4) >= 0;
    });
    fox.position.x = 0.49 - day * 0.22;
    fox.scale.setScalar(0.68 + day * 0.17);
    tail.rotation.z = 0.28 + 0.19 * Math.sin(time * 3);
    wheat.rotation.z = 0.024 * Math.sin(time * 2);
    line.visible = !!joined;
    lights.forEach((g, i) =>
      g.scale.setScalar((joined ? 1.35 : 0.72) + 0.22 * Math.sin(i + time * 3)),
    );
  };
}
