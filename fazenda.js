"use strict";

/* ---------- Dados dos lugares (x,z = posição no terreno) ---------- */
const AREAS = [
  { id:"portaria", icon:"🚪", name:"Portaria e entrada", x:0, z:89, r:9, h:8,
    text:"Entrada controlada, com portão duplo para evitar fugas e placa de boas-vindas.",
    items:["Registro de visitantes","Portão duplo de segurança","Estacionamento"], cap:"Ponto de chegada" },
  { id:"sede", icon:"🏡", name:"Casa sede", x:0, z:12, r:8, h:9,
    text:"Coração da fazenda: recepção, escritório e moradia do caseiro para plantão 24 horas.",
    items:["Recepção e adoções","Escritório","Cozinha e quarto de plantão","Sala de voluntários"], cap:"15 a 20 pessoas" },
  { id:"vet", icon:"🏥", name:"Ambulatório e triagem", x:-22, z:14, r:8, h:7,
    text:"Porta de entrada da saúde: exames, vacinas e encaminhamento ao hospital.",
    items:["Consultório","Triagem","Vacinação","Farmácia"], cap:"Primeiro atendimento" },
  { id:"quarentena", icon:"🩹", name:"Quarentena", x:-37, z:-3, r:7, h:6,
    text:"Recém-chegados ficam isolados aqui para não transmitir doenças aos demais.",
    items:["Baias individuais","Entrada com pedilúvio","Materiais de uso exclusivo"], cap:"40 animais" },
  { id:"maternidade", icon:"🍼", name:"Maternidade e filhotes", x:-23, z:-4, r:6, h:6,
    text:"Espaço aquecido e silencioso para fêmeas prenhas, ninhadas e órfãos.",
    items:["Ninhos aquecidos","Mamadeiras e leite próprio","Cercadinho de brincar"], cap:"16 ninhadas" },
  { id:"banho", icon:"🛁", name:"Banho e tosa", x:-37, z:14, r:6, h:6,
    text:"Higiene, tratamento contra pulgas e carrapatos e preparo para a adoção.",
    items:["Banheiras","Mesa de tosa","Secagem"], cap:"6 atendimentos por vez" },
  { id:"canil", icon:"🐶", name:"Canil", x:24, z:14, r:11, h:6,
    text:"Baias cobertas com solário, separando os cães por porte e temperamento.",
    items:["Camas elevadas","Comedouros e bebedouros","Solário individual"], cap:"200 cães" },
  { id:"agility", icon:"🎾", name:"Parque dos cães", x:40, z:-3, r:8, h:4,
    text:"Área cercada para correr, brincar e socializar.",
    items:["Obstáculos de agility","Túnel","Bancos para voluntários"], cap:"40 cães por turno" },
  { id:"gatil", icon:"🐱", name:"Gatil", x:23, z:-5, r:7, h:8,
    text:"Casa dos gatos com solário telado, para tomar sol sem risco de fuga.",
    items:["Prateleiras e arranhadores","Caixas de areia","Tocas"], cap:"150 gatos" },
  { id:"celeiro", icon:"🐴", name:"Celeiro e estábulo", x:-22, z:-25, r:9, h:11,
    text:"Abrigo de cavalos, burros e vacas resgatados de maus-tratos ou soltos nas estradas.",
    items:["Baias com cama de palha","Depósito de feno","Área de casqueamento"], cap:"30 animais grandes" },
  { id:"pasto", icon:"🌿", name:"Pasto", x:2, z:-33, r:13, h:4,
    text:"Campo cercado onde os animais grandes e as cabras vivem soltos durante o dia.",
    items:["Cocho e bebedouro","Árvores para sombra","Cercas sem arame farpado"], cap:"60 animais" },
  { id:"aves", icon:"🐔", name:"Galinheiro", x:27, z:-24, r:7, h:6,
    text:"Galinhas, galos e outras aves domésticas abandonadas.",
    items:["Poleiros","Ninhos","Cercado protegido"], cap:"100 aves" },
  { id:"lago", icon:"🦆", name:"Lago dos patos", x:40, z:-28, r:9, h:3,
    text:"Lago raso para patos e gansos, com margem de fácil acesso.",
    items:["Rampa de saída","Sombra na margem"], cap:"40 aves aquáticas" },
  { id:"racao", icon:"🌾", name:"Depósito e silo", x:-40, z:-27, r:6, h:11,
    text:"Estoque seco e protegido de ração, grãos e doações.",
    items:["Silo de grãos","Paletes para ração","Controle de validade"], cap:"1 mês de estoque" },
  { id:"adocao", icon:"💚", name:"Praça de adoção", x:15, z:31, r:7, h:6,
    text:"Onde famílias conhecem os animais com calma, na sombra.",
    items:["Gazebo","Bancos","Feiras de adoção"], cap:"Visitas aos fins de semana" },
  { id:"horta", icon:"🥕", name:"Horta e composteira", x:-18, z:32, r:7, h:3,
    text:"Verduras para aves e coelhos e adubo feito com os resíduos da fazenda.",
    items:["Canteiros","Composteira"], cap:"20 canteiros" },
  { id:"agua", icon:"☀️", name:"Água e energia", x:40, z:29, r:7, h:12,
    text:"Caixa d'água elevada e painéis solares para reduzir os custos fixos.",
    items:["Caixa d'água","Painéis solares","Captação de chuva"], cap:"Reserva para 3 dias" },
  { id:"resgate", icon:"🚑", name:"Veículo de resgate", x:-9, z:27, r:5, h:4,
    text:"Van adaptada para buscar animais feridos ou abandonados.",
      items:["Caixas de transporte","Maca","Cambão e guias"], cap:"Atendimento de chamados" },
  { id:"hospital", icon:"🏨", name:"Hospital veterinário", x:-72, z:14, r:17, h:15,
    text:"Hospital de dois andares com atendimento 24 horas.",
    items:["3 centros cirúrgicos","UTI e internação","Raio-X, ultrassom e laboratório","Fisioterapia"], cap:"60 leitos" },
  { id:"pavilhoes", icon:"🐕", name:"Pavilhões do canil", x:70, z:14, r:19, h:8,
    text:"Quatro pavilhões de baias com solário, separados por porte.",
    items:["Alas para idosos e especiais","Pátios de soltura","Cozinha própria"], cap:"Parte dos 200 cães" },
  { id:"gatil2", icon:"🐈", name:"Vila dos gatos", x:70, z:-34, r:13, h:8,
    text:"Casas de gatos ao redor de um grande solário telado.",
    items:["Ala para gatos com FIV e FeLV","Solário com passarelas"], cap:"Parte dos 150 gatos" },
  { id:"equino", icon:"🏇", name:"Centro de grandes animais", x:-70, z:-38, r:19, h:11,
    text:"Segundo estábulo e picadeiro para reabilitar cavalos.",
    items:["Picadeiro","Baias de recuperação","Balança e tronco de manejo"], cap:"Parte dos 30 animais grandes" },
  { id:"campos", icon:"🌳", name:"Grandes pastagens", x:-12, z:-70, r:24, h:6,
    text:"Piquetes amplos para rotação do pasto e descanso dos animais.",
    items:["Piquetes rotativos","Abrigos de sombra","Bebedouros"], cap:"60 animais" },
  { id:"represa", icon:"💧", name:"Represa", x:65, z:-72, r:17, h:4,
    text:"Reservatório de água de chuva para a fazenda.",
    items:["Deck","Bomba e tratamento"], cap:"Segurança hídrica" },
  { id:"alojamento", icon:"🛏", name:"Alojamento", x:-70, z:58, r:15, h:9,
    text:"Moradia para plantonistas, estagiários e voluntários.",
    items:["Quartos","Refeitório","Lavanderia"], cap:"24 pessoas" },
  { id:"educacao", icon:"🎓", name:"Centro de visitantes", x:35, z:63, r:13, h:9,
    text:"Auditório e salas para escolas e campanhas de guarda responsável.",
    items:["Auditório","Loja solidária","Lanchonete"], cap:"120 visitantes" },
  { id:"usina", icon:"⚡", name:"Usina solar", x:70, z:62, r:17, h:6,
    text:"Painéis que reduzem a conta de energia da fazenda.",
    items:["Inversores","Baterias de emergência"], cap:"Energia do complexo" },
  { id:"frota", icon:"🚐", name:"Base de resgate", x:-32, z:66, r:14, h:8,
    text:"Garagem da frota que atende chamados na região.",
    items:["4 ambulâncias veterinárias","Caminhão boiadeiro","Sala de rádio"], cap:"Plantão 24 horas" }
];

