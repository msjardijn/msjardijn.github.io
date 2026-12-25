import * as THREE from "three";
import { RoomEnvironment } from "../vendor/addons/environments/RoomEnvironment.js";

const WERKEN = [
  { id: "s1", soort: "schilderij", titel: "Schilderij, 2025", src: "paintings/foto1.jpg" },
  { id: "s2", soort: "schilderij", titel: "Schilderij", src: "paintings/foto2.jpg" },
  { id: "s3", soort: "schilderij", titel: "Schilderij", src: "paintings/foto3.jpg" },
  { id: "s4", soort: "schilderij", titel: "Schilderij", src: "paintings/foto4.jpg" },
  { id: "s5", soort: "schilderij", titel: "Schilderij", src: "paintings/foto5.jpg" },
  { id: "s6", soort: "schilderij", titel: "Schilderij", src: "paintings/foto6.jpg" },
  { id: "s7", soort: "schilderij", titel: "Schilderij", src: "paintings/foto7.jpg" },
  { id: "s8", soort: "schilderij", titel: "Schilderij", src: "paintings/foto8.jpg" },
  { id: "s9", soort: "schilderij", titel: "Schilderij", src: "paintings/foto9.jpg" },
  { id: "s10", soort: "schilderij", titel: "Schilderij", src: "paintings/foto10.jpg" },
  { id: "s11", soort: "schilderij", titel: "Schilderij", src: "paintings/foto11.jpg" },
  { id: "s12", soort: "schilderij", titel: "Schilderij", src: "paintings/foto12.jpg" },

  { id: "c1", soort: "sculptuur", titel: "Blue Knot on the Moon, 1994", src: "sculptures/foto1.jpg" },
  { id: "c2", soort: "sculptuur", titel: "Grid for BlackBox at MoonGallery", src: "sculptures/foto2.jpg" },
  { id: "c3", soort: "sculptuur", titel: "Ruimtelijk Kleursysteem, 1993", src: "sculptures/foto3.jpg" },
  { id: "c4", soort: "sculptuur", titel: "BlackBox on the Moon, 1985", src: "sculptures/foto4.jpg" },
  { id: "c5", soort: "sculptuur", titel: "Voorstel AMARE, Den Haag, 2020", src: "sculptures/foto5.jpg" },
  { id: "c6", soort: "sculptuur", titel: "Sculptuur met wasknijpers en schelp, 2020", src: "sculptures/foto6.jpg" },
  { id: "c7", soort: "sculptuur", titel: "Ballet Leeg Vierkant", src: "sculptures/foto7.jpg" },
  { id: "c8", soort: "sculptuur", titel: "Leeg Vierkant, 1986", src: "sculptures/foto8.jpg" },
  { id: "c9", soort: "sculptuur", titel: "Weightless Sculptures, 1993", src: "sculptures/foto9.jpg" },
  { id: "c10", soort: "sculptuur", titel: "Sculptuur Frévent, 2018", src: "sculptures/foto10.jpg" },
  { id: "c11", soort: "sculptuur", titel: "Blue Knot", src: "sculptures/Knot.jpg" },
  { id: "c12", soort: "sculptuur", titel: "BlackBox", src: "sculptures/black Cube2.jpg" },

  { id: "b1", soort: "boek", titel: "Liefde en Geweld", src: "boeken/liefde-en-geweld/cover.webp" },
  { id: "b2", soort: "boek", titel: "Filosof[olog]ie", src: "boeken/filosofologie/cover.webp" },
  { id: "b3", soort: "boek", titel: "BlackBox", src: "books/foto2.jpg" },
  { id: "b4", soort: "boek", titel: "Stalking Letters", src: "boeken/stalking-letters/cover.webp" },
  { id: "b5", soort: "boek", titel: "LEEG VIERKANT", src: "boeken/leeg-vierkant/cover.webp" },
  { id: "b6", soort: "boek", titel: "De oorlog van mijn vader", src: "boeken/de-oorlog-van-mijn-vader/cover.webp" },
  { id: "b7", soort: "boek", titel: "The Art of Nietzsche", src: "boeken/the-art-of-nietzsche/cover.webp" },
  { id: "b8", soort: "boek", titel: "Gedichten Voor AlTijd", src: "boeken/gedichten-voor-altijd/cover.webp" },
  { id: "b9", soort: "boek", titel: "Kunstwerken", src: "boeken/kunstwerken/cover.webp" },
  { id: "b10", soort: "boek", titel: "Over de grens", src: "boeken/over-de-grens/cover.webp" },
  { id: "b11", soort: "boek", titel: "Tussen Samenvatting en Gestalte", src: "boeken/hegel-tussen-samenvatting-en-gestalte/cover.webp" },
  { id: "b12", soort: "boek", titel: "Zoals ik dacht", src: "boeken/zoals-ik-dacht/cover.webp" },
  { id: "b13", soort: "boek", titel: "Body Visions", src: "boeken/body-visions/cover.webp" },
  { id: "b14", soort: "boek", titel: "Aforismen", src: "boeken/aforismen/cover.webp" },
  { id: "b15", soort: "boek", titel: "Asnières juli 2023", src: "boeken/asnieres-juli-2023/cover.webp" },
  { id: "b16", soort: "boek", titel: "My Models 2016-2021", src: "boeken/my-models-2016-2021/cover.webp" },
  { id: "b17", soort: "boek", titel: "Comme je le pensais", src: "boeken/comme-je-le-pensais/cover.webp" },
  { id: "b18", soort: "boek", titel: "Martin Jardin", src: "boeken/martin-jardin/cover.webp" }
];

