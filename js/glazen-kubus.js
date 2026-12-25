import * as THREE from "three";
import { OrbitControls } from "../vendor/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "../vendor/addons/environments/RoomEnvironment.js";

const WERKEN = [
  { id: "s1", soort: "schilderij", titel: "Schilderij, 2025", src: "paintings/foto1.jpg", href: "paintings/paintings.html", tekst: "Recent schilderij van Martin Sjardijn." },
  { id: "s2", soort: "schilderij", titel: "Schilderij", src: "paintings/foto2.jpg", href: "paintings/paintings.html", tekst: "Schilderij uit het overzicht op de website." },
  { id: "s3", soort: "schilderij", titel: "Schilderij", src: "paintings/foto3.jpg", href: "paintings/paintings.html", tekst: "Schilderij uit het overzicht op de website." },
  { id: "s4", soort: "schilderij", titel: "Schilderij", src: "paintings/foto4.jpg", href: "paintings/paintings.html", tekst: "Schilderij uit het overzicht op de website." },
  { id: "s5", soort: "schilderij", titel: "Schilderij", src: "paintings/foto5.jpg", href: "paintings/paintings.html", tekst: "Schilderij uit het overzicht op de website." },
  { id: "s6", soort: "schilderij", titel: "Schilderij", src: "paintings/foto6.jpg", href: "paintings/paintings.html", tekst: "Schilderij uit het overzicht op de website." },
  { id: "s7", soort: "schilderij", titel: "Schilderij", src: "paintings/foto7.jpg", href: "paintings/paintings.html", tekst: "Schilderij uit het overzicht op de website." },
  { id: "s8", soort: "schilderij", titel: "Schilderij", src: "paintings/foto8.jpg", href: "paintings/paintings.html", tekst: "Schilderij uit het overzicht op de website." },
  { id: "s9", soort: "schilderij", titel: "Schilderij", src: "paintings/foto9.jpg", href: "paintings/paintings.html", tekst: "Schilderij uit het overzicht op de website." },
  { id: "s10", soort: "schilderij", titel: "Schilderij", src: "paintings/foto10.jpg", href: "paintings/paintings.html", tekst: "Schilderij uit het overzicht op de website." },
  { id: "s11", soort: "schilderij", titel: "Schilderij", src: "paintings/foto11.jpg", href: "paintings/paintings.html", tekst: "Schilderij uit het overzicht op de website." },
  { id: "s12", soort: "schilderij", titel: "Schilderij", src: "paintings/foto12.jpg", href: "paintings/paintings.html", tekst: "Schilderij uit het overzicht op de website." },

  { id: "c1", soort: "sculptuur", titel: "Blue Knot on the Moon, 1994", src: "sculptures/foto1.jpg", href: "sculptures/sculptures.html", tekst: "Sculptuur van Martin Sjardijn." },
  { id: "c2", soort: "sculptuur", titel: "Grid for BlackBox at MoonGallery", src: "sculptures/foto2.jpg", href: "sculptures/sculptures.html", tekst: "Sculptuur en project van Martin Sjardijn." },
  { id: "c3", soort: "sculptuur", titel: "Ruimtelijk Kleursysteem, 1993", src: "sculptures/foto3.jpg", href: "sculptures/sculptures.html", tekst: "Sculptuur van Martin Sjardijn." },
  { id: "c4", soort: "sculptuur", titel: "BlackBox on the Moon, 1985", src: "sculptures/foto4.jpg", href: "sculptures/sculptures.html", tekst: "BlackBox on the Moon with A Line in Outer Space." },
  { id: "c5", soort: "sculptuur", titel: "Voorstel AMARE, Den Haag, 2020", src: "sculptures/foto5.jpg", href: "sculptures/sculptures.html", tekst: "Voorstel voor een sculptuur bij het AMARE-gebouw." },
  { id: "c6", soort: "sculptuur", titel: "Sculptuur met wasknijpers en schelp, 2020", src: "sculptures/foto6.jpg", href: "sculptures/sculptures.html", tekst: "Sculptuur van Martin Sjardijn." },
  { id: "c7", soort: "sculptuur", titel: "Ballet Leeg Vierkant", src: "sculptures/foto7.jpg", href: "sculptures/sculptures.html", tekst: "Ballet Leeg Vierkant, Koninklijk Conservatorium." },
  { id: "c8", soort: "sculptuur", titel: "Leeg Vierkant, 1986", src: "sculptures/foto8.jpg", href: "sculptures/sculptures.html", tekst: "Leeg Vierkant, Omniversum Den Haag." },
  { id: "c9", soort: "sculptuur", titel: "Weightless Sculptures, 1993", src: "sculptures/foto9.jpg", href: "sculptures/sculptures.html", tekst: "Serie gewichtloze sculpturen." },
  { id: "c10", soort: "sculptuur", titel: "Sculptuur Frévent, 2018", src: "sculptures/foto10.jpg", href: "sculptures/sculptures.html", tekst: "Sculptuur binnen/buiten in Frévent, scherven wit marmer." },

  { id: "b1", soort: "boek", titel: "Liefde en Geweld", src: "boeken/liefde-en-geweld/cover.webp", href: "boeken/liefde-en-geweld/index.html", tekst: "Boek van Martin Jardin, online te lezen als flipbook." },
  { id: "b2", soort: "boek", titel: "Filosof[olog]ie", src: "boeken/filosofologie/cover.webp", href: "boeken/filosofologie/index.html", tekst: "Een onderzoek naar taal, denken en kunst." },
  { id: "b3", soort: "boek", titel: "BlackBox", src: "books/foto2.jpg", href: "boeken/blackbox/index.html", tekst: "BlackBox van Martin Sjardijn, sinds 1985." },
  { id: "b4", soort: "boek", titel: "Stalking Letters", src: "boeken/stalking-letters/cover.webp", href: "boeken/stalking-letters/index.html", tekst: "Brieven aan Olga, online als flipbook." },
  { id: "b5", soort: "boek", titel: "LEEG VIERKANT", src: "boeken/leeg-vierkant/cover.webp", href: "boeken/leeg-vierkant/index.html", tekst: "Verslag van het project in Omniversum, 1986." },
  { id: "b6", soort: "boek", titel: "De oorlog van mijn vader", src: "boeken/de-oorlog-van-mijn-vader/cover.webp", href: "boeken/de-oorlog-van-mijn-vader/index.html", tekst: "Verhalen over krijgsgevangenschap en onderduik." },
  { id: "b7", soort: "boek", titel: "The Art of Nietzsche", src: "boeken/the-art-of-nietzsche/cover.webp", href: "boeken/the-art-of-nietzsche/index.html", tekst: "Teksten over Nietzsche, 2019–2026." },
  { id: "b8", soort: "boek", titel: "Gedichten Voor AlTijd", src: "boeken/gedichten-voor-altijd/cover.webp", href: "boeken/gedichten-voor-altijd/index.html", tekst: "Poëziebundel met beeld en geluid." },
  { id: "b9", soort: "boek", titel: "Kunstwerken", src: "boeken/kunstwerken/cover.webp", href: "boeken/kunstwerken/index.html", tekst: "Overzicht van schilderijen, tekeningen en sculptuur." },
  { id: "b10", soort: "boek", titel: "Over de grens", src: "boeken/over-de-grens/cover.webp", href: "boeken/over-de-grens/index.html", tekst: "Gedichtenbundel met audio en video." },
  { id: "b11", soort: "boek", titel: "Tussen Samenvatting en Gestalte", src: "boeken/hegel-tussen-samenvatting-en-gestalte/cover.webp", href: "boeken/hegel-tussen-samenvatting-en-gestalte/index.html", tekst: "Boek van Martin Sjardijn over Hegel en de digitale digest." },
  { id: "b12", soort: "boek", titel: "Zoals ik dacht", src: "boeken/zoals-ik-dacht/cover.webp", href: "boeken/zoals-ik-dacht/index.html", tekst: "Poëzie van Martin Sjardijn." },
  { id: "b13", soort: "boek", titel: "Body Visions", src: "boeken/body-visions/cover.webp", href: "boeken/body-visions/index.html", tekst: "Kunstboek van Martin Sjardijn en Brigit Law." },
  { id: "b14", soort: "boek", titel: "Aforismen", src: "boeken/aforismen/cover.webp", href: "boeken/aforismen/index.html", tekst: "Aforismen 2023–2024." },
  { id: "b15", soort: "boek", titel: "Asnières juli 2023", src: "boeken/asnieres-juli-2023/cover.webp", href: "boeken/asnieres-juli-2023/index.html", tekst: "Kort boek over een bezoek." },
  { id: "b16", soort: "boek", titel: "My Models 2016-2021", src: "boeken/my-models-2016-2021/cover.webp", href: "boeken/my-models-2016-2021/index.html", tekst: "Overzicht van de modellen voor tekeningen en schilderijen." }
];