/* ---------- Interface que funciona mesmo sem 3D ---------- */
const $ = id => document.getElementById(id);
let selected = null;
let focusArea = () => {};

AREAS.forEach(a => {
  const li = document.createElement("li"), b = document.createElement("button");
  b.textContent = `${a.icon} ${a.name}`;
  b.dataset.id = a.id;
  b.onclick = () => { stopTour(); select(a); };
  li.appendChild(b);
  $("areaList").appendChild(li);
});

function select(a){
  selected = a;
  document.querySelectorAll("#areaList button").forEach(b => b.classList.toggle("active", !!a && b.dataset.id === a.id));
  $("info").hidden = !a;
  if(a){
    $("infoTitle").textContent = `${a.icon} ${a.name}`;
    $("infoText").textContent = a.text;
    $("infoItems").replaceChildren(...a.items.map(t => Object.assign(document.createElement("li"), {textContent:t})));
    $("infoCap").textContent = a.cap;
  }
  focusArea(a);
}
$("infoClose").onclick = () => { stopTour(); select(null); };

let tourTimer = null;
function stopTour(){
  clearInterval(tourTimer); tourTimer = null;
  $("btnTour").setAttribute("aria-pressed","false"); $("btnTour").textContent = "▶ Tour";
}
$("btnTour").onclick = () => {
  if(tourTimer) return stopTour();
  let i = 0;
  select(AREAS[0]);
  tourTimer = setInterval(() => select(AREAS[++i % AREAS.length]), 5000);
  $("btnTour").setAttribute("aria-pressed","true"); $("btnTour").textContent = "⏸ Parar tour";
};