const byId = Object.fromEntries(WERKEN.map((w) => [w.id, w]));

const ZIJDEN = [
  { naam: "voor", rotX: 0, rotY: 0, schilderijen: ["s1", "s2"], sculpturen: ["c1", "c8"], boeken: ["b1", "b2", "b3"] },
  { naam: "rechts", rotX: 0, rotY: Math.PI / 2, schilderijen: ["s3", "s4"], sculpturen: ["c2", "c4"], boeken: ["b4", "b5", "b6"] },
  { naam: "achter", rotX: 0, rotY: Math.PI, schilderijen: ["s5", "s6"], sculpturen: ["c5", "c9"], boeken: ["b7", "b8", "b9"] },
  { naam: "links", rotX: 0, rotY: -Math.PI / 2, schilderijen: ["s7", "s8"], sculpturen: ["c6", "c10"], boeken: ["b10", "b11", "b12"] },
  { naam: "boven", rotX: -Math.PI / 2, rotY: 0, schilderijen: ["s9", "s10"], sculpturen: ["c3", "c7"], boeken: ["b13", "b14", "b15"] },
  { naam: "onder", rotX: Math.PI / 2, rotY: 0, schilderijen: ["s11", "s12"], sculpturen: ["c11", "c12"], boeken: ["b16", "b17", "b18"] }
];

const canvas = document.getElementById("kubus-canvas");
const laden = document.getElementById("laden");
const fout = document.getElementById("fout");
const fallback = document.getElementById("fallback");
const stage = document.querySelector(".stage");

// Zelfde tempo als @keyframes rotate op main: 360 graden in 20 seconden, op X en Y.
const DRAAI_PER_SECONDE = (Math.PI * 2) / 20;

function webglBeschikbaar() {
  try {
    const test = document.createElement("canvas");
    return !!(test.getContext("webgl2") || test.getContext("webgl"));
  } catch (err) {
    return false;
  }
}

function toonFallback(bericht) {
  laden.hidden = true;
  canvas.hidden = true;
  fallback.classList.add("zichtbaar");
  if (bericht) {
    fout.hidden = false;
    fout.textContent = bericht;
  }
}

if (!webglBeschikbaar()) {
  toonFallback("WebGL is niet beschikbaar.");
} else {
  startKubus().catch((err) => {
    console.error(err);
    toonFallback("De glazen kubus kon niet worden geladen.");
  });
}