const byId = Object.fromEntries(WERKEN.map((w) => [w.id, w]));

const ZIJDEN = [
  { naam: "voor", rotY: 0, schilderijen: ["s1", "s2"], sculpturen: ["c1", "c8"], boeken: ["b1", "b2", "b3"] },
  { naam: "rechts", rotY: Math.PI / 2, schilderijen: ["s3", "s4"], sculpturen: ["c2", "c4"], boeken: ["b4", "b5", "b6"] },
  { naam: "achter", rotY: Math.PI, schilderijen: ["s5", "s6"], sculpturen: ["c5", "c9"], boeken: ["b7", "b8", "b9"] },
  { naam: "links", rotY: -Math.PI / 2, schilderijen: ["s7", "s8"], sculpturen: ["c6", "c10"], boeken: ["b10", "b11", "b12"] }
];

const BINNEN = {
  schilderijen: ["s9", "s10", "s11", "s12"],
  sculpturen: ["c3", "c7"],
  boeken: ["b13", "b14", "b15", "b16"]
};

const canvas = document.getElementById("kubus-canvas");
const laden = document.getElementById("laden");
const fout = document.getElementById("fout");
const fallback = document.getElementById("fallback");
const overlay = document.getElementById("overlay");
const pauzeKnop = document.getElementById("pauze");
const filterKnoppen = [...document.querySelectorAll("[data-filter]")];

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

