import {
    CanvasTexture,
    Color,
    DoubleSide,
    Group,
    LinearMipmapLinearFilter,
    Mesh,
    MeshBasicMaterial,
    NoColorSpace,
    PerspectiveCamera,
    PlaneGeometry,
    RepeatWrapping,
    Scene,
    ShaderMaterial,
    Shape,
    ShapeGeometry,
    Texture,
    TextureLoader,
    Vector2,
    Vector3,
    WebGLRenderer,
} from "three";

// Kode yang "dicetak" di kain layar
const KODE = `import { website, aplikasi } from "codevela";

type Kebutuhan = {
  bisnis: string;
  fitur: string[];
  deadline: Date;
};

export async function wujudkan(ide: Kebutuhan) {
  const rancangan = await konsultasi(ide);
  const estimasi = hitung(rancangan.fitur);

  if (!estimasi.disetujui) {
    return diskusikan(rancangan);
  }

  for (const fitur of rancangan.fitur) {
    await bangun(fitur);
    await uji(fitur);
    kabari(ide.bisnis, fitur);
  }

  return serahTerima({
    website: website(rancangan),
    aplikasi: aplikasi(rancangan),
    sourceCode: "lengkap",
    garansi: true,
  });
}

const layanan = [
  "company profile",
  "sistem informasi",
  "aplikasi mobile",
  "tugas kuliah",
];

layanan.map((jenis) => render(jenis));`;

const KATA_KUNCI = /^(import|from|type|export|async|function|const|await|if|return|for|of|true)$/;

function buatTeksturKode(font: string) {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 2048;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, 1024, 2048);
    ctx.font = `500 31px ${font}`;
    ctx.textBaseline = "top";
    const lebarHuruf = ctx.measureText("M").width;
    const baris = KODE.split("\n");
    const tinggi = 2048 / baris.length;

    baris.forEach((teks, i) => {
        let x = 34;
        // Kata kunci paling terang, string sedang, tanda baca paling redup
        for (const token of teks.match(/"[^"]*"|\w+|\s+|[^\w\s]/g) ?? []) {
            ctx.fillStyle = KATA_KUNCI.test(token)
                ? "#fff"
                : token.startsWith('"')
                    ? "#a6a6a6"
                    : /^\w/.test(token)
                        ? "#cfcfcf"
                        : "#7d7d7d";
            ctx.fillText(token, x, i * tinggi + 10);
            x += token.length * lebarHuruf;
        }
    });

    const tekstur = new CanvasTexture(canvas);
    tekstur.wrapS = tekstur.wrapT = RepeatWrapping;
    tekstur.colorSpace = NoColorSpace;
    tekstur.minFilter = LinearMipmapLinearFilter;
    return tekstur;
}