async function startKubus() {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance"
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 80);
  camera.position.set(5.4, 3.6, 6.2);
  camera.lookAt(0, 0, 0);

  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  scene.add(new THREE.HemisphereLight(0xf4f7fb, 0xc9b89a, 0.85));
  const zon = new THREE.DirectionalLight(0xfff4e4, 1.2);
  zon.position.set(4.5, 8, 5);
  scene.add(zon);
  const binnenlicht = new THREE.PointLight(0xffd7a1, 16, 12, 2);
  binnenlicht.position.set(0, 0.2, 0);
  scene.add(binnenlicht);

  const loader = new THREE.TextureLoader();
  const texturen = new Map();

  function laadTextuur(src) {
    if (texturen.has(src)) return texturen.get(src);
    const belofte = new Promise((resolve) => {
      loader.load(
        src,
        (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
          resolve(tex);
        },
        undefined,
        () => resolve(null)
      );
    });
    texturen.set(src, belofte);
    return belofte;
  }

  const kubus = new THREE.Group();
  scene.add(kubus);

  const MAAT = 4.15;
  const HALF = MAAT / 2;

  async function maakSchilderij(werk, breedte, hoogte) {
    const tex = await laadTextuur(werk.src);
    const groep = new THREE.Group();
    const lijst = new THREE.Mesh(
      new THREE.BoxGeometry(breedte + 0.06, hoogte + 0.06, 0.035),
      new THREE.MeshStandardMaterial({ color: 0x2b241c, roughness: 0.45, metalness: 0.08 })
    );
    const doekMat = new THREE.MeshStandardMaterial({
      map: tex,
      color: tex ? 0xffffff : 0x6d6256,
      roughness: 0.62,
      metalness: 0.02
    });
    const doek = new THREE.Mesh(new THREE.PlaneGeometry(breedte, hoogte), doekMat);
    doek.position.z = 0.02;
    const achter = new THREE.Mesh(new THREE.PlaneGeometry(breedte, hoogte), doekMat);
    achter.position.z = -0.02;
    achter.rotation.y = Math.PI;
    groep.add(lijst, doek, achter);
    return groep;
  }

  async function maakSculptuur(werk, breedte, hoogte) {
    const tex = await laadTextuur(werk.src);
    const groep = new THREE.Group();
    const lijst = new THREE.Mesh(
      new THREE.BoxGeometry(breedte + 0.04, hoogte + 0.04, 0.03),
      new THREE.MeshStandardMaterial({ color: 0x8d939b, roughness: 0.3, metalness: 0.35 })
    );
    const fotoMat = new THREE.MeshStandardMaterial({
      map: tex,
      color: tex ? 0xffffff : 0x8d939b,
      roughness: 0.5,
      metalness: 0.04
    });
    const foto = new THREE.Mesh(new THREE.PlaneGeometry(breedte, hoogte), fotoMat);
    foto.position.z = 0.018;
    const achter = new THREE.Mesh(new THREE.PlaneGeometry(breedte, hoogte), fotoMat);
    achter.position.z = -0.018;
    achter.rotation.y = Math.PI;
    groep.add(lijst, foto, achter);
    return groep;
  }

  async function maakBoek(werk) {
    const tex = await laadTextuur(werk.src);
    const groep = new THREE.Group();
    const papier = new THREE.MeshStandardMaterial({ color: 0xf4efe4, roughness: 0.7 });
    const kaft = new THREE.MeshStandardMaterial({
      map: tex,
      color: tex ? 0xffffff : 0xc4b49a,
      roughness: 0.48,
      metalness: 0.04
    });
    const rug = new THREE.MeshStandardMaterial({ color: 0x3d342c, roughness: 0.55 });
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.5, 0.08), [
      papier, rug, papier, papier, kaft, kaft
    ]);
    groep.add(mesh);
    return groep;
  }

  const glasMat = new THREE.MeshPhysicalMaterial({
    color: 0xf4f8fb,
    metalness: 0.02,
    roughness: 0.05,
    transmission: 0.78,
    thickness: 0.16,
    ior: 1.45,
    transparent: true,
    opacity: 0.2,
    envMapIntensity: 1.4,
    clearcoat: 1,
    clearcoatRoughness: 0.05,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const glas = new THREE.Mesh(new THREE.BoxGeometry(MAAT, MAAT, MAAT), glasMat);
  glas.renderOrder = 3;
  kubus.add(glas);

  const randen = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(MAAT + 0.02, MAAT + 0.02, MAAT + 0.02)),
    new THREE.LineBasicMaterial({ color: 0xf7fbff, transparent: true, opacity: 0.7 })
  );
  kubus.add(randen);

  let hover = false;
  let draaiX = 0;
  let draaiY = 0;
  let vorigeTijd = performance.now();

  stage.addEventListener("mouseenter", () => {
    hover = true;
  });
  stage.addEventListener("mouseleave", () => {
    hover = false;
  });

  function herschaal() {
    const breedte = canvas.clientWidth;
    const hoogte = canvas.clientHeight;
    if (!breedte || !hoogte) return;
    camera.aspect = breedte / hoogte;
    camera.updateProjectionMatrix();
    renderer.setSize(breedte, hoogte, false);
  }

  window.addEventListener("resize", herschaal);
  herschaal();
  laden.hidden = true;

  window.__kubusStaat = () => ({
    x: kubus.rotation.x,
    y: kubus.rotation.y,
    hover,
    geladen: true
  });

  function teken(nu) {
    const dt = Math.min(1, Math.max(0, (nu - vorigeTijd) / 1000));
    vorigeTijd = nu;
    if (!hover) {
      draaiX += DRAAI_PER_SECONDE * dt;
      draaiY += DRAAI_PER_SECONDE * dt;
    }
    kubus.rotation.x = draaiX;
    kubus.rotation.y = draaiY;
    binnenlicht.intensity = 14 + Math.sin(nu / 900) * 1.4;
    renderer.render(scene, camera);
    requestAnimationFrame(teken);
  }
  requestAnimationFrame(teken);

  for (const zijde of ZIJDEN) {
    const wand = new THREE.Group();
    wand.rotation.x = zijde.rotX;
    wand.rotation.y = zijde.rotY;
    kubus.add(wand);

    const schilderijen = await Promise.all(zijde.schilderijen.map((id) => maakSchilderij(byId[id], 0.92, 0.92)));
    schilderijen[0].position.set(-0.78, 0.78, HALF - 0.16);
    schilderijen[1].position.set(0.78, 0.82, HALF - 0.16);
    wand.add(schilderijen[0], schilderijen[1]);

    const sculpturen = await Promise.all(zijde.sculpturen.map((id) => maakSculptuur(byId[id], 0.74, 0.6)));
    sculpturen[0].position.set(-0.82, -0.08, HALF - 0.18);
    sculpturen[1].position.set(0.82, -0.06, HALF - 0.18);
    wand.add(sculpturen[0], sculpturen[1]);

    const boeken = await Promise.all(zijde.boeken.map((id) => maakBoek(byId[id])));
    boeken.forEach((boek, i) => {
      boek.position.set(-0.46 + i * 0.46, -1.05, HALF - 0.28);
      wand.add(boek);
    });
  }

  const binnenSchilderij = await maakSchilderij(byId.s1, 0.7, 0.7);
  binnenSchilderij.position.set(-0.2, 0.15, 0.05);
  binnenSchilderij.rotation.y = 0.4;
  kubus.add(binnenSchilderij);

  const binnenSculptuur = await maakSculptuur(byId.c9, 0.58, 0.48);
  binnenSculptuur.position.set(0.35, -0.2, -0.1);
  binnenSculptuur.rotation.y = -0.5;
  kubus.add(binnenSculptuur);

  const binnenBoek = await maakBoek(byId.b1);
  binnenBoek.position.set(0.05, -0.15, 0.35);
  kubus.add(binnenBoek);

  const knopen = [
    new THREE.Vector3(-0.4, 0.4, 0.1),
    new THREE.Vector3(0.45, 0.35, -0.15),
    new THREE.Vector3(-0.1, -0.25, -0.35),
    new THREE.Vector3(0.15, 0.1, 0.4),
    new THREE.Vector3(0, 0, 0)
  ];
  const lijnPunten = [];
  for (let i = 0; i < knopen.length; i += 1) {
    for (let j = i + 1; j < knopen.length; j += 1) {
      lijnPunten.push(knopen[i].x, knopen[i].y, knopen[i].z, knopen[j].x, knopen[j].y, knopen[j].z);
    }
  }
  const lijnGeo = new THREE.BufferGeometry();
  lijnGeo.setAttribute("position", new THREE.Float32BufferAttribute(lijnPunten, 3));
  kubus.add(new THREE.LineSegments(
    lijnGeo,
    new THREE.LineBasicMaterial({ color: 0xb7e2ff, transparent: true, opacity: 0.55 })
  ));
}
