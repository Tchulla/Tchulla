// ==========================================
// HEART GALAXY
// Parte 1
// ==========================================

// ======================
// SCENE
// ======================

const scene = new THREE.Scene();

scene.background = new THREE.Color(0x000000);

// ======================
// CAMERA
// ======================

const camera = new THREE.PerspectiveCamera(

60,

window.innerWidth/window.innerHeight,

0.1,

2000

);

camera.position.set(0,0,45);

// ======================
// RENDERER
// ======================

const renderer = new THREE.WebGLRenderer({

antialias:true

});

renderer.setClearColor(0x000000, 1);

renderer.setSize(

window.innerWidth,

window.innerHeight

);

renderer.setPixelRatio(

window.devicePixelRatio

);

document.body.appendChild(

renderer.domElement

);

// ======================
// CONTROLS
// ======================

const controls = new THREE.OrbitControls(

camera,

renderer.domElement

);

controls.enableDamping = true;

controls.dampingFactor = 0.08;

controls.minDistance = 20;

controls.maxDistance = 120;

// ======================
// LIGHTS
// ======================

const ambient = new THREE.AmbientLight(

0xffffff,

0.8

);

scene.add(ambient);

const light = new THREE.PointLight(

0xffffff,

2

);

light.position.set(

20,

20,

20

);

scene.add(light);

// ======================
// STARFIELD
// ======================

const starsGeometry = new THREE.BufferGeometry();

const stars = [];

const STAR_COUNT = 18000;

for(let i=0;i<STAR_COUNT;i++){

stars.push(

(Math.random()-0.5)*800,

(Math.random()-0.5)*800,

(Math.random()-0.5)*800

);

}

starsGeometry.setAttribute(

'position',

new THREE.Float32BufferAttribute(

stars,

3

)

);

const starsMaterial = new THREE.PointsMaterial({

    color: 0xffffff,

    size: 0.45,

    transparent: true,

    opacity: 1.0,

    sizeAttenuation: true

});

const galaxy = new THREE.Points(

starsGeometry,

starsMaterial

);

scene.add(galaxy);

// =====================================
// INSTANCED MESH (TESTE)
// =====================================

scene.background = new THREE.Color(0x000000);

let heart;
let offsets = [];
let sphereMaterial;
let heartTip = new THREE.Vector3();
const COUNT = 20000;