const VERTEX = /* glsl */ `
uniform float uTime, uMorph, uHoist, uWind, uPush, uDir, uRoach, uBelly;
uniform vec2 uSizeA, uSizeB, uPointer;
uniform vec3 uOriginA, uOriginB;
varying vec2 vUv;
varying vec2 vCloth;
varying vec3 vNormalW;
varying vec3 vPosW;

// Posisi satu titik kain: segitiga layar yang membentang jadi persegi panjang
vec3 kain(vec2 p) {
  float tepi = (1.0 - p.y) + uRoach * sin(3.14159 * p.y) + 0.035 * p.y;
  float lebar = mix(tepi, 1.0, uMorph);
  vec2 ukuran = mix(uSizeA, uSizeB, uMorph);
  float naik = mix(uHoist, 1.0, uMorph);
  vec3 q = vec3(uDir * p.x * lebar * ukuran.x, p.y * ukuran.y * naik, 0.0);
  float bebas = 1.0 - uMorph;

  // Perut layar yang terisi angin
  q.z += uBelly * bebas * sin(3.14159 * pow(p.x, 0.75)) * sin(3.14159 * pow(p.y * 0.94 + 0.03, 0.7)) * (0.82 + 0.18 * sin(uTime * 0.7));

  // Riak, makin kuat di tepi yang lepas
  float lepas = p.x * p.x * bebas * uWind;
  q.z += lepas * (0.15 * sin(p.y * 7.0 + p.x * 3.0 - uTime * 1.9) + 0.06 * sin(p.y * 15.0 - p.x * 6.0 - uTime * 3.1));
  q.z += bebas * 0.035 * sin((p.x * 1.4 + p.y) * 13.0 - uTime * 1.3);
  q.x += uDir * lepas * 0.05 * sin(p.y * 9.0 - uTime * 2.4);

  q += mix(uOriginA, uOriginB, uMorph);

  // Dorongan angin dari kursor
  float jarak = distance(q.xy, uPointer);
  float pengaruh = exp(-jarak * jarak * 1.1) * mix(1.0, 0.12, uMorph);
  q.z += uPush * pengaruh * (0.42 + 0.16 * sin(jarak * 7.0 - uTime * 6.0));
  return q;
}

void main() {
  float e = 0.006;
  vec3 p = kain(uv);
  vec2 sx = vec2(uv.x > 0.5 ? -e : e, 0.0);
  vec2 sy = vec2(0.0, uv.y > 0.5 ? -e : e);
  vec3 tx = (kain(uv + sx) - p) * sign(sx.x);
  vec3 ty = (kain(uv + sy) - p) * sign(sy.y);
  vec3 n = normalize(cross(tx, ty) + vec3(0.0, 0.0, 1e-7)) * uDir;
  vUv = uv;
  vCloth = vec2(uv.x * mix((1.0 - uv.y), 1.0, uMorph) * mix(uSizeA.x, uSizeB.x, uMorph), uv.y * mix(uSizeA.y, uSizeB.y, uMorph));
  vNormalW = normalize(mat3(modelMatrix) * n);
  vec4 w = modelMatrix * vec4(p, 1.0);
  vPosW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`;

const FRAGMENT = /* glsl */ `
uniform sampler2D uCode, uImage;
uniform float uReveal, uHasImage, uMorph, uDir;
uniform vec2 uSizeA;
varying vec2 vUv;
varying vec2 vCloth;
varying vec3 vNormalW;
varying vec3 vPosW;

void main() {
  vec3 V = normalize(cameraPosition - vPosW);
  vec3 N = normalize(vNormalW);
  if (dot(N, V) < 0.0) N = -N;
  vec3 L = normalize(vec3(-0.55, 0.6, 0.75));
  vec3 L2 = normalize(vec3(0.9, -0.1, 0.45));
  float nh = max(dot(N, normalize(L + V)), 0.0);
  float nh2 = max(dot(N, normalize(L2 + V)), 0.0);
  float nl = max(dot(N, L), 0.0);

  // Sutra hitam: dasar gelap, kilau lebar, lalu sorotan sempit
  float kilau = 0.30 * pow(nh, 5.0) + 0.34 * pow(nh, 26.0) + 0.16 * pow(nh2, 14.0);
  float rim = 0.20 * pow(1.0 - max(dot(N, V), 0.0), 3.0);
  float serat = 0.985 + 0.015 * sin(vCloth.y * 420.0);
  float g = (0.035 + 0.05 * nl + kilau + rim) * serat;

  // Jahitan antarpanel kain
  float panel = abs(fract(vUv.y * 6.0 + vUv.x * 0.35) - 0.5);
  float jahit = smoothstep(0.488, 0.497, panel) * (1.0 - uMorph);
  g = mix(g, g * 0.45, jahit);

  // Layar depan memakai potongan kode yang lain supaya tidak kembar
  vec2 codeUv = uDir > 0.0 ? vCloth : vec2(uSizeA.x - vCloth.x - 0.1, vCloth.y + 2.15);
  codeUv /= vec2(2.9, 5.8);
  float kode = texture2D(uCode, codeUv).r;
  float cahaya = 0.34 + 0.5 * nl + 0.9 * kilau;
  vec3 warna = mix(vec3(g), vec3(0.97) * min(cahaya, 1.0), kode * 0.92);

  float alpha = 1.0;
  // Layar depan terbentang ke kiri, jadi sumbu x gambar dibalik
  vec2 imgUv = uDir > 0.0 ? vUv : vec2(1.0 - vUv.x, vUv.y);
  vec4 gambar = texture2D(uImage, imgUv);
  float sapuan = smoothstep(0.0, 0.16, uReveal * 1.16 - (1.0 - vUv.y)) * uHasImage;
  warna = mix(warna, gambar.rgb, sapuan);
  alpha = mix(1.0, gambar.a, sapuan);
  if (alpha < 0.02) discard;
  gl_FragColor = vec4(warna, alpha);
}`;