function soortLabel(soort) {
  if (soort === "boek") return "Boek";
  if (soort === "sculptuur") return "Sculptuur";
  return "Schilderij";
}

function openOverlay(werk) {
  overlay.classList.add("open");
  overlay.querySelector("img").src = werk.src;
  overlay.querySelector("img").alt = werk.titel;
  overlay.querySelector(".soort").textContent = soortLabel(werk.soort);
  overlay.querySelector("h2").textContent = werk.titel;
  overlay.querySelector(".beschrijving").textContent = werk.tekst;
  overlay.querySelector(".naar-pagina").href = werk.href;
  overlay.querySelector(".sluiten").focus();
}

function sluitOverlay() {
  overlay.classList.remove("open");
}

if (!webglBeschikbaar()) {
  toonFallback("WebGL is niet beschikbaar. Hieronder staan dezelfde werken als gewone galerie.");
} else {
  startKubus().catch((err) => {
    console.error(err);
    toonFallback("De glazen kubus kon niet worden geladen. Hieronder staan dezelfde werken als gewone galerie.");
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
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = false;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 80);
  const smal = window.innerWidth < 760;
  camera.position.set(smal ? 7.3 : 5.55, smal ? 3.45 : 2.85, smal ? 8.3 : 6.35);

  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  const hemi = new THREE.HemisphereLight(0xf4f7fb, 0xc9b89a, 0.72);
  scene.add(hemi);
  const zon = new THREE.DirectionalLight(0xfff4e4, 1.15);
  zon.position.set(4.5, 8, 5);
  scene.add(zon);
  const binnenlicht = new THREE.PointLight(0xffd7a1, 18, 12, 2);
  binnenlicht.position.set(0, 0.4, 0);
  scene.add(binnenlicht);
  const vulling = new THREE.PointLight(0xd7ecff, 8, 14, 2);
  vulling.position.set(-2.2, 1.6, 2.4);
  scene.add(vulling);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.enablePan = false;
  controls.minDistance = 5.2;
  controls.maxDistance = 14;
  controls.minPolarAngle = 0.55;
  controls.maxPolarAngle = 1.42;
  controls.autoRotate = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  controls.autoRotateSpeed = 0.55;
  controls.target.set(0, 0.05, 0);

  const loader = new THREE.TextureLoader();
  const texturen = new Map();

  function laadTextuur(src) {
    if (texturen.has(src)) return texturen.get(src);
    const belofte = new Promise((resolve, reject) => {
      loader.load(
        src,
        (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
          resolve(tex);
        },
        undefined,
        reject
      );
    });
    texturen.set(src, belofte);
    return belofte;
  }

  const kubus = new THREE.Group();
  scene.add(kubus);

  const MAAT = 4.15;
  const HALF = MAAT / 2;
  const klikbaar = [];
  const werkMeshes = [];

  const vloer = new THREE.Mesh(
    new THREE.BoxGeometry(MAAT - 0.18, 0.04, MAAT - 0.18),
    new THREE.MeshStandardMaterial({ color: 0xf3efe6, roughness: 0.42, metalness: 0.04 })
  );
  vloer.position.y = -HALF + 0.08;
  kubus.add(vloer);

  const plafond = new THREE.Mesh(
    new THREE.BoxGeometry(MAAT - 0.22, 0.03, MAAT - 0.22),
    new THREE.MeshStandardMaterial({ color: 0xf7f1e4, roughness: 0.5, metalness: 0.02, emissive: 0x3a2a12, emissiveIntensity: 0.12 })
  );
  plafond.position.y = HALF - 0.08;
  kubus.add(plafond);

  function maakLijst() {
    const geo = new THREE.EdgesGeometry(new THREE.BoxGeometry(MAAT + 0.02, MAAT + 0.02, MAAT + 0.02));
    const lijnen = new THREE.LineSegments(
      geo,
      new THREE.LineBasicMaterial({ color: 0xf7fbff, transparent: true, opacity: 0.55 })
    );
    kubus.add(lijnen);
    const binnenrand = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(MAAT - 0.08, MAAT - 0.08, MAAT - 0.08)),
      new THREE.LineBasicMaterial({ color: 0xd7ecff, transparent: true, opacity: 0.28 })
    );
    kubus.add(binnenrand);
  }

  function voegWerkMesh(mesh, werk) {
    mesh.userData.werk = werk;
    mesh.userData.soort = werk.soort;
    klikbaar.push(mesh);
    werkMeshes.push(mesh);
    kubus.add(mesh);
    return mesh;
  }

  async function maakSchilderij(werk, breedte, hoogte) {
    const tex = await laadTextuur(werk.src);
    const groep = new THREE.Group();
    const lijst = new THREE.Mesh(
      new THREE.BoxGeometry(breedte + 0.06, hoogte + 0.06, 0.035),
      new THREE.MeshStandardMaterial({ color: 0x2b241c, roughness: 0.45, metalness: 0.08 })
    );
    const doekMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.62, metalness: 0.02 });
    const doek = new THREE.Mesh(new THREE.PlaneGeometry(breedte, hoogte), doekMat);
    doek.position.z = 0.02;
    const achter = new THREE.Mesh(new THREE.PlaneGeometry(breedte, hoogte), doekMat);
    achter.position.z = -0.02;
    achter.rotation.y = Math.PI;
    groep.add(lijst, doek, achter);
    groep.userData.werk = werk;
    groep.userData.soort = werk.soort;
    doek.userData.werk = werk;
    achter.userData.werk = werk;
    lijst.userData.werk = werk;
    klikbaar.push(doek, achter, lijst);
    werkMeshes.push(groep);
    return groep;
  }

  async function maakSculptuur(werk, breedte, hoogte) {
    const tex = await laadTextuur(werk.src);
    const groep = new THREE.Group();
    const sokkel = new THREE.Mesh(
      new THREE.BoxGeometry(breedte * 0.72, 0.08, 0.22),
      new THREE.MeshStandardMaterial({ color: 0xd9d3c7, roughness: 0.38, metalness: 0.12 })
    );
    sokkel.position.y = -hoogte / 2 - 0.08;
    const lijst = new THREE.Mesh(
      new THREE.BoxGeometry(breedte + 0.04, hoogte + 0.04, 0.03),
      new THREE.MeshStandardMaterial({ color: 0x8d939b, roughness: 0.3, metalness: 0.35 })
    );
    const fotoMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5, metalness: 0.04 });
    const foto = new THREE.Mesh(new THREE.PlaneGeometry(breedte, hoogte), fotoMat);
    foto.position.z = 0.018;
    const achter = new THREE.Mesh(new THREE.PlaneGeometry(breedte, hoogte), fotoMat);
    achter.position.z = -0.018;
    achter.rotation.y = Math.PI;
    groep.add(sokkel, lijst, foto, achter);
    groep.userData.werk = werk;
    groep.userData.soort = werk.soort;
    foto.userData.werk = werk;
    achter.userData.werk = werk;
    lijst.userData.werk = werk;
    klikbaar.push(foto, achter, lijst);
    werkMeshes.push(groep);
    return groep;
  }

  async function maakBoek(werk) {
    const tex = await laadTextuur(werk.src);
    const groep = new THREE.Group();
    const dikte = 0.09;
    const hoogte = 0.58;
    const breedte = 0.38;
    const papier = new THREE.MeshStandardMaterial({ color: 0xf4efe4, roughness: 0.7 });
    const kaft = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.48, metalness: 0.04 });
    const rug = new THREE.MeshStandardMaterial({ color: 0x3d342c, roughness: 0.55 });
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(breedte, hoogte, dikte), [
      papier, rug, papier, papier, kaft, kaft
    ]);
    groep.add(mesh);
    groep.userData.werk = werk;
    groep.userData.soort = werk.soort;
    mesh.userData.werk = werk;
    klikbaar.push(mesh);
    werkMeshes.push(groep);
    return groep;
  }

  function hangDraad(ouder, x, y, z) {
    const draad = new THREE.Mesh(
      new THREE.CylinderGeometry(0.004, 0.004, 0.34, 6),
      new THREE.MeshStandardMaterial({ color: 0xcfc6b6, roughness: 0.4, metalness: 0.3 })
    );
    draad.position.set(x, y, z);
    ouder.add(draad);
  }

  for (const zijde of ZIJDEN) {
    const wand = new THREE.Group();
    wand.rotation.y = zijde.rotY;
    kubus.add(wand);

    const paneel = new THREE.Mesh(
      new THREE.PlaneGeometry(MAAT - 0.28, MAAT - 0.28),
      new THREE.MeshStandardMaterial({
        color: 0xf6f1e8,
        roughness: 0.78,
        metalness: 0.02,
        transparent: true,
        opacity: 0.08,
        side: THREE.DoubleSide
      })
    );
    paneel.position.z = HALF - 0.12;
    wand.add(paneel);

    const schilderijen = await Promise.all(zijde.schilderijen.map((id) => maakSchilderij(byId[id], 1.02, 1.02)));
    schilderijen[0].position.set(-0.78, 0.78, HALF - 0.18);
    schilderijen[1].position.set(0.78, 0.82, HALF - 0.18);
    wand.add(schilderijen[0], schilderijen[1]);
    hangDraad(wand, -0.72, 1.32, HALF - 0.2);
    hangDraad(wand, 0.72, 1.38, HALF - 0.2);

    const sculpturen = await Promise.all(zijde.sculpturen.map((id) => maakSculptuur(byId[id], 0.78, 0.64)));
    sculpturen[0].position.set(-0.82, -0.12, HALF - 0.2);
    sculpturen[1].position.set(0.82, -0.1, HALF - 0.2);
    wand.add(sculpturen[0], sculpturen[1]);

    const boeken = await Promise.all(zijde.boeken.map((id) => maakBoek(byId[id])));
    boeken.forEach((boek, i) => {
      boek.position.set(-0.5 + i * 0.5, -HALF + 0.4, HALF - 0.42);
      wand.add(boek);
    });
  }

  const binnenSchilderijen = await Promise.all(BINNEN.schilderijen.map((id) => maakSchilderij(byId[id], 0.72, 0.72)));
  binnenSchilderijen[0].position.set(-0.42, 0.42, 0.08);
  binnenSchilderijen[0].rotation.y = 0.15;
  binnenSchilderijen[1].position.set(0.48, 0.5, -0.12);
  binnenSchilderijen[1].rotation.y = Math.PI / 2;
  binnenSchilderijen[2].position.set(-0.08, 0.22, -0.42);
  binnenSchilderijen[2].rotation.y = Math.PI;
  binnenSchilderijen[3].position.set(0.12, 0.28, 0.48);
  binnenSchilderijen[3].rotation.y = 0;
  binnenSchilderijen.forEach((stuk) => {
    hangDraad(kubus, stuk.position.x, stuk.position.y + 0.52, stuk.position.z);
    kubus.add(stuk);
  });

  const binnenSculpturen = await Promise.all(BINNEN.sculpturen.map((id) => maakSculptuur(byId[id], 0.58, 0.48)));
  binnenSculpturen[0].position.set(-0.22, -0.62, 0.02);
  binnenSculpturen[0].rotation.y = 0.2;
  binnenSculpturen[1].position.set(0.48, -0.64, 0.28);
  binnenSculpturen[1].rotation.y = -0.45;
  binnenSculpturen.forEach((stuk) => kubus.add(stuk));

  const binnenBoeken = await Promise.all(BINNEN.boeken.map((id) => maakBoek(byId[id])));
  binnenBoeken.forEach((boek, i) => {
    boek.position.set(-0.72 + i * 0.46, -HALF + 0.4, -0.08);
    boek.rotation.y = 0.08;
    kubus.add(boek);
  });

  const knopen = [
    new THREE.Vector3(-0.55, 0.55, 0.15),
    new THREE.Vector3(0.62, 0.62, -0.2),
    new THREE.Vector3(-0.15, 0.18, -0.55),
    new THREE.Vector3(0.2, 0.35, 0.62),
    new THREE.Vector3(-0.15, -0.55, 0.05),
    new THREE.Vector3(0.55, -0.58, 0.35),
    new THREE.Vector3(0, 0.1, 0)
  ];
  const lijnPunten = [];
  for (let i = 0; i < knopen.length; i += 1) {
    for (let j = i + 1; j < knopen.length; j += 1) {
      if ((i + j) % 2 === 0 || j === knopen.length - 1) {
        lijnPunten.push(knopen[i].x, knopen[i].y, knopen[i].z, knopen[j].x, knopen[j].y, knopen[j].z);
      }
    }
  }
  const lijnGeo = new THREE.BufferGeometry();
  lijnGeo.setAttribute("position", new THREE.Float32BufferAttribute(lijnPunten, 3));
  const gloed = new THREE.LineSegments(
    lijnGeo,
    new THREE.LineBasicMaterial({ color: 0xb7e2ff, transparent: true, opacity: 0.78 })
  );
  kubus.add(gloed);
  knopen.forEach((p) => {
    const bol = new THREE.Mesh(
      new THREE.SphereGeometry(0.025, 12, 12),
      new THREE.MeshBasicMaterial({ color: 0xe7f6ff })
    );
    bol.position.copy(p);
    kubus.add(bol);
  });

  const plaatCanvas = document.createElement("canvas");
  plaatCanvas.width = 1024;
  plaatCanvas.height = 256;
  const ctx = plaatCanvas.getContext("2d");
  ctx.fillStyle = "rgba(255,255,255,0.92)";
  ctx.fillRect(0, 0, 1024, 256);
  ctx.fillStyle = "#1c2430";
  ctx.font = "600 78px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("msjardijn.github.io", 512, 118);
  ctx.font = "400 42px Georgia, serif";
  ctx.fillStyle = "#5b6775";
  ctx.fillText("Martin Sjardijn", 512, 188);
  const plaatTex = new THREE.CanvasTexture(plaatCanvas);
  plaatTex.colorSpace = THREE.SRGBColorSpace;
  const plaat = new THREE.Mesh(
    new THREE.PlaneGeometry(2.25, 0.56),
    new THREE.MeshBasicMaterial({ map: plaatTex, transparent: true })
  );
  plaat.position.set(0, 1.64, HALF + 0.045);
  kubus.add(plaat);

  const glasMat = new THREE.MeshPhysicalMaterial({
    color: 0xf4f8fb,
    metalness: 0.02,
    roughness: 0.06,
    transmission: 0.72,
    thickness: 0.18,
    ior: 1.45,
    transparent: true,
    opacity: 0.22,
    envMapIntensity: 1.35,
    clearcoat: 1,
    clearcoatRoughness: 0.06,
    reflectivity: 0.7,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const glas = new THREE.Mesh(new THREE.BoxGeometry(MAAT, MAAT, MAAT), glasMat);
  glas.renderOrder = 3;
  kubus.add(glas);
  maakLijst();

  const schaduw = new THREE.Mesh(
    new THREE.CircleGeometry(2.7, 48),
    new THREE.MeshBasicMaterial({ color: 0x8b95a1, transparent: true, opacity: 0.16 })
  );
  schaduw.rotation.x = -Math.PI / 2;
  schaduw.position.y = -HALF - 0.08;
  scene.add(schaduw);

  const raycaster = new THREE.Raycaster();
  const muis = new THREE.Vector2();
  let downX = 0;
  let downY = 0;
  let filter = "alles";

  function pasFilterToe(nieuw) {
    filter = nieuw;
    werkMeshes.forEach((groep) => {
      const actief = filter === "alles" || groep.userData.soort === filter;
      groep.traverse((kind) => {
        if (kind.material) {
          const mats = Array.isArray(kind.material) ? kind.material : [kind.material];
          mats.forEach((mat) => {
            mat.transparent = true;
            mat.opacity = actief ? 1 : 0.16;
          });
        }
      });
    });
    filterKnoppen.forEach((knop) => {
      knop.setAttribute("aria-pressed", knop.dataset.filter === filter ? "true" : "false");
    });
  }

  function wijsAan(event) {
    const rect = canvas.getBoundingClientRect();
    const bron = event.changedTouches ? event.changedTouches[0] : event;
    muis.x = ((bron.clientX - rect.left) / rect.width) * 2 - 1;
    muis.y = -((bron.clientY - rect.top) / rect.height) * 2 + 1;
  }

  function kiesWerk() {
    raycaster.setFromCamera(muis, camera);
    const hits = raycaster.intersectObjects(klikbaar, false);
    const hit = hits.find((h) => {
      const werk = h.object.userData.werk;
      return werk && (filter === "alles" || werk.soort === filter);
    });
    if (hit) openOverlay(hit.object.userData.werk);
  }

  canvas.addEventListener("pointerdown", (event) => {
    downX = event.clientX;
    downY = event.clientY;
  });
  canvas.addEventListener("pointerup", (event) => {
    const dx = event.clientX - downX;
    const dy = event.clientY - downY;
    if (Math.hypot(dx, dy) > 6) return;
    wijsAan(event);
    kiesWerk();
  });

  pauzeKnop.addEventListener("click", () => {
    controls.autoRotate = !controls.autoRotate;
    pauzeKnop.textContent = controls.autoRotate ? "Pauzeer rotatie" : "Hervat rotatie";
    pauzeKnop.setAttribute("aria-pressed", controls.autoRotate ? "false" : "true");
  });

  filterKnoppen.forEach((knop) => {
    knop.addEventListener("click", () => pasFilterToe(knop.dataset.filter));
  });

  document.getElementById("inzoomen").addEventListener("click", () => {
    const richting = camera.position.clone().sub(controls.target).normalize();
    camera.position.addScaledVector(richting, -0.7);
  });
  document.getElementById("uitzoomen").addEventListener("click", () => {
    const richting = camera.position.clone().sub(controls.target).normalize();
    camera.position.addScaledVector(richting, 0.7);
  });

  overlay.querySelector(".sluiten").addEventListener("click", sluitOverlay);
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) sluitOverlay();
  });
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") sluitOverlay();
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
  pasFilterToe("alles");
  const zijdeParam = new URLSearchParams(location.search).get("zijde");
  const zijdeHoeken = { voor: 0, rechts: -Math.PI / 2, achter: Math.PI, links: Math.PI / 2 };
  if (zijdeParam && zijdeHoeken[zijdeParam] !== undefined) {
    kubus.rotation.y = zijdeHoeken[zijdeParam];
    controls.autoRotate = false;
    pauzeKnop.textContent = "Hervat rotatie";
  }
  laden.hidden = true;

  const klok = new THREE.Clock();
  function teken() {
    const t = klok.getElapsedTime();
    gloed.material.opacity = 0.38 + Math.sin(t * 1.1) * 0.12;
    binnenlicht.intensity = 16 + Math.sin(t * 0.7) * 1.6;
    controls.update();
    renderer.render(scene, camera);
    requestAnimationFrame(teken);
  }
  teken();
}