function createHeart(){

 offsets = [];

 const sphereGeometry = new THREE.SphereGeometry(0.22, 8, 8);

 const heartPoints = [];

 sphereMaterial = new THREE.MeshPhysicalMaterial({

    color: 0xff0000,

    emissive: 0xcc0000,

    emissiveIntensity: 0.55,

    roughness: 0.22,

    metalness: 0.08,

    clearcoat: 0.55,

    clearcoatRoughness: 0.12,

    reflectivity: 0.35

});

heart = new THREE.InstancedMesh(

    sphereGeometry,

    sphereMaterial,

    COUNT

);

offsets = [];
const dummy = new THREE.Object3D();

const HEART_SCALE = 1.3 ;

for (let i = 0; i < COUNT; i++) {

// ===============================
// Ângulos
// ===============================

    const theta = Math.random() * Math.PI * 2;

    const phi = Math.random() * Math.PI;

// ===============================
// Curva do coração
// ===============================

    const hx =
     16 * Math.pow(Math.sin(theta),3);

    const hy =
     13 * Math.cos(theta)
     -5 * Math.cos(theta*2)
     -2 * Math.cos(theta*3)
     -Math.cos(theta*4);

// ===============================
// Distribuição das partículas
// ===============================

    let fill;

const r = Math.random();

if (r < 0.90) {

    // 90% das partículas praticamente na casca
    fill = 0.965 + Math.random() * 0.035;

} else if (r < 0.985) {

    // camada intermediária
    fill = 0.75 + Math.random() * 0.18;

} else {

    // apenas 1,5% no centro
    fill = Math.random() * 0.45;

}

    const x2d = hx * fill;

    const y2d = hy * fill;

// ===============================
// VOLUME 3D
// ===============================

// Quanto mais perto da casca,
// menor a espessura.

    const shell = Math.pow(1 - fill, 0.55);

// direção aleatória em torno do coração

    const a = Math.random() * Math.PI * 2;

    const b = Math.acos(2 * Math.random() - 1);

// raio da espessura

    const radius = shell * 2.7;

// deslocamento tridimensional

    const dx =
     Math.cos(a) *
     Math.sin(b) *
     radius;

    const dy =
     Math.sin(a) *
     Math.sin(b) *
     radius;

    const dz =
     Math.cos(b) *
     radius;

// posição final

    let x = x2d + dx;

let y = y2d + dy;

// Quanto mais longe do centro, menor a profundidade.
// Isso cria uma frente e traseira arredondadas.
const edge = Math.min(1, Math.sqrt(x2d * x2d + y2d * y2d) / 18);

let z =
dz * (1.0 - edge * 0.45);

// ===============================
// Irregularidade natural
// ===============================

    const noise = 0.035;

     x += (Math.random()-0.5)*noise;

     y += (Math.random()-0.5)*noise;

    z += (Math.random()-0.5)*noise;

// ===============================
// Escala geral
// ===============================

     dummy.position.set(

     x * HEART_SCALE,

     y * HEART_SCALE,

     z * HEART_SCALE

);

// ===============================
// TAMANHO DAS PARTÍCULAS
// ===============================

const rSize = Math.random();

let particleSize;

if (rSize < 0.70) {

    particleSize = 0.18 + Math.random() * 0.06;

} else if (rSize < 0.95) {

    particleSize = 0.28 + Math.random() * 0.08;

} else {

    particleSize = 0.42 + Math.random() * 0.12;

}

dummy.scale.setScalar(particleSize);

// ===============================
// ATUALIZA MATRIZ
// ===============================

dummy.updateMatrix();

heart.setMatrixAt(i, dummy.matrix);

// ===============================
// SALVA POSIÇÃO ORIGINAL
// ===============================

offsets.push({

    t: Math.random() * Math.PI * 2,

    scale: particleSize,

    x: dummy.position.x,

    y: dummy.position.y,

    z: dummy.position.z

});

}

 heart.instanceMatrix.needsUpdate = true;

 scene.add(heart);

heart.instanceMatrix.needsUpdate = true;

scene.add(heart);

} 

createHeart();

// ======================
// RESIZE
// ======================

window.addEventListener("resize",()=>{

camera.aspect=

window.innerWidth/

window.innerHeight;

camera.updateProjectionMatrix();

renderer.setSize(

window.innerWidth,

window.innerHeight

);

});

// ======================
// LOADING
// ======================

window.onload=()=>{

document.getElementById("loading").style.opacity=0;

setTimeout(()=>{

document.getElementById("loading").style.display="none";

},1000);

}

// ======================
// CLOCK
// ======================

const clock=new THREE.Clock();

// ======================
// ANIMAÇÃO
// ======================
 

function animate() {

    requestAnimationFrame(animate);

    const time = clock.getElapsedTime();

    // Rotação suave
    heart.rotation.y += 0.002;

    heart.updateMatrixWorld(true);



    // Fundo de estrelas
    galaxy.rotation.y += 0.00006;

    galaxy.rotation.z += 0.00002;
    galaxy.rotation.x = Math.sin(time * 0.05) * 0.01;

    const dummy = new THREE.Object3D();

    for (let i = 0; i < COUNT; i++) {

        const p = offsets[i];

        // Cada partícula bate em um tempo diferente
        const pulse =
            1 +
            Math.sin(time * 3.5 + p.t) * 0.03;

        const wave = Math.sin(time * 2 + p.t) * 0.12;

        dummy.position.set(

         p.x * pulse,

         p.y * pulse,

         p.z * pulse + wave

        );

        dummy.scale.setScalar(

            p.scale *
            (0.96 + Math.sin(time * 4 + p.t) * 0.04)

        );

        dummy.updateMatrix();

        heart.setMatrixAt(i, dummy.matrix);

    }

    heart.instanceMatrix.needsUpdate = true; 


    // brilho pulsando
     sphereMaterial.emissiveIntensity =
     1.15 +
     Math.sin(time * 3) * 0.18;

    controls.update();

    renderer.render(scene, camera);

}

animate();