/* ---------- Cena 3D ---------- */
function init3D(){
  const stage = $("stage");
  const renderer = new THREE.WebGLRenderer({antialias:true});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  stage.prepend(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xbfe3f5);
  scene.fog = new THREE.Fog(0xbfe3f5, 500, 950);
  const camera = new THREE.PerspectiveCamera(45, 1, 1, 1200);
  const controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.minDistance = 10; controls.maxDistance = 460;
  controls.maxPolarAngle = Math.PI * 0.46;

  const hemi = new THREE.HemisphereLight(0xffffff, 0x6b8f4e, 0.75);
  const sun = new THREE.DirectionalLight(0xfff1d6, 0.75);
  sun.position.set(80, 130, 70);
  sun.castShadow = true;
  sun.shadow.mapSize.set(4096, 4096);
  Object.assign(sun.shadow.camera, {left:-140, right:140, top:140, bottom:-140, near:20, far:360});
  sun.shadow.bias = -0.0005;
  scene.add(hemi, sun);

  /* ----- Ferramentas de modelagem ----- */
  const mats = new Map();
  const mat = (color, extra) => {
    if(extra) return new THREE.MeshLambertMaterial(Object.assign({color}, extra));
    if(!mats.has(color)) mats.set(color, new THREE.MeshLambertMaterial({color}));
    return mats.get(color);
  };
  const add = (parent, geo, material, x, y, z) => {
    const m = new THREE.Mesh(geo, material);
    m.position.set(x, y, z);
    m.castShadow = !material.transparent; m.receiveShadow = true;
    parent.add(m);
    return m;
  };
  // y é sempre a base do objeto
  const box = (p, w, h, d, c, x=0, y=0, z=0) => add(p, new THREE.BoxGeometry(w,h,d), mat(c), x, y+h/2, z);
  const cyl = (p, rt, rb, h, c, x=0, y=0, z=0, seg=12) => add(p, new THREE.CylinderGeometry(rt,rb,h,seg), mat(c), x, y+h/2, z);
  const ball = (p, r, c, x, y, z) => add(p, new THREE.SphereGeometry(r,10,8), mat(c), x, y, z);
  const flat = (p, w, d, c, x=0, z=0, y=0.03) => { const m = box(p, w, 0.06, d, c, x, y, z); m.castShadow = false; return m; };
  const group = (x, z, parent=scene) => { const g = new THREE.Group(); g.position.set(x,0,z); parent.add(g); return g; };

  const roofs = [], lamps = [], windows = [];
  const winMat = mat(0x9fd3ee, {emissive:0x000000});
  windows.push(winMat);

  function sign(p, text, x, y, z, w=6){
    const c = document.createElement("canvas");
    c.width = 512; c.height = 112;
    const g = c.getContext("2d");
    g.fillStyle = "#fbf7ee"; g.fillRect(0,0,512,112);
    g.strokeStyle = "#1d3524"; g.lineWidth = 10; g.strokeRect(5,5,502,102);
    g.fillStyle = "#1d3524"; g.font = "bold 48px system-ui, sans-serif";
    g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText(text, 256, 58, 480);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w*112/512), new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)}));
    m.position.set(x,y,z); p.add(m);
  }

  // telhado de duas águas, cumeeira no eixo X
  function gable(p, w, d, rise, y, color, wallColor){
    const roof = new THREE.Group(); roof.position.y = y; p.add(roof);
    const half = d/2 + 0.5, len = Math.hypot(half, rise), ang = Math.atan2(rise, half);
    for(const s of [1,-1]){
      const slab = box(roof, w+1, 0.25, len, color, 0, 0, s*half/2);
      slab.position.y = rise/2; slab.rotation.x = s*ang;
    }
    const shape = new THREE.Shape();
    shape.moveTo(-d/2,0); shape.lineTo(d/2,0); shape.lineTo(0, rise*(d/2)/half); shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, {depth:0.2, bevelEnabled:false});
    for(const s of [1,-1]){
      const m = add(roof, geo, mat(wallColor), s*(w/2) - 0.1, 0, 0);
      m.rotation.y = Math.PI/2;
    }
    roof.userData.y = y; roofs.push(roof);
    return roof;
  }

  // casa aberta por dentro: paredes + porta na frente (+Z) + telhado removível
  function house(p, w, d, h, wall, roofColor, doorW=1.8){
    flat(p, w, d, 0xc9b79a, 0, 0, 0.05);
    const t = 0.25, side = (w-doorW)/2;
    box(p, w, h, t, wall, 0, 0, -d/2);
    box(p, t, h, d, wall, -w/2, 0, 0);
    box(p, t, h, d, wall, w/2, 0, 0);
    box(p, side, h, t, wall, -(doorW+side)/2, 0, d/2);
    box(p, side, h, t, wall, (doorW+side)/2, 0, d/2);
    box(p, doorW, h-2.6, t, wall, 0, 2.6, d/2);
    for(const s of [-1,1]){
      const wx = s*(doorW/2 + side/2);
      add(p, new THREE.BoxGeometry(Math.min(1.5, side*0.6), 1.1, 0.1), winMat, wx, 1.9, d/2+0.15);
      add(p, new THREE.BoxGeometry(0.1, 1.1, 1.5), winMat, s*(w/2+0.15), 1.9, 0);
    }
    gable(p, w, d, Math.min(d*0.32, 3), h, roofColor, wall);
  }

  function fence(p, w, d, color=0xa97c50, gap=0, h=1.1){
    const side = (x1,z1,x2,z2) => {
      const len = Math.hypot(x2-x1, z2-z1), n = Math.max(1, Math.round(len/2));
      for(let i=0;i<=n;i++) box(p, 0.18, h, 0.18, color, x1+(x2-x1)*i/n, 0, z1+(z2-z1)*i/n);
      for(const y of [h*0.45, h*0.8]) box(p, x1===x2?0.08:len, 0.1, x1===x2?len:0.08, color, (x1+x2)/2, y, (z1+z2)/2);
    };
    const a = w/2, b = d/2;
    side(-a,-b,a,-b); side(-a,-b,-a,b); side(a,-b,a,b);
    if(gap){ side(-a,b,-gap/2,b); side(gap/2,b,a,b); } else side(-a,b,a,b);
  }

  function tree(x, z, s=1, color=0x3f8f46){
    const g = group(x,z);
    g.scale.setScalar(s);
    cyl(g, 0.25, 0.35, 1.6, 0x7a5230);
    ball(g, 1.4, color, 0, 2.6, 0); ball(g, 1, color, 0.7, 3.4, 0.3); ball(g, 0.9, color, -0.8, 3.1, -0.3);
  }

  function lamp(x, z){
    const g = group(x,z);
    cyl(g, 0.08, 0.12, 3.2, 0x444a50);
    const m = mat(0xfff0b3, {emissive:0x000000});
    add(g, new THREE.SphereGeometry(0.28,10,8), m, 0, 3.4, 0);
    lamps.push(m);
  }

  function person(x, z, shirt, parent=scene){
    const g = group(x,z,parent);
    cyl(g, 0.15, 0.15, 0.8, 0x34495e, -0.17); cyl(g, 0.15, 0.15, 0.8, 0x34495e, 0.17);
    cyl(g, 0.28, 0.34, 0.9, shirt, 0, 0.8);
    ball(g, 0.27, 0xd9a066, 0, 1.97, 0);
  }

  /* ----- Animais (frente voltada para +Z) ----- */
  const walkers = [];
  function quadruped(o){
    const g = new THREE.Group(), {L,W,H,leg,c} = o;
    const legs = [];
    for(const sx of [-1,1]) for(const sz of [-1,1]){
      const piv = new THREE.Group(); piv.position.set(sx*(W/2-0.08), leg, sz*(L/2-0.12)); g.add(piv);
      box(piv, W*0.22, leg, W*0.22, o.legC||c, 0, -leg, 0);
      legs.push({piv, phase: sx*sz});
    }
    box(g, W, H, L, c, 0, leg, 0);
    const hy = leg + H + (o.neck||0), hz = L/2 + 0.1;
    if(o.neck){ const n = box(g, W*0.4, o.neck+0.3, W*0.4, c, 0, leg+H*0.6, L/2-0.05); n.rotation.x = 0.4; }
    const hs = W*(o.head||0.85);
    box(g, hs, hs, hs, c, 0, hy-hs*0.4, hz+hs*0.15);
    box(g, hs*0.55, hs*0.45, hs*0.5, o.nose||c, 0, hy-hs*0.4, hz+hs*0.8);
    for(const s of [-1,1]){
      box(g, hs*0.12, hs*0.12, 0.04, 0x111111, s*hs*0.25, hy+hs*0.15, hz+hs*0.67);
      box(g, hs*0.22, hs*(o.ear||0.35), hs*0.15, o.earC||c, s*hs*0.35, hy+hs*0.55, hz+hs*0.1);
      if(o.horns) cyl(g, 0.02, 0.08, 0.35, 0xeee3c4, s*hs*0.2, hy+hs*0.6, hz-hs*0.15);
    }
    if(o.spot) box(g, W+0.02, H*0.55, L*0.35, o.spot, 0, leg+H*0.35, -L*0.1);
    if(o.mane) box(g, 0.14, o.neck+0.4, 0.2, o.mane, 0, leg+H*0.8, L/2-0.3).rotation.x = 0.4;
    const tail = box(g, 0.1, 0.1, o.tail||0.5, o.mane||c, 0, leg+H*0.75, -L/2-(o.tail||0.5)/2+0.05);
    tail.rotation.x = 0.5;
    g.userData = {legs, tail};
    return g;
  }
  const dog = c => quadruped({L:1.1,W:0.55,H:0.5,leg:0.45,c,earC:0x5a3a22,nose:0xd9b38c});
  const cat = c => quadruped({L:0.7,W:0.36,H:0.32,leg:0.26,c,ear:0.3,tail:0.6,head:0.95});
  const horse = (c,m) => quadruped({L:2.3,W:0.9,H:1,leg:1.3,c,mane:m,neck:0.8,head:0.65,tail:0.9});
  const cow = () => quadruped({L:2.2,W:1.1,H:1.1,leg:0.8,c:0xf4f1ea,spot:0x2b2b2b,nose:0xe8a6a0,horns:true,head:0.7});
  const goat = c => quadruped({L:1.1,W:0.55,H:0.6,leg:0.55,c,horns:true,neck:0.2});

  function bird(c, big){
    const g = new THREE.Group(), s = big ? 1.25 : 1;
    const b = ball(g, 0.28, c, 0, 0.38, 0); b.scale.set(0.9,0.85,1.25);
    ball(g, 0.17, c, 0, 0.72, 0.3);
    box(g, 0.1, 0.08, 0.18, 0xf29b2d, 0, 0.66, 0.5);
    if(!big){
      box(g, 0.05, 0.12, 0.16, 0xd63031, 0, 0.85, 0.3);
      for(const x of [-0.09,0.09]) box(g, 0.04, 0.2, 0.04, 0xf29b2d, x, 0, 0);
    }
    g.scale.setScalar(s);
    g.userData = {legs:[]};
    return g;
  }

  // animal que passeia dentro de um retângulo
  function roam(obj, x, z, w, d, speed){
    const pick = () => ({x: x+(Math.random()-0.5)*w, z: z+(Math.random()-0.5)*d});
    const s = pick();
    obj.position.set(s.x, obj.position.y, s.z);
    scene.add(obj);
    walkers.push({obj, pick, speed, target:pick(), wait:Math.random()*3, t:Math.random()*9});
  }
  const rest = (obj, x, z, rot, parent=scene, y=0) => { obj.position.set(x,y,z); obj.rotation.y = rot; parent.add(obj); };

  /* ----- Terreno e caminhos ----- */
  const ground = add(scene, new THREE.BoxGeometry(198, 2, 198), mat(0x7cb85b), 0, -1, 0);
  ground.castShadow = false;
  add(scene, new THREE.BoxGeometry(198.2, 4, 198.2), mat(0x8a6242), 0, -4, 0);
  const path = (x1,z1,x2,z2,w=2.4) => {
    const m = flat(scene, w, Math.hypot(x2-x1,z2-z1)+w*0.6, 0xd9c39a, (x1+x2)/2, (z1+z2)/2, 0.01 + Math.random()*0.015);
    m.rotation.y = Math.atan2(x2-x1, z2-z1);
  };
  path(0,97,0,17,5);                      // estrada de entrada
  path(0,22,-32,22); path(-22,22,-22,19); // clínica
  path(-32,22,-31,3); path(-31,4,-12,4);  // banho, quarentena, maternidade
  path(0,22,30,22); path(14,22,15,28);    // canil e adoção
  path(12,22,12,3); path(12,4,23,3); path(12,4,12,-15); // gatil e parque
  path(12,-15,36,-15); path(27,-15,27,-20); path(36,-15,38,-20);
  path(-12,4,-12,-17); path(-12,-17,-38,-20); path(-12,-17,2,-23);
  fence(scene, 194, 194, 0x8b5e3c, 7, 1.5);
  // avenidas do complexo ampliado
  path(0,52,-70,45,4); path(0,52,70,45,4); path(-52,45,-52,-55,4); path(52,45,52,-55,4);
  path(-52,-55,52,-55,4); path(-52,14,-60,24,3); path(-32,22,-52,22,3); path(30,22,52,22,3);

  /* ----- Construções ----- */
  const at = id => { const a = AREAS.find(a => a.id === id); const g = group(a.x, a.z); g.userData.area = a; return g; };

  { const g = at("portaria");
    g.position.z = 47; // a portaria fica na cerca (z = 97)
    for(const x of [-3.8,3.8]) box(g, 0.8, 5, 0.8, 0x7a5230, x, 0, 50);
    box(g, 8.4, 0.5, 0.6, 0x7a5230, 0, 5, 50);
    sign(g, "Fazenda Recomeço", 0, 4.4, 50.45, 6.4);
    box(g, 3, 2.6, 3, 0xf2e2bd, 7, 0, 46); gable(group(7,46,g), 3, 3, 1, 2.6, 0xa8432f, 0xf2e2bd);
    flat(g, 14, 8, 0x9c9c94, -10, 44);
    const car = group(-12,44,g); box(car,2,0.8,3.6,0xc0392b,0,0.4); box(car,1.9,0.8,1.8,0x9fd3ee,0,1.2,-0.2);
    for(const x of [-1,1]) for(const z of [-1.2,1.2]) cyl(car,0.4,0.4,0.3,0x222222,x,0.2,z).rotation.z = Math.PI/2;
  }

  { const g = at("sede");
    house(g, 10, 7, 3.8, 0xf6e7c1, 0xb5462f);
    box(g, 11, 0.25, 2.6, 0xa97c50, 0, 0, 4.8);
    for(const x of [-5,-1.6,1.6,5]) box(g, 0.2, 2.8, 0.2, 0xffffff, x, 0, 5.9);
    box(g, 11.4, 0.2, 2.9, 0x8e3626, 0, 2.8, 4.8);
    sign(g, "Recepção e Adoção", 0, 3.35, 3.7, 4.6);
    box(g, 2.6, 0.9, 1, 0x8c5a32, -2.5, 0, 0); box(g, 1, 0.6, 1, 0x34495e, -2.5, 0, -1.3);
    box(g, 2, 0.6, 3, 0x5b8bd0, 3.3, 0, -1.6); box(g, 1.6, 0.25, 0.7, 0xffffff, 3.3, 0.6, -2.7);
    box(g, 3, 1, 0.8, 0xdddddd, -0.5, 0, -2.8);
    person(-2.5, -0.9, 0x2e86c1, g); person(2, 5, 0xe67e22, g);
  }

  { const g = at("vet");
    house(g, 12, 8, 3.4, 0xf7fbfc, 0x2e86ab, 2.2);
    box(g, 0.18, 2.6, 4.4, 0xf7fbfc, -1.8, 0, -1.7); // parede interna
    sign(g, "Clínica Veterinária", 0, 3.05, 4.2, 5);
    for(const [w,h,y] of [[0.5,1.6,0],[1.6,0.5,0.55]]) box(g, w, h, 0.15, 0xd63031, 4.6, 1.3+y, 4.25);
    box(g, 2.2, 0.15, 1.1, 0xb8c2c8, -4, 0.9, 0); box(g, 0.3, 0.9, 0.3, 0x7f8c8d, -4, 0, 0);
    cyl(g, 0.6, 0.6, 0.15, 0xfdf6b2, -4, 2.8, 0);
    person(-4, -1.2, 0x1abc9c, g); rest(dog(0xc98b4b), -4, 0, Math.PI/2, g, 1.05);
    for(let i=0;i<4;i++){ const x = 0.2+i*1.6; box(g,1,0.5,2,0x8fb8d8,x,0,-2.6); box(g,0.8,0.15,0.5,0xffffff,x,0.5,-3.3); }
    box(g, 0.8, 2.2, 2.4, 0xd8e2e8, 5.4, 0, -1); box(g, 2.4, 0.9, 0.8, 0xffffff, 3, 0, 1.4);
    person(3, 0.4, 0xffffff, g);
  }

  { const g = at("quarentena");
    house(g, 8, 7, 3, 0xfdf0d5, 0xe2862f);
    sign(g, "Quarentena", 0, 2.75, 3.7, 3.4);
    for(const x of [-1.4,1.4]) box(g, 0.1, 1.2, 5, 0x95a5a6, x, 0, -0.8);
    for(const x of [-2.7,0,2.7]){ box(g,1.5,0.2,1.2,0x7f8c8d,x,0,-2.4); box(g,0.4,0.2,0.4,0x3498db,x+0.5,0,-0.8); }
    rest(dog(0x8d8d8d), -2.7, -1.6, 0, g); rest(cat(0xe59a3c), 2.7, -1.6, -0.4, g);
    flat(g, 2, 1.2, 0x3498db, 0, 4.3, 0.08);
  }

  { const g = at("maternidade");
    house(g, 7, 6, 3, 0xfbe0e6, 0xc2577a);
    sign(g, "Maternidade", 0, 2.75, 3.2, 3.2);
    for(const x of [-2,2]){
      cyl(g,0.9,0.9,0.25,0xa97c50,x,0,-1.2); cyl(g,0.7,0.7,0.1,0xffd9a0,x,0.2,-1.2);
      const mom = x<0 ? dog(0xe0b070) : cat(0x555555); rest(mom, x, -1.4, 0.5, g, 0.1);
      for(let i=0;i<3;i++){ const pup = x<0 ? dog(0xe0b070) : cat(0x999999); pup.scale.setScalar(0.4); rest(pup, x-0.6+i*0.6, 0.1, i, g); }
    }
  }

  { const g = at("banho");
    house(g, 7, 6, 3, 0xdff3f4, 0x1f8a8a);
    sign(g, "Banho e Tosa", 0, 2.75, 3.2, 3.2);
    box(g,2.2,0.9,1.4,0xffffff,-1.6,0,-1.4); box(g,1.9,0.1,1.1,0x6fc3e8,-1.6,0.9,-1.4);
    box(g,1.6,0.9,1,0x8c5a32,1.8,0,-1.4); rest(dog(0xf4f1ea), 1.8, -1.4, 1.2, g, 0.9);
    person(1.8, -0.2, 0x8e44ad, g);
    for(let i=0;i<5;i++) ball(g,0.12+i*0.02,0xffffff,-2.3+i*0.35,1.15,-1.4+(i%2)*0.3);
  }

  { const g = at("canil");
    flat(g, 19, 12, 0xcbb894);
    for(let i=0;i<6;i++){
      const x = -7.5+i*3;
      box(g,2.9,2.2,0.2,0xd9a066,x,0,-4.8);
      box(g,0.12,1.4,7,0x8a949a,x-1.5,0,-1.4);
      box(g,1.4,0.3,1.1,0x2e86c1,x,0,-3.8);
      cyl(g,0.25,0.2,0.18,0xc0392b,x+0.9,0,-2.6);
    }
    box(g,0.12,1.4,7,0x8a949a,9,0,-1.4);
    fence(g, 19, 12, 0x6d7a80, 3);
    const r = group(0,-3.4,g); r.position.y = 2.5;
    box(r,19,0.2,3.8,0xa8432f).rotation.x = 0.12; r.userData.y = 2.5; roofs.push(r);
    for(const x of [-9,-3,3,9]) box(g,0.2,2.3,0.2,0x6d4c33,x,0,-1.7);
    sign(g, "Canil", 0, 1.6, 6.15, 3);
    [0xc98b4b,0x3b2f2f,0xf4f1ea,0x9b6a43,0xd9b38c,0x6e6e6e,0xb5651d].forEach(c => roam(dog(c), 24, 16, 16, 6, 1.3));
    person(24, 17, 0x27ae60);
  }

  { const g = at("agility");
    flat(g, 14, 14, 0x93c76b);
    fence(g, 14, 14, 0xf4f1ea, 3);
    for(const [x,z] of [[-3,-3],[0,-3],[3,-3]]){ for(const s of [-0.8,0.8]) box(g,0.15,1,0.15,0xffffff,x+s,0,z); box(g,1.7,0.15,0.1,0xe74c3c,x,0.7,z); }
    const tun = add(g, new THREE.CylinderGeometry(0.9,0.9,3.5,14,1,true), mat(0x3498db,{side:THREE.DoubleSide}), -3, 0.9, 2);
    tun.rotation.z = Math.PI/2;
    box(g,3,0.15,1,0xf1c40f,3,0.5,2).rotation.z = 0.18;
    for(const c of [0xe0b070,0x222222,0xa0522d]) roam(dog(c), 40, -3, 11, 11, 2.6);
    ball(g,0.25,0xd4e157,1,0.25,4);
  }

  { const g = at("gatil");
    house(g, 8, 6, 3.6, 0xfff1dc, 0x7d5ba6, 1.4);
    sign(g, "Gatil", 0, 3.2, 3.2, 2.4);
    // solário telado ao lado
    const s = group(6.2, 0, g); flat(s, 4, 6, 0xc9b79a);
    for(const x of [-2,0,2]) for(const z of [-3,3]) box(s,0.14,3,0.14,0x6d4c33,x,0,z);
    const net = mat(0xffffff, {transparent:true, opacity:0.18, side:THREE.DoubleSide, depthWrite:false});
    add(s, new THREE.BoxGeometry(4,3,6), net, 0, 1.5, 0);
    for(const [y,z] of [[0.9,-2],[1.7,-0.5],[2.3,1.2]]){ box(s,1.4,0.12,0.9,0xa97c50,-1.2,y,z); rest(cat([0x222222,0xf4f1ea,0xe59a3c][Math.round(y)%3]), -1.2, z, 1.2, s, y+0.12); }
    cyl(s,0.18,0.18,2,0xd9b38c,1,0,1); cyl(s,0.5,0.5,0.15,0x7d5ba6,1,2,1);
    for(const x of [-2.5,0,2.5]){ box(g,1.2,0.8,1,0x9b7bc0,x,0,-2.2); box(g,0.9,0.15,0.7,0x8d6e63,x,0,-0.6); }
    for(const c of [0x8d8d8d,0xe59a3c,0x222222,0xf4f1ea]) roam(cat(c), 23, -4.5, 6, 3.5, 0.8);
  }

  { const g = at("celeiro");
    house(g, 13, 10, 4.6, 0xb03a2e, 0x4a4e54, 4);
    sign(g, "Estábulo", 0, 3.8, 5.2, 4);
    for(const s of [-1,1]) box(g,1.8,2.6,0.15,0x7d2a21,s*3.2,0,5.2);
    for(const x of [-2.2,2.2]) box(g,0.2,1.4,6,0x8c5a32,x,0,-1.8);
    for(const x of [-4.4,0,4.4]) flat(g,3.6,5,0xe6c45c,x,-2,0.12);
    rest(horse(0x8b5a2b,0x2d1b0e), -4.4, -2, 0, g); rest(horse(0xd8c3a5,0xf4f1ea), 0, -2, 0, g);
    rest(quadruped({L:1.7,W:0.7,H:0.8,leg:0.9,c:0x8f8a83,neck:0.4,ear:0.8,head:0.7,mane:0x444444}), 4.4, -2, 0, g);
    for(const [x,z,y] of [[5,3,0],[5,1.6,0],[5,2.3,0.9]]) box(g,1.6,0.9,1.2,0xd9b44a,x,y,z);
  }

  { const g = at("pasto");
    flat(g, 30, 20, 0x8fc463);
    fence(g, 30, 20, 0xa97c50, 4, 1.3);
    box(g,3.5,0.6,1,0x7a5230,-10,0,-7); box(g,3.2,0.15,0.7,0xd9b44a,-10,0.6,-7);
    box(g,2.4,0.7,1.2,0x7f8c8d,10,0,-7); box(g,2.1,0.05,0.9,0x5dade2,10,0.7,-7);
    roam(cow(), 2, -33, 24, 14, 0.6); roam(cow(), 2, -33, 24, 14, 0.5);
    roam(horse(0x3b2414,0x111111), 2, -33, 24, 14, 1.2);
    for(const c of [0xf4f1ea,0xb08968,0x555555]) roam(goat(c), 2, -33, 26, 16, 0.9);
    tree(-9,-38,1.3); tree(13,-28,1.1);
  }

  { const g = at("aves");
    flat(g, 11, 10, 0xc7ac7a);
    fence(g, 11, 10, 0x8b6b4a, 2);
    const h = group(-2,-2.5,g); house(h, 5, 3.5, 2.2, 0xe6c27a, 0x8e3626, 1.2);
    for(const z of [0,1.2]) box(g,3,0.12,0.12,0x7a5230,3,0.7+z*0.4,z);
    for(const x of [1.6,4.4]) box(g,0.12,1.3,0.12,0x7a5230,x,0,0.6);
    for(const c of [0xf4f1ea,0xc0651f,0x333333,0xf4f1ea,0xd98e3b,0xc0651f]) roam(bird(c), 28, -22.5, 8, 4, 0.7);
  }

  { const g = at("lago");
    const water = mat(0x4aa8d8, {transparent:true, opacity:0.9});
    add(g, new THREE.CylinderGeometry(7,7,0.12,32), water, 0, 0.08, 0).castShadow = false;
    for(let i=0;i<22;i++){ const a = i/22*Math.PI*2; ball(g,0.5+(i%3)*0.15,0x9a9a92,Math.cos(a)*7.2,0.15,Math.sin(a)*7.2); }
    box(g,2,0.15,3,0xa97c50,0,0.15,6.8);
    for(const c of [0xf4f1ea,0xf7d774,0xf4f1ea,0x6b5b4b]){ const d = bird(c,true); d.position.y = -0.1; roam(d, 40, -28, 8, 8, 0.6); }
    tree(-7,6,0.9,0x6aa84f);
  }

  { const g = at("racao");
    cyl(g,2.2,2.2,7,0xcfd6da,-2,0,0,20); add(g,new THREE.ConeGeometry(2.4,1.8,20),mat(0x7f8c8d),-2,7.9,0);
    for(const y of [1.5,3.5,5.5]) cyl(g,2.25,2.25,0.15,0x9aa4aa,-2,y,0,20);
    const s = group(3.2,0.5,g); house(s, 4.5, 5, 2.8, 0xc9a06c, 0x5d6d5a, 1.6);
    for(let i=0;i<6;i++) box(s,1,0.45,0.8,i%2?0xd35400:0xe1b878,-1.2+(i%3)*1.1,Math.floor(i/3)*0.5,-1.6);
    sign(s, "Depósito", 0, 2.55, 2.7, 2.6);
  }

  { const g = at("adocao");
    cyl(g,5.5,5.5,0.3,0xd9c39a,0,0,0,8);
    for(let i=0;i<6;i++){ const a = i/6*Math.PI*2; cyl(g,0.15,0.15,3,0xffffff,Math.cos(a)*3.6,0.3,Math.sin(a)*3.6); }
    const r = group(0,0,g); r.position.y = 3.3; r.userData.y = 3.3; roofs.push(r);
    add(r,new THREE.ConeGeometry(4.8,2.2,6),mat(0x3d8b5a),0,1.1,0); ball(r,0.3,0xf1c40f,0,2.4,0);
    for(const x of [-2.4,2.4]){ box(g,0.6,0.5,2.2,0x8c5a32,x,0.3,0); box(g,0.15,1,2.2,0x8c5a32,x*1.14,0.3,0); }
    person(-1,-0.5,0xe74c3c,g); person(0,-0.8,0x9b59b6,g); person(1.4,0.6,0x27ae60,g);
    rest(dog(0xd9b38c), 0.2, 0.7, Math.PI, g, 0.3);
    for(const x of [-6,6]) for(let i=0;i<5;i++) ball(g,0.28,[0xe84393,0xfdcb6e,0xffffff][i%3],x,0.3,-3+i*1.5);
  }

  { const g = at("horta");
    fence(g, 13, 9, 0xa97c50, 2.5, 0.8);
    for(let r=0;r<3;r++) for(let c=0;c<2;c++){
      const x = -4+c*4.2, z = -2.6+r*2.4;
      box(g,3.4,0.3,1.4,0x6b4226,x,0,z);
      for(let i=0;i<5;i++) ball(g,0.25,(r+c)%2?0x2ecc71:0x27ae60,x-1.3+i*0.65,0.45,z);
    }
    for(let i=0;i<2;i++){ box(g,1.6,1.1,1.6,0x5d4037,4.6,0,-2+i*2.4); box(g,1.3,0.2,1.3,0x33691e,4.6,1.1,-2+i*2.4); }
  }

  { const g = at("agua");
    for(const x of [-1.2,1.2]) for(const z of [-1.2,1.2]) box(g,0.25,6,0.25,0x6d7a80,x,0,z);
    box(g,3.2,0.25,3.2,0x6d7a80,0,6,0); cyl(g,1.8,1.8,2.8,0x2e86c1,0,6.2,0,20); cyl(g,0.2,1.9,0.6,0x1f618d,0,9,0,20);
    for(let i=0;i<6;i++){
      const x = -5+(i%3)*3.2, z = 4+Math.floor(i/3)*2.6;
      box(g,0.15,0.8,0.15,0x555555,x,0,z);
      box(g,2.8,0.12,2,0x1b2a4a,x,0.85,z).rotation.x = 0.4;
    }
  }

  { const g = at("resgate");
    g.rotation.y = -0.5;
    box(g,2.4,1.8,3.2,0xffffff,0,0.6,-0.5); box(g,2.4,1.2,1.5,0xffffff,0,0.6,1.85);
    box(g,2.2,0.65,0.1,0x9fd3ee,0,1.15,2.62);
    box(g,2.45,0.3,3.25,0x2f6b3c,0,1.1,-0.5);
    for(const x of [-1.2,1.2]) for(const z of [-1.4,1.7]) cyl(g,0.55,0.55,0.4,0x222222,x,0.05,z).rotation.z = Math.PI/2;
    box(g,0.8,0.25,0.4,0xe74c3c,0,2.4,0);
    sign(g,"RESGATE 🐾",0,1.95,-2.12,2); g.children[g.children.length-1].rotation.y = Math.PI;
  }

  /* ----- Ampliação ----- */
  // prédio de vários andares com janelas e telhado removível
  function block(p, w, d, floors, wall, roofColor){
    house(p, w, d, floors*3.2, wall, roofColor, 3);
    for(let f=0;f<floors;f++) for(let x=-w/2+2; x<=w/2-2; x+=3.2){
      if(f===0 && Math.abs(x)<3) continue;
      add(p, new THREE.BoxGeometry(1.4,1.3,0.12), winMat, x, 1.8+f*3.2, d/2+0.18);
    }
  }
  const beds = (p, nx, nz, gx, gz, color) => { for(let i=0;i<nx;i++) for(let k=0;k<nz;k++){ const x=(i-(nx-1)/2)*gx, z=(k-(nz-1)/2)*gz; box(p,1.1,0.5,2,color,x,0.05,z); box(p,0.9,0.15,0.5,0xffffff,x,0.55,z-0.7); } };
  function ambulance(p, x, z){
    const g = group(x,z,p);
    box(g,2.4,1.8,3.4,0xffffff,0,0.6,-0.5); box(g,2.4,1.2,1.4,0xffffff,0,0.6,1.9); box(g,2.45,0.3,3.45,0x2f6b3c,0,1.1,-0.5);
    for(const a of [-1.2,1.2]) for(const b of [-1.5,1.7]) cyl(g,0.55,0.55,0.4,0x222222,a,0.05,b).rotation.z = Math.PI/2;
  }

  { const g = at("hospital");
    block(g, 24, 14, 2, 0xf7fbfc, 0x2e86ab);
    sign(g, "Hospital Veterinário 24h", 0, 6, 7.4, 10);
    for(const [w,h,y] of [[0.7,2.4,0],[2.4,0.7,0.85]]) box(g,w,h,0.2,0xd63031,9.5,4.6+y,7.3);
    beds(g, 7, 2, 2.6, 5, 0x8fb8d8);
    box(g,6,0.3,4,0x2e86ab,0,3,9);
    for(const x of [-2.6,2.6]) box(g,0.3,3,0.3,0xffffff,x,0,10.7);
    ambulance(g, 8, 12);
  }

  { const g = at("pavilhoes");
    flat(g, 32, 34, 0xcbb894);
    for(let k=0;k<4;k++){
      const z = -12.5+k*8.4;
      box(g,30,2.2,0.2,0xd9a066,0,0,z-2.6);
      for(let i=0;i<=10;i++) box(g,0.12,1.4,5,0x8a949a,-15+i*3,0,z);
      for(let i=0;i<10;i++) box(g,1.4,0.3,1.1,0x2e86c1,-13.5+i*3,0,z-1.8);
      const r = group(0,z-1.6,g); r.position.y = r.userData.y = 2.5; box(r,30.4,0.2,2.6,0xa8432f); roofs.push(r);
    }
    fence(g, 32, 34, 0x6d7a80, 3);
    for(let i=0;i<12;i++) roam(dog([0xc98b4b,0x3b2f2f,0xf4f1ea,0xd9b38c][i%4]), 70, 14+((i%4)-1.5)*8.4+1, 27, 1.5, 1.2);
  }

  { const g = at("gatil2");
    for(const x of [-9,9]){ const c = group(x,0,g); house(c, 7, 9, 3.4, 0xfff1dc, 0x7d5ba6, 1.4); beds(c,2,2,2.4,3.5,0x9b7bc0); }
    flat(g, 10, 14, 0xc9b79a);
    for(const x of [-5,0,5]) for(const z of [-7,7]) box(g,0.2,3.6,0.2,0x6d4c33,x,0,z);
    add(g, new THREE.BoxGeometry(10,3.6,14), mat(0xffffff,{transparent:true,opacity:0.16,depthWrite:false}), 0, 1.8, 0);
    for(let i=0;i<9;i++) roam(cat([0x8d8d8d,0xe59a3c,0x222222][i%3]), 70, -34, 8, 12, 0.8);
  }

  { const g = at("equino");
    const b = group(-8,-4,g); house(b, 16, 12, 5, 0xb03a2e, 0x4a4e54, 4.5); sign(b,"Grandes Animais",0,4.1,6.2,6);
    for(const x of [-4,4]) rest(horse(0x8b5a2b,0x2d1b0e), x, -1, 0, b);
    const a = group(12,4,g); cyl(a,8,8,0.12,0xd9b98a,0,0,0,32);
    for(let i=0;i<28;i++){ const t=i/28*Math.PI*2; box(a,0.25,1.2,0.25,0xf4f1ea,Math.cos(t)*8,0,Math.sin(t)*8); }
    person(-58,-34,0x2e86c1);
    roam(horse(0xd8c3a5,0xf4f1ea), -58, -34, 9, 9, 2); roam(horse(0x3b2414,0x111111), -58, -34, 9, 9, 1.6);
  }

  { const g = at("campos");
    flat(g, 72, 26, 0x8fc463);
    fence(g, 72, 26, 0xa97c50, 4, 1.3);
    for(const x of [-12,12]) box(g,0.18,1.1,26,0xa97c50,x,0,0);
    for(const x of [-27,2,27]){ for(const a of [-2,2]) for(const b of [-1.5,1.5]) box(g,0.25,2.4,0.25,0x6d4c33,x+a,0,-8+b); box(g,5,0.25,4,0x8e3626,x,2.4,-8); }
    for(const x of [-36,-12,12]){ for(let i=0;i<3;i++) roam(i?cow():goat(0xf4f1ea), x, -70, 20, 20, 0.6); }
    roam(horse(0x8b5a2b,0x2d1b0e), 12, -70, 20, 20, 1.2);
  }

  { const g = at("represa");
    add(g, new THREE.CylinderGeometry(15,15,0.12,48), mat(0x3f96c9), 0, 0.08, 0).castShadow = false;
    for(let i=0;i<40;i++){ const a=i/40*Math.PI*2; ball(g,0.7+(i%3)*0.2,0x9a9a92,Math.cos(a)*15.3,0.2,Math.sin(a)*15.3); }
    box(g,3,0.2,8,0xa97c50,0,0.2,13);
    for(let i=0;i<8;i++){ const d=bird(0xf4f1ea,true); d.position.y=-0.1; roam(d, 65, -72, 18, 18, 0.7); }
  }

  { const g = at("alojamento");
    block(g, 22, 10, 2, 0xf6e7c1, 0x8e5a3c); sign(g,"Alojamento",0,3.4,5.4,5); beds(g,6,2,3,3.5,0x5b8bd0);
  }

  { const g = at("educacao");
    block(g, 18, 12, 2, 0xfbf1dd, 0x3d8b5a); sign(g,"Centro de Visitantes",0,6,6.4,8);
    for(let i=0;i<4;i++) for(let k=0;k<6;k++) box(g,1,0.6,0.8,0x8c5a32,-6+k*2.4,0,-3+i*2);
    for(const x of [-5,0,5]) person(x, 9, 0xe67e22, g);
  }

  { const g = at("usina");
    flat(g, 34, 28, 0xb9b4a4);
    for(let r=0;r<6;r++) for(let c=0;c<8;c++){ const x=-14+c*4, z=-11+r*4.4; box(g,0.2,0.9,0.2,0x555555,x,0,z); box(g,3.6,0.14,2.6,0x1b2a4a,x,1,z).rotation.x=0.4; }
  }

  { const g = at("frota");
    flat(g, 30, 18, 0x9c9c94);
    const s = group(0,-5,g); s.position.y = s.userData.y = 4; box(s,28,0.3,7,0x2f6b3c); roofs.push(s);
    for(const x of [-13.5,-4.5,4.5,13.5]) for(const z of [-8,-2]) box(g,0.3,4,0.3,0x6d7a80,x,0,z);
    for(const x of [-9,-3,3,9]) ambulance(g,x,-5);
    const t = group(9,4,g); box(t,3,2.4,6,0xa97c50,0,0.7,-1); box(t,3,2.2,2.2,0xc0392b,0,0.7,3.4);
    for(const a of [-1.5,1.5]) for(const b of [-3,0,3.4]) cyl(t,0.65,0.65,0.5,0x222222,a,0.05,b).rotation.z = Math.PI/2;
  }

  // árvores e iluminação
  for(let x=-90;x<=90;x+=9){ tree(x,-92,1.2); if(Math.abs(x)>16) tree(x,91,1,0x4f9d4a); }
  for(let z=-80;z<=80;z+=10){ tree(-92,z,1.2); tree(92,z,1.1,0x5aa24f); }
  [[-9,14],[9,14],[-31,-12],[31,6],[-13,24],[8,40],[-8,40],[33,-12]].forEach(p => tree(p[0],p[1],0.8));
  [[-4,90],[4,78],[-4,66],[4,55],[-48,30],[-48,-20],[48,30],[48,-20],[-20,-52],[20,-52],[-3,45],[3,34],[-3,24],[10,24],[-14,20],[-30,20],[10,8],[30,20],[-10,-15],[22,-17]].forEach(p => lamp(p[0],p[1]));
  [-16,16].forEach(x => { const l = new THREE.PointLight(0xffc46b, 0, 45); l.position.set(x,7,12); scene.add(l); lamps.push(l); });

  /* ----- Câmera, seleção e botões ----- */
  const HOME = {target:new THREE.Vector3(0,0,4), dir:new THREE.Vector3(0.3,0.85,1).normalize(), dist:235};
  let flight = null;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function flyTo(target, dist, dir){
    // telas estreitas precisam de mais distância
    const d = dist * Math.max(1, 1.25 / camera.aspect);
    const pos = target.clone().addScaledVector(dir, Math.min(d, controls.maxDistance));
    if(reduceMotion){ camera.position.copy(pos); controls.target.copy(target); return; }
    flight = {t:0, p0:camera.position.clone(), t0:controls.target.clone(), p1:pos, t1:target};
  }
  focusArea = a => {
    if(!a) return;
    const dir = new THREE.Vector3(0.25, 0.8, 0.9).normalize();
    flyTo(new THREE.Vector3(a.x, 1.5, a.z), a.r*3.6, dir);
  };
  const goHome = () => flyTo(HOME.target.clone(), HOME.dist, HOME.dir);
  controls.addEventListener("start", () => { flight = null; stopTour(); });
  $("btnHome").onclick = () => { stopTour(); select(null); goHome(); };

  const toggle = (id, fn) => $(id).onclick = () => {
    const on = $(id).getAttribute("aria-pressed") !== "true";
    $(id).setAttribute("aria-pressed", on); fn(on);
  };
  let roofOpen = false, showLabels = true;
  toggle("btnRoof", on => roofOpen = on);
  toggle("btnLabels", on => { showLabels = on; $("labels").hidden = !on; });
  toggle("btnNight", night => {
    const sky = night ? 0x0d1b36 : 0xbfe3f5;
    scene.background.set(sky); scene.fog.color.set(sky);
    hemi.intensity = night ? 0.28 : 0.75;
    sun.intensity = night ? 0.18 : 0.75;
    sun.color.set(night ? 0x8fa8ff : 0xfff1d6);
    lamps.forEach(l => l.isLight ? l.intensity = night ? 0.9 : 0 : l.emissive.set(night ? 0xffd66b : 0x000000));
    windows.forEach(w => w.emissive.set(night ? 0xb98a2e : 0x000000));
  });

  // clique no modelo (ignora arrastar)
  const ray = new THREE.Raycaster(), mouse = new THREE.Vector2();
  let down = null;
  renderer.domElement.addEventListener("pointerdown", e => down = [e.clientX, e.clientY]);
  renderer.domElement.addEventListener("pointerup", e => {
    if(!down || Math.hypot(e.clientX-down[0], e.clientY-down[1]) > 6) return;
    const r = renderer.domElement.getBoundingClientRect();
    mouse.set((e.clientX-r.left)/r.width*2-1, -(e.clientY-r.top)/r.height*2+1);
    ray.setFromCamera(mouse, camera);
    const hit = ray.intersectObjects(scene.children, true)[0];
    if(!hit) return;
    let o = hit.object;
    while(o && !o.userData.area) o = o.parent;
    // animais soltos ficam fora dos grupos: usa a área mais próxima do ponto
    const area = o ? o.userData.area : AREAS.find(a => Math.hypot(hit.point.x-a.x, hit.point.z-a.z) < a.r);
    if(area){ stopTour(); select(area); }
  });

  const labels = AREAS.map(a => {
    const el = document.createElement("span");
    el.className = "label"; el.textContent = `${a.icon} ${a.name}`;
    $("labels").appendChild(el);
    return {el, pos:new THREE.Vector3(a.x, a.h, a.z)};
  });

  let w = 0, h = 0;
  new ResizeObserver(() => {
    w = stage.clientWidth; h = stage.clientHeight;
    if(!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w/h; camera.updateProjectionMatrix();
  }).observe(stage);

  w = stage.clientWidth; h = stage.clientHeight;
  camera.aspect = w/h; camera.updateProjectionMatrix(); renderer.setSize(w, h, false);
  controls.target.copy(HOME.target);
  camera.position.copy(HOME.target).addScaledVector(HOME.dir, Math.min(HOME.dist*Math.max(1, 1.25/camera.aspect), controls.maxDistance));

  const clock = new THREE.Clock(), v = new THREE.Vector3();
  renderer.setAnimationLoop(() => {
    const dt = Math.min(clock.getDelta(), 0.05);

    for(const a of walkers){
      a.t += dt;
      let moving = false;
      if(a.wait > 0) a.wait -= dt;
      else{
        const dx = a.target.x - a.obj.position.x, dz = a.target.z - a.obj.position.z, dist = Math.hypot(dx,dz);
        if(dist < 0.15){ a.target = a.pick(); a.wait = 1 + Math.random()*4; }
        else{
          const step = Math.min(dist, a.speed*dt);
          a.obj.position.x += dx/dist*step; a.obj.position.z += dz/dist*step;
          a.obj.rotation.y = Math.atan2(dx,dz);
          moving = true;
        }
      }
      const u = a.obj.userData;
      u.legs.forEach(l => l.piv.rotation.x = moving ? Math.sin(a.t*a.speed*7)*0.45*l.phase : 0);
      if(u.tail) u.tail.rotation.y = Math.sin(a.t*5)*0.3;
    }

    for(const r of roofs){
      const goal = r.userData.y + (roofOpen ? 9 : 0);
      r.position.y += (goal - r.position.y) * Math.min(1, dt*6);
      r.visible = !(roofOpen && r.position.y > goal - 0.5);
    }

    if(flight){
      flight.t = Math.min(1, flight.t + dt/1.2);
      const k = flight.t*flight.t*(3-2*flight.t);
      camera.position.lerpVectors(flight.p0, flight.p1, k);
      controls.target.lerpVectors(flight.t0, flight.t1, k);
      if(flight.t === 1) flight = null;
    }
    controls.update();
    renderer.render(scene, camera);

    if(showLabels){
      // em telas estreitas, mostra só o nome do local escolhido quando está longe
      const crowded = w < 600 && camera.position.distanceTo(controls.target) > 140;
      const placed = [];
      // o local escolhido tem prioridade; nomes que se sobrepõem ficam ocultos
      const order = labels.map((_,i) => i).sort((a,b) => (AREAS[b]===selected) - (AREAS[a]===selected));
      order.forEach(i => {
        const l = labels[i];
        v.copy(l.pos).project(camera);
        const vis = v.z < 1 && Math.abs(v.x) < 1 && Math.abs(v.y) < 1 && (!crowded || selected === AREAS[i]);
        const x = (v.x+1)/2*w, y = (1-v.y)/2*h;
        const half = (l.width || (l.width = l.el.offsetWidth) || 120)/2;
        const free = vis && !placed.some(p => Math.abs(p.x-x) < p.half+half && Math.abs(p.y-y) < 22);
        l.el.style.visibility = free ? "visible" : "hidden";
        if(free){ placed.push({x,y,half}); l.el.style.transform = `translate(-50%,-100%) translate(${x}px,${y}px)`; }
      });
    }
  });
}

try{
  init3D();
}catch(err){
  console.error(err);
  $("fallback").hidden = false;
  document.querySelector(".controls").hidden = true;
}
