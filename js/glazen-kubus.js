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
  { id: "c11", soort: "sculptuur", titel: "Blue Knot", src: "sculptures/Knot.jpg", href: "sculptures/sculptures.html", tekst: "Sculptuur van Martin Sjardijn." },
  { id: "c12", soort: "sculptuur", titel: "BlackBox", src: "sculptures/black Cube2.jpg", href: "sculptures/sculptures.html", tekst: "BlackBox van Martin Sjardijn." },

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
  { id: "b16", soort: "boek", titel: "My Models 2016-2021", src: "boeken/my-models-2016-2021/cover.webp", href: "boeken/my-models-2016-2021/index.html", tekst: "Overzicht van de modellen voor tekeningen en schilderijen." },
  { id: "b17", soort: "boek", titel: "Comme je le pensais", src: "boeken/comme-je-le-pensais/cover.webp", href: "boeken/comme-je-le-pensais/index.html", tekst: "Franse vertaling van de gedichten As I thought." },
  { id: "b18", soort: "boek", titel: "Martin Jardin", src: "boeken/martin-jardin/cover.webp", href: "boeken/martin-jardin/index.html", tekst: "Aquarellen en tekeningen van Martin Jardin." }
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
const overlay = document.getElementById("overlay");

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

  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  scene.add(new THREE.HemisphereLight(0xf4f7fb, 0xc9b89a, 0.85));
  const zon = new THREE.DirectionalLight(0xfff4e4, 1.2);
  zon.position.set(4.5, 8, 5);
  scene.add(zon);
  const binnenlicht = new THREE.PointLight(0xffd7a1, 16, 12, 2);
  binnenlicht.position.set(0, 0.2, 0);
  scene.add(binnenlicht);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.enablePan = false;
  controls.minDistance = 5.4;
  controls.maxDistance = 13;
  controls.minPolarAngle = 0.25;
  controls.maxPolarAngle = 2.85;
  controls.autoRotate = false;
  controls.target.set(0, 0, 0);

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
  let autoDraaien = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let sleept = false;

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
    doek.userData.werk = werk;
    achter.userData.werk = werk;
    lijst.userData.werk = werk;
    klikbaar.push(doek, achter, lijst);
    return groep;
  }

  async function maakSculptuur(werk, breedte, hoogte) {
    const tex = await laadTextuur(werk.src);
    const groep = new THREE.Group();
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
    groep.add(lijst, foto, achter);
    groep.userData.werk = werk;
    foto.userData.werk = werk;
    achter.userData.werk = werk;
    lijst.userData.werk = werk;
    klikbaar.push(foto, achter, lijst);
    return groep;
  }

  async function maakBoek(werk) {
    const tex = await laadTextuur(werk.src);
    const groep = new THREE.Group();
    const papier = new THREE.MeshStandardMaterial({ color: 0xf4efe4, roughness: 0.7 });
    const kaft = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.48, metalness: 0.04 });
    const rug = new THREE.MeshStandardMaterial({ color: 0x3d342c, roughness: 0.55 });
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.5, 0.08), [
      papier, rug, papier, papier, kaft, kaft
    ]);
    groep.add(mesh);
    groep.userData.werk = werk;
    mesh.userData.werk = werk;
    klikbaar.push(mesh);
    return groep;
  }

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
  const gloed = new THREE.LineSegments(
    lijnGeo,
    new THREE.LineBasicMaterial({ color: 0xb7e2ff, transparent: true, opacity: 0.7 })
  );
  kubus.add(gloed);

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

  kubus.rotation.x = -0.48;
  kubus.rotation.y = 0.55;

  const raycaster = new THREE.Raycaster();
  const muis = new THREE.Vector2();
  let downX = 0;
  let downY = 0;

  function wijsAan(event) {
    const rect = canvas.getBoundingClientRect();
    muis.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    muis.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  }

  canvas.addEventListener("pointerdown", (event) => {
    downX = event.clientX;
    downY = event.clientY;
    sleept = true;
  });
  canvas.addEventListener("pointerup", (event) => {
    sleept = false;
    const dx = event.clientX - downX;
    const dy = event.clientY - downY;
    if (Math.hypot(dx, dy) > 6) return;
    wijsAan(event);
    raycaster.setFromCamera(muis, camera);
    const hits = raycaster.intersectObjects(klikbaar, false);
    const hit = hits.find((h) => h.object.userData.werk);
    if (hit) openOverlay(hit.object.userData.werk);
  });
  canvas.addEventListener("pointerleave", () => {
    sleept = false;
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

  const zijdeParam = new URLSearchParams(location.search).get("zijde");
  if (zijdeParam === "boven") {
    kubus.rotation.set(-1.15, 0.35, 0);
    camera.position.set(3.2, 6.4, 4.2);
    autoDraaien = false;
  } else if (zijdeParam === "onder") {
    kubus.rotation.set(1.15, 0.35, 0);
    camera.position.set(3.2, -6.2, 4.2);
    autoDraaien = false;
  } else if (zijdeParam === "voor") {
    kubus.rotation.set(-0.42, 0, 0);
    autoDraaien = false;
  } else if (zijdeParam === "rechts") {
    kubus.rotation.set(-0.42, -Math.PI / 2, 0);
    autoDraaien = false;
  } else if (zijdeParam === "achter") {
    kubus.rotation.set(-0.42, Math.PI, 0);
    autoDraaien = false;
  } else if (zijdeParam === "links") {
    kubus.rotation.set(-0.42, Math.PI / 2, 0);
    autoDraaien = false;
  }

  laden.hidden = true;

  const klok = new THREE.Clock();
  function teken() {
    const t = klok.getElapsedTime();
    if (autoDraaien && !sleept && !overlay.classList.contains("open")) {
      kubus.rotation.y += 0.007;
      kubus.rotation.x = -0.42 + Math.sin(t * 0.45) * 0.38;
    }
    gloed.material.opacity = 0.42 + Math.sin(t * 1.1) * 0.16;
    binnenlicht.intensity = 14 + Math.sin(t * 0.7) * 1.4;
    controls.update();
    renderer.render(scene, camera);
    requestAnimationFrame(teken);
  }
  teken();
}