// Laut bergaya ukiran: garis-garis tipis yang bergelombang
const LAUT_VERTEX = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const LAUT_FRAGMENT = /* glsl */ `
uniform float uTime, uFade, uAspect;
varying vec2 vUv;
void main() {
  float y = vUv.y;
  float x = vUv.x * uAspect;
  float dekat = 1.0 - y;
  float gelombang = 0.020 * sin(x * 5.0 + uTime * 0.7 + y * 9.0) + 0.012 * sin(x * 11.0 - uTime * 0.9 + y * 21.0);
  float s = pow(clamp(y + gelombang * (0.5 + dekat), 0.0, 1.2), 0.7) * 17.0;
  float d = abs(fract(s) - 0.5);
  float lebar = fwidth(s);
  float tebal = 0.05 + 0.05 * sin(x * 3.0 - uTime * 0.5 + floor(s) * 1.7);
  float garis = 1.0 - smoothstep(tebal, tebal + lebar * 1.2, d);
  float tepi = smoothstep(0.0, 0.10, y) * smoothstep(1.0, 0.86, y) * smoothstep(0.0, 0.22, vUv.x) * smoothstep(1.0, 0.86, vUv.x);
  gl_FragColor = vec4(vec3(0.04), garis * tepi * uFade * 0.8);
}`;

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const halus = (n: number) => n * n * (3 - 2 * n);
const rentang = (n: number, a: number, b: number) => halus(clamp01((n - a) / (b - a)));
const campur = (a: number, b: number, t: number) => a + (b - a) * t;

export type SailSceneOptions = {
    wadah: HTMLElement;
    // Section pembungkus, dipakai menghitung progres scroll
    section: HTMLElement;
    // Teks hero; di layar sempit perahu ditaruh tepat di bawahnya
    teks: HTMLElement;
    fontMono: string;
    diam: boolean;
    onSiap: () => void;
};

export function buatSailScene({ wadah, section, teks, fontMono, diam, onSiap }: SailSceneOptions) {
    const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setClearColor(new Color(0xffffff), 0);
    const kanvas = renderer.domElement;
    kanvas.style.cssText = "display:block;width:100%;height:100%";
    wadah.appendChild(kanvas);

    const scene = new Scene();
    const kamera = new PerspectiveCamera(30, 1, 0.1, 60);
    kamera.position.set(0, 0, 12);
    const TINGGI = 2 * 12 * Math.tan((15 * Math.PI) / 180);

    const kapal = new Group();
    scene.add(kapal);

    const teksturKode = buatTeksturKode(fontMono);
    teksturKode.anisotropy = renderer.capabilities.getMaxAnisotropy();
    const kosong = new Texture();
    const penunjuk = new Vector2(99, 99);

    const geometri = new PlaneGeometry(1, 1, 110, 110);
    const buatLayar = (arah: 1 | -1, roach: number, perut: number) => {
        const material = new ShaderMaterial({
            vertexShader: VERTEX,
            fragmentShader: FRAGMENT,
            side: DoubleSide,
            transparent: true,
            uniforms: {
                uTime: { value: 0 },
                uMorph: { value: 0 },
                uHoist: { value: diam ? 1 : 0.02 },
                uWind: { value: 1 },
                uPush: { value: 0 },
                uDir: { value: arah },
                uRoach: { value: roach },
                uBelly: { value: perut },
                uSizeA: { value: new Vector2() },
                uSizeB: { value: new Vector2() },
                uOriginA: { value: new Vector3() },
                uOriginB: { value: new Vector3() },
                uPointer: { value: penunjuk },
                uCode: { value: teksturKode },
                uImage: { value: kosong },
                uReveal: { value: 0 },
                uHasImage: { value: 0 },
            },
        });
        const mesh = new Mesh(geometri, material);
        mesh.frustumCulled = false;
        kapal.add(mesh);
        return { mesh, u: material.uniforms };
    };

    const utama = buatLayar(1, 0.13, 0.75);
    const depan = buatLayar(-1, -0.05, 0.55);
    depan.mesh.renderOrder = 2;

    // Tiang, bom, dan lambung
    const hitam = new MeshBasicMaterial({ color: 0x0b0b0b, transparent: true });
    const badan = new Group();
    const kotak = new PlaneGeometry(1, 1);
    const tiang = new Mesh(kotak, hitam);
    tiang.scale.set(0.026, 5.0, 1);
    tiang.position.set(-0.05, 2.2, -0.02);
    const bom = new Mesh(kotak, hitam);
    bom.scale.set(2.7, 0.026, 1);
    bom.position.set(1.3, -0.06, -0.02);
    const bentuk = new Shape();
    bentuk.moveTo(-2.45, -0.2);
    bentuk.quadraticCurveTo(0.2, -0.36, 2.8, -0.24);
    bentuk.quadraticCurveTo(2.6, -0.54, 1.5, -0.6);
    bentuk.quadraticCurveTo(-0.9, -0.66, -2.45, -0.2);
    const lambung = new Mesh(new ShapeGeometry(bentuk, 40), hitam);
    badan.add(tiang, bom, lambung);
    kapal.add(badan);

    const materialLaut = new ShaderMaterial({
        vertexShader: LAUT_VERTEX,
        fragmentShader: LAUT_FRAGMENT,
        transparent: true,
        depthWrite: false,
        depthTest: false,
        uniforms: { uTime: { value: 0 }, uFade: { value: 1 }, uAspect: { value: 1 } },
    });
    const laut = new Mesh(kotak, materialLaut);
    laut.renderOrder = 3;
    scene.add(laut);

    const buang: { dispose: () => void }[] = [teksturKode, kosong, geometri, kotak, lambung.geometry, hitam, materialLaut];
    let dibuang = false;

    // Mockup dimuat setelah bingkai pertama tampil
    const muatGambar = () => {
        const pemuat = new TextureLoader();
        const pasang = (src: string, layar: typeof utama) =>
            pemuat.load(src, (t) => {
                t.colorSpace = NoColorSpace;
                t.minFilter = LinearMipmapLinearFilter;
                t.anisotropy = renderer.capabilities.getMaxAnisotropy();
                buang.push(t);
                if (dibuang) return t.dispose();
                layar.u.uImage.value = t;
                layar.u.uHasImage.value = 1;
            });
        pasang("/hero/website.webp", utama);
        pasang("/hero/aplikasi.webp", depan);
    };

    let skala = 1;
    let awalX = 0;
    let awalY = 0;
    let lebarDunia = 1;
    let bertumpuk = false;

    const aturUkuran = () => {
        const w = wadah.clientWidth || 1;
        const h = wadah.clientHeight || 1;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, w < 768 ? 1.5 : 1.75));
        renderer.setSize(w, h, false);
        kamera.aspect = w / h;
        kamera.updateProjectionMatrix();
        lebarDunia = TINGGI * kamera.aspect;
        // Sama dengan breakpoint lg di CSS; lebar wadah tidak dipakai karena sudah dikurangi scrollbar
        bertumpuk = !window.matchMedia("(min-width: 64rem)").matches;

        // Ruang kosong di bawah teks, supaya perahu tidak pernah tertutup tulisan
        const ruang = Math.max(((h - teks.offsetTop - teks.offsetHeight - 12) / h) * TINGGI, 0.6);
        skala = bertumpuk ? Math.min((lebarDunia * 0.86) / 4.9, ruang / 6.35, 0.8) : Math.min((lebarDunia * 0.46) / 5.2, 0.96);
        awalX = bertumpuk ? -0.2 * skala : lebarDunia * 0.215;
        awalY = bertumpuk ? -TINGGI / 2 + 1.5 * skala : -1.85;

        utama.u.uSizeA.value.set(2.6, 4.55);
        utama.u.uOriginA.value.set(0.02, 0, 0);
        depan.u.uSizeA.value.set(1.95, 3.85);
        depan.u.uOriginA.value.set(-0.16, 0.1, 0.12);

        // Ukuran akhir dihitung di ruang dunia; grup kembali ke skala 1 saat membentang
        const rasio = 1600 / 1000;
        const lebarJendela = bertumpuk ? Math.min(lebarDunia * 0.9, TINGGI * 0.36 * rasio) : Math.min(lebarDunia * 0.62, TINGGI * 0.6 * rasio);
        const tinggiJendela = lebarJendela / rasio;
        const tinggiHp = bertumpuk ? Math.min(TINGGI * 0.28, lebarDunia * 0.95) : tinggiJendela * 0.84;
        const lebarHp = tinggiHp * (780 / 1600);
        // HP hanya menyentuh tepi kosong website, jadi tidak ada isi yang terpotong
        const celah = 0.1;
        const tumpang = lebarJendela * 0.022;
        const kiri = -(lebarJendela + lebarHp - tumpang) / 2;
        const geserY = bertumpuk ? 0.36 + (tinggiHp + celah) / 2 : 0.4;
        utama.u.uSizeB.value.set(lebarJendela, tinggiJendela);
        utama.u.uOriginB.value.set(bertumpuk ? -lebarJendela / 2 : kiri + lebarHp - tumpang, -tinggiJendela / 2 + geserY, 0);
        depan.u.uSizeB.value.set(lebarHp, tinggiHp);
        depan.u.uOriginB.value.set(
            bertumpuk ? lebarHp / 2 : kiri + lebarHp,
            bertumpuk ? -tinggiJendela / 2 + geserY - celah - tinggiHp : -tinggiJendela / 2 + geserY - tinggiHp * 0.14,
            0.5,
        );

        laut.scale.set(lebarDunia * (bertumpuk ? 1.1 : 0.72), bertumpuk ? 1.15 * skala : 1.3, 1);
        laut.position.set(bertumpuk ? 0 : lebarDunia * 0.17, bertumpuk ? -TINGGI / 2 + 0.55 * skala : awalY - 1.02, bertumpuk ? 0.2 : 0.6);
        materialLaut.uniforms.uAspect.value = laut.scale.x / laut.scale.y / 2.2;
        if (diam) gambarBingkai(2.2);
    };

    // Kursor
    const sasaran = new Vector2(99, 99);
    const geser = new Vector2();
    const geserHalus = new Vector2();
    let dorong = 0;
    let dorongSasaran = 0;
    let hembus = 0;
    const gerak = (e: PointerEvent) => {
        const r = wadah.getBoundingClientRect();
        const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
        const ny = -(((e.clientY - r.top) / r.height) * 2 - 1);
        geser.set(nx, ny);
        sasaran.set((nx * lebarDunia) / 2, (ny * TINGGI) / 2);
        dorongSasaran = 1;
        hembus = Math.min(hembus + Math.hypot(e.movementX, e.movementY) * 0.004, 1.2);
    };
    const pergi = () => {
        dorongSasaran = 0;
    };
    const tekan = () => {
        hembus = 1.8;
    };

    let progres = 0;
    let naik = 0;
    let waktu = 0;
    let dijeda = false;

    function gambarBingkai(t: number) {
        const m = diam ? 0 : rentang(progres, 0.15, 0.62);
        const buka = diam ? 0 : rentang(progres, 0.46, 0.78);
        const s = campur(skala, 1, m);
        const goyang = Math.sin(t * 0.6) * (1 - m);

        kapal.scale.setScalar(s);
        kapal.position.set(campur(awalX, 0, m), campur(awalY, 0, m) + goyang * 0.035, 0);
        kapal.rotation.set(
            -geserHalus.y * 0.04,
            campur(-0.34, 0, m) + geserHalus.x * campur(0.12, 0.07, m),
            goyang * 0.014,
        );

        // Kursor diubah ke koordinat lokal kapal
        penunjuk.set((sasaran.x - kapal.position.x) / s, (sasaran.y - kapal.position.y) / s);

        const hoist = diam ? 1 : 1 - Math.pow(1 - clamp01(naik), 4);
        for (const layar of [utama, depan]) {
            layar.u.uTime.value = t;
            layar.u.uMorph.value = m;
            layar.u.uHoist.value = Math.max(hoist, 0.02);
            layar.u.uWind.value = 1 + hembus;
            layar.u.uPush.value = dorong;
            layar.u.uReveal.value = buka;
        }

        const sisa = 1 - rentang(progres, 0.1, 0.36);
        hitam.opacity = sisa;
        badan.visible = sisa > 0.01;
        badan.position.y = -(1 - sisa) * 0.8;
        materialLaut.uniforms.uTime.value = t;
        materialLaut.uniforms.uFade.value = sisa * clamp01(hoist * 1.4);
        laut.visible = sisa > 0.01;
        renderer.render(scene, kamera);
    }

    let rafId = 0;
    let terakhir = 0;
    let terlihat = true;
    const putar = (kini: number) => {
        rafId = requestAnimationFrame(putar);
        const dt = Math.min((kini - terakhir) / 1000, 0.05);
        terakhir = kini;
        const r = section.getBoundingClientRect();
        const jarak = r.height - window.innerHeight;
        const p = jarak > 0 ? clamp01(-r.top / jarak) : 0;
        progres += (p - progres) * (1 - Math.exp(-dt * 9));
        // Saat dijeda kain diam, tetapi transisi scroll tetap berjalan
        if (dijeda) {
            hembus = 0;
            dorongSasaran = 0;
        } else {
            waktu += dt * (1 + hembus * 0.5);
        }
        naik += dt / 2.1;
        hembus *= Math.exp(-dt * 1.4);
        dorong += (dorongSasaran - dorong) * (1 - Math.exp(-dt * 4));
        geserHalus.lerp(geser, 1 - Math.exp(-dt * 3.5));
        gambarBingkai(waktu);
    };
    const jalan = () => {
        cancelAnimationFrame(rafId);
        if (diam || !terlihat) return;
        terakhir = performance.now();
        rafId = requestAnimationFrame(putar);
    };

    const pengamatUkuran = new ResizeObserver(aturUkuran);
    pengamatUkuran.observe(wadah);
    pengamatUkuran.observe(teks);
    // Berhenti menggambar saat hero tidak terlihat supaya hemat baterai
    const pengamatLayar = new IntersectionObserver(([entri]) => {
        terlihat = entri.isIntersecting;
        jalan();
    });
    pengamatLayar.observe(section);

    if (!diam) {
        section.addEventListener("pointermove", gerak, { passive: true });
        section.addEventListener("pointerleave", pergi);
        section.addEventListener("pointerdown", tekan, { passive: true });
        muatGambar();
    }
    aturUkuran();
    gambarBingkai(diam ? 2.2 : 0);
    jalan();
    onSiap();

    const hancurkan = () => {
        dibuang = true;
        cancelAnimationFrame(rafId);
        pengamatUkuran.disconnect();
        pengamatLayar.disconnect();
        section.removeEventListener("pointermove", gerak);
        section.removeEventListener("pointerleave", pergi);
        section.removeEventListener("pointerdown", tekan);
        buang.forEach((b) => b.dispose());
        (utama.mesh.material as ShaderMaterial).dispose();
        (depan.mesh.material as ShaderMaterial).dispose();
        renderer.dispose();
        kanvas.remove();
    };

    return {
        hancurkan,
        jeda: (nilai: boolean) => {
            dijeda = nilai;
        },
    };
}
