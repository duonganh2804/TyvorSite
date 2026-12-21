/* TYVOR V1 — Full SolidWorks 3D Assembly Hero (Real tyvor-v1-basic.glb + PBR Materials + 6-Part Zoom) */
(function () {
    'use strict';

    const CHAPTERS = [
        {
            id: 'overview',
            step: '01 / 06',
            tag: 'TYVOR V1 · FULL 3D CAD ASSEMBLY',
            title: 'Aware in Control. 1W ExpressLRS in Your Palm.',
            desc: 'Drag freely to rotate the complete TYVOR V1 SolidWorks 3D assembly 360°. Click directly on any component — or choose a layer below — to separate and zoom in.',
            img: '/assets/tyvor/thumbs/banner-1-overview.jpg',
            showSpecs: true,
            specs: [
                ['RF Core', '1W (1000 mW) ExpressLRS 2.4 GHz'],
                ['Mainboard', 'SaolaLink V1 (60 × 50 mm)'],
                ['Firmware', 'EdgeTX OS (Native)'],
                ['Chassis', '163.6 × 125.6 × 49.6 mm']
            ],
            cam: { x: 0.0, y: 0.14, z: 6.95, lookX: 0.0, lookY: 0.12, lookZ: 0.0 },
            rot: { x: 0.10, y: -0.24 },
            explode: { antenna: 0, faceplate: 0, upperShell: 0, controls: 0, gimbals: 0, rfBoard: 0, pcb: 0, batteries: 0, rear: 0, grips: 0 },
            layerAlpha: { batteries: 0 }
        },
        {
            id: 'antenna',
            step: '02 / 06',
            tag: 'RF MODULE · SL-TX24 1W',
            title: 'Saolatek SL-TX24 1W ELRS RF & SMA Antenna',
            desc: 'In-house designed SL-TX24 2.4 GHz 1W ExpressLRS RF module with ESP Main + ESP Backpack, active cooling fan header, and shielded RF stage feeding the real brass SMA T-antenna.',
            img: '/assets/tyvor/thumbs/banner-2-rf.jpg',
            showSpecs: true,
            specs: [
                ['RF Board', 'SL-TX24 (Designed by Saolatek)'],
                ['TX Output', 'Up to 1W (30 dBm) 2.4 GHz ELRS'],
                ['Architecture', 'ESP Main + ESP Backpack'],
                ['Cooling & RF', 'Active Fan Header · U.FL to SMA']
            ],
            cam: { x: -0.95, y: 0.72, z: 4.15, lookX: 0.0, lookY: 0.65, lookZ: 0.15 },
            rot: { x: 0.08, y: 0.34 },
            explode: { antenna: 0.14, faceplate: 0, upperShell: 0, controls: 0, gimbals: 0, rfBoard: 0.08, pcb: 0, rear: 0, batteries: 0, grips: 0 },
            layerAlpha: { batteries: 0 }
        },
        {
            id: 'controls',
            step: '03 / 06',
            tag: 'SWITCHES, KNOBS & LCD',
            title: '4× Toggles, Dual Rotary Pots & 128×64 LCD',
            desc: 'Real SolidWorks mechanical controls precision-mounted in the front shell: four metal toggle switches, two rotary potentiometers, 4-petal D-pad, ribbed scroll wheel, and backlit OLED.',
            img: '/assets/tyvor/thumbs/banner-3-controls.jpg',
            showSpecs: true,
            specs: [
                ['Switches', '4× Metal Toggle Switches (2/3-Pos)'],
                ['Rotary Pots', '2× Knurled Analog Dials (±21 mm)'],
                ['Display', '128 × 64 OLED (62.8 × 39.6 mm)'],
                ['Navigation', '4-Petal D-Pad + 19.6 mm Scroll Wheel']
            ],
            cam: { x: -0.48, y: 0.08, z: 4.35, lookX: 0.0, lookY: -0.08, lookZ: 0.35 },
            rot: { x: 0.12, y: 0.22 },
            explode: { antenna: 0, faceplate: 0, upperShell: 0, controls: 0.35, gimbals: 0, rfBoard: 0, pcb: 0, batteries: 0, rear: 0, grips: 0 },
            layerAlpha: { batteries: 0 }
        },
        {
            id: 'gimbals',
            step: '04 / 06',
            tag: 'PRECISION INPUT',
            title: 'Dual 4-Bearing Hall-Effect Gimbals',
            desc: 'Real 3D mechanical Hall-effect gimbal assemblies mounted at ±41 mm spacing with quad-bearing suspension and CNC knurled aluminum stick ends.',
            img: '/assets/tyvor/thumbs/banner-4-gimbal.jpg',
            showSpecs: true,
            specs: [
                ['Sensor Type', 'Contactless Hall-Effect Magnetic'],
                ['Cutout Size', 'Ø 37.4 mm · ±41.0 mm Spacing'],
                ['Stick Ends', 'CNC Knurled Aluminum'],
                ['Bearings', '4 Precision Ball Bearings / Gimbal']
            ],
            cam: { x: 0.52, y: 0.06, z: 4.10, lookX: 0.0, lookY: -0.02, lookZ: 0.35 },
            rot: { x: 0.16, y: -0.26 },
            explode: { antenna: 0, faceplate: 0, upperShell: 0, controls: 0, gimbals: 0.35, rfBoard: 0, pcb: 0, batteries: 0, rear: 0, grips: 0 },
            layerAlpha: { batteries: 0 }
        },
        {
            id: 'pcb',
            step: '05 / 06',
            tag: 'CUSTOM VIETNAM SILICON CORE',
            title: 'SaolaLink V1 Mainboard PCB (60 × 50 mm)',
            desc: 'Designed in-house by Saolatek engineers — a compact 60 × 50 mm multi-layer ENIG gold mainboard unifying EdgeTX MCU control, SL-TX24 1W ELRS RF interconnect, USB-C simulator/data, and power regulation.',
            img: '/assets/tyvor/thumbs/banner-5-pcb.jpg',
            showSpecs: true,
            specs: [
                ['Dimensions', '60.0 × 50.0 mm Multi-Layer ENIG'],
                ['RF Link', 'Dedicated SL-TX24 1W Bus'],
                ['Connectivity', 'USB-C Data, Flashing & Sim'],
                ['Architecture', 'EdgeTX Native Hardware Target']
            ],
            cam: { x: -0.95, y: -0.10, z: 3.95, lookX: 0.0, lookY: -0.25, lookZ: 0.0 },
            rot: { x: 0.10, y: 0.38 },
            explode: { antenna: 0, faceplate: 0, upperShell: 0, controls: 0, gimbals: 0, rfBoard: 0.22, pcb: 0, rear: 0, batteries: 0, grips: 0 },
            layerAlpha: { batteries: 0 }
        },
        {
            id: 'rear',
            step: '06 / 06',
            tag: 'POWER CORE & REAR CHASSIS',
            title: 'Dual 18650 Power Core & Molded Rear Shell',
            desc: 'Real injection-molded TYVOR V1 chassis (163.6 × 125.6 × 49.6 mm) with separate contoured orange ergonomic grips, dual 18650 cells (USB-C QC3), SaolaLink V1 mainboard, and SL-TX24 1W RF module.',
            img: '/assets/tyvor/thumbs/banner-6-rear.jpg',
            showSpecs: true,
            specs: [
                ['Chassis', '163.6 × 125.6 × 49.6 mm Molded'],
                ['Battery', '2× 18650 Li-Ion (18 × 65 mm)'],
                ['RF & Main', 'SaolaLink V1 + SL-TX24 1W'],
                ['Rear Grips', 'Contoured Ergonomic Orange Panels']
            ],
            cam: { x: 1.65, y: 0.16, z: 4.85, lookX: 0.0, lookY: -0.10, lookZ: -0.65 },
            rot: { x: 0.12, y: -2.65 },
            explode: { antenna: 0, faceplate: 0, upperShell: 0, controls: 0, gimbals: 0, rfBoard: 0, pcb: 0, rear: -0.15, batteries: -0.62, grips: -1.12 },
            layerAlpha: { batteries: 1 }
        }
    ];

    const EXPLODED_ALL_PRESET = {
        cam: { x: 2.15, y: 0.30, z: 8.65, lookX: 0.0, lookY: 0.04, lookZ: -0.10 },
        rot: { x: 0.13, y: -0.56 },
        // Physical front-to-back assembly order: Faceplate -> Front Shell -> Controls/OLED -> Gimbals -> SL-TX24 RF -> Mainboard PCB -> Rear Shell -> 2S Batteries -> Orange Grips
        explode: { antenna: 0.42, faceplate: 1.65, upperShell: 1.18, controls: 0.80, gimbals: 0.40, rfBoard: 0.08, pcb: -0.32, rear: -0.95, batteries: -1.45, grips: -1.95 },
        layerAlpha: { batteries: 1 }
    };

    const CHAPTERS_VI = [
        {
            pill: 'TỔNG QUAN',
            tag: 'TYVOR V1 · BẢN VẼ LẮP RÁP 3D THẬT',
            title: 'Làm Chủ Điều Khiển. ExpressLRS 1W Trong Lòng Bàn Tay.',
            desc: 'Kéo chuột xoay 360° toàn bộ bản vẽ lắp ráp SolidWorks thật của TYVOR V1 (đủ mặt trước, vỏ khuôn, 2 ốp cam, gimbal, công tắc, con lăn, D-pad & mạch thật). Click trực tiếp từng phần để tách lớp & zoom cận.',
            specs: [
                ['Lõi RF', 'ExpressLRS 2.4 GHz 1W (1000 mW)'],
                ['Bo mạch chính', 'SaolaLink V1 (60 × 50 mm)'],
                ['Hệ điều hành', 'EdgeTX OS (Tích hợp sẵn)'],
                ['Kích thước vỏ', '163.6 × 125.6 × 49.6 mm']
            ]
        },
        {
            pill: 'RF SL-TX24',
            tag: 'MÔ-ĐUN RF · SL-TX24 1W',
            title: 'Mô-đun RF Saolatek SL-TX24 1W & Anten SMA',
            desc: 'Bo mạch RF ExpressLRS 2.4 GHz 1W (SL-TX24) do Saolatek tự thiết kế, tích hợp ESP Main + ESP Backpack, chân điều khiển quạt tản nhiệt chủ động và đầu nối U.FL ra anten SMA đồng nguyên khối.',
            specs: [
                ['Bo mạch RF', 'SL-TX24 (Thiết kế bởi Saolatek)'],
                ['Công suất phát', 'Tối đa 1W (30 dBm) ELRS 2.4 GHz'],
                ['Vi điều khiển', 'ESP Main + ESP Backpack'],
                ['Tản nhiệt & RF', 'Chân quạt FAN +/-/SIG · U.FL ra SMA']
            ]
        },
        {
            pill: 'CÔNG TẮC & LCD',
            tag: 'CÔNG TẮC, NÚM XOAY & MÀN HÌNH',
            title: '4 Công Tắc Gạt, 2 Núm Xoay & LCD 128×64',
            desc: 'Hệ thống điều khiển cơ khí thật lắp khít trên mặt trước: 4 công tắc gạt kim loại, 2 chiết áp xoay vô cấp (±21 mm), cụm D-pad 4 cánh, vòng xoay phẳng 19.6 mm và màn hình OLED 128×64.',
            specs: [
                ['Công tắc', '4 công tắc gạt kim loại (2/3 nấc)'],
                ['Chiết áp', '2 núm xoay analog (±21.0 mm)'],
                ['Màn hình', 'OLED 128 × 64 (62.8 × 39.6 mm)'],
                ['Điều hướng', 'Phím D-pad 4 cánh + Vòng xoay phẳng']
            ]
        },
        {
            pill: 'GIMBAL HALL',
            tag: 'ĐIỀU KHIỂN CHÍNH XÁC',
            title: 'Cặp Gimbal Cảm Biến Hall 4 Bạc Đạn',
            desc: 'Cụm cơ khí Gimbal Hall thật bố trí chuẩn ±41 mm, cảm biến từ trường không tiếp xúc kết hợp cụm treo 4 bạc đạn cơ khí cho độ mượt tuyệt đối và đầu cần nhôm CNC chống trượt.',
            specs: [
                ['Cảm biến', 'Hall từ trường không tiếp xúc'],
                ['Lỗ lắp CAD', 'Ø 37.4 mm · Khoảng cách ±41.0 mm'],
                ['Đầu cần', 'Nhôm CNC tiện nhám'],
                ['Bạc đạn', '4 bạc đạn chính xác / cụm']
            ]
        },
        {
            pill: 'MẠCH PCB',
            tag: 'BO MẠCH THIẾT KẾ TẠI VIỆT NAM',
            title: 'Bo Mạch Chính SaolaLink V1 (60 × 50 mm)',
            desc: 'Thiết kế hoàn toàn bởi đội ngũ kỹ sư Saolatek — bo mạch đa lớp phủ vàng ENIG 60 × 50 mm tích hợp MCU EdgeTX, kết nối trực tiếp mô-đun RF SL-TX24 1W và cổng USB-C nạp firmware.',
            specs: [
                ['Kích thước', '60.0 × 50.0 mm đa lớp mạ vàng'],
                ['Kết nối RF', 'Bus chuyên dụng cho SL-TX24 1W'],
                ['Kết nối', 'USB-C dữ liệu, Flash & Sim'],
                ['Kiến trúc', 'Phần cứng chuẩn EdgeTX']
            ]
        },
        {
            pill: 'PIN & VỎ SAU',
            tag: 'TOÀN CẢNH BUNG LINH KIỆN',
            title: 'Pin Kép 18650 & Vỏ Đúc Khuôn Công Thái Học',
            desc: 'Thân vỏ đúc khuôn chuẩn cơ khí (163.6 × 125.6 × 49.6 mm) kèm 2 mảng ốp tay cầm cam tách rời thật, chứa cặp pin Li-Ion 18650 sạc nhanh USB-C QC3, mạch SaolaLink V1 và mô-đun RF SL-TX24.',
            specs: [
                ['Kích thước vỏ', '163.6 × 125.6 × 49.6 mm đúc khuôn'],
                ['Nguồn pin', '2× 18650 Li-Ion (18 × 65 mm)'],
                ['Lõi điện tử', 'SaolaLink V1 + SL-TX24 1W'],
                ['Ốp tay cầm', '2 ốp cam công thái học tách rời']
            ]
        }
    ];

    function getLang() {
        return (window.TYVOR_LANG || localStorage.getItem('tyvor_lang') || 'en') === 'vi' ? 'vi' : 'en';
    }

    function loadCrispTexture(loader, url) {
        const tex = loader.load(url);
        tex.encoding = THREE.sRGBEncoding;
        tex.anisotropy = 8;
        return tex;
    }

    function createStudioEnvMap(renderer) {
        const pmrem = new THREE.PMREMGenerator(renderer);
        pmrem.compileEquirectangularShader();
        const envScene = new THREE.Scene();
        envScene.background = new THREE.Color(0x0c0f16);

        const addPanel = (color, w, h, x, y, z, rx, ry) => {
            const m = new THREE.Mesh(
                new THREE.PlaneGeometry(w, h),
                new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide })
            );
            m.position.set(x, y, z);
            m.rotation.set(rx, ry, 0);
            envScene.add(m);
        };
        addPanel(0xfffdf8, 22, 14, 0, 12, 5, Math.PI / 2, 0);
        addPanel(0xf5f4f0, 14, 12, 11, 5, 8, 0, -Math.PI / 3.5);
        addPanel(0xd8dde4, 10, 12, -11, 4, 4, 0, Math.PI / 3);
        addPanel(0x475569, 12, 8, 0, -6, -10, 0, 0);

        const rt = pmrem.fromScene(envScene, 0.06);
        pmrem.dispose();
        return rt.texture;
    }

    function applyPlanarFaceUVs(geom) {
        const pos = geom.attributes.position;
        const uvs = new Float32Array(pos.count * 2);
        const minX = -0.0768, spanX = 0.1536;
        const minY = -0.0646, spanY = 0.1156;
        for (let i = 0; i < pos.count; i++) {
            uvs[i * 2] = (pos.getX(i) - minX) / spanX;
            uvs[i * 2 + 1] = (pos.getY(i) - minY) / spanY;
        }
        geom.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));

        // Eliminate CAD triangulation starburst creases around switch/pot holes on the flat front face
        const norm = geom.attributes.normal;
        if (norm) {
            for (let i = 0; i < norm.count; i++) {
                if (norm.getZ(i) > 0.78) {
                    norm.setXYZ(i, 0, 0, 1);
                }
            }
            norm.needsUpdate = true;
        }
    }

    function applyPlanarBoundsUVs(geom) {
        geom.computeBoundingBox();
        const bb = geom.boundingBox;
        const pos = geom.attributes.position;
        const uvs = new Float32Array(pos.count * 2);
        const spanX = Math.max(1e-5, bb.max.x - bb.min.x);
        const spanY = Math.max(1e-5, bb.max.y - bb.min.y);
        for (let i = 0; i < pos.count; i++) {
            uvs[i * 2] = (pos.getX(i) - bb.min.x) / spanX;
            uvs[i * 2 + 1] = (pos.getY(i) - bb.min.y) / spanY;
        }
        geom.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    }

    function buildSolidWorksAssembly(texLoader) {
        const root = new THREE.Group();
        const parts = {
            antenna: new THREE.Group(),
            faceplate: new THREE.Group(),
            upperShell: new THREE.Group(),
            controls: new THREE.Group(),
            gimbals: new THREE.Group(),
            rfBoard: new THREE.Group(),
            pcb: new THREE.Group(),
            batteries: new THREE.Group(),
            rear: new THREE.Group(),
            grips: new THREE.Group()
        };
        Object.values(parts).forEach(g => root.add(g));

        // Exact CAD millimeter -> Three.js units (same 163.6 x 125.6 mm SolidWorks coordinates)
        const S = 20.0;
        const mm = v => (v / 1000.0) * S;
        const offY = mm(6.8);
        const offZ = mm(24.0);
        const cadX = xMm => mm(xMm);
        const cadY = yMm => mm(yMm) + offY;
        const cadZ = zMm => mm(zMm) + offZ;

        // Photorealistic Studio PBR Materials — calibrated directly to real TYVOR V1 studio photos (tyvor-v1-hero-real.jpg & Mặt sau.jpg)
        const titaniumFaceMat = new THREE.MeshStandardMaterial({
            map: loadCrispTexture(texLoader, '/assets/tyvor/thumbs/faceplate-titanium-tyvor.jpg'),
            color: 0xf6f5f2,
            roughness: 0.34,
            metalness: 0.72,
            envMapIntensity: 0.85
        });
        const matteBlackMat = new THREE.MeshStandardMaterial({
            color: 0x050608,
            roughness: 0.56,
            metalness: 0.04,
            envMapIntensity: 0.28
        });
        const darkControlMat = new THREE.MeshStandardMaterial({
            color: 0x040507,
            roughness: 0.28,
            metalness: 0.12,
            envMapIntensity: 0.42
        });
        const gimbalBodyMat = new THREE.MeshStandardMaterial({
            color: 0x040507,
            roughness: 0.22,
            metalness: 0.16,
            envMapIntensity: 0.45
        });
        const chromeMat = new THREE.MeshStandardMaterial({
            color: 0xd2d8e2,
            roughness: 0.24,
            metalness: 0.88,
            envMapIntensity: 0.88
        });
        const brassMat = new THREE.MeshStandardMaterial({
            color: 0xe4b84b,
            roughness: 0.20,
            metalness: 0.95,
            envMapIntensity: 1.15
        });
        const orangeGripMat = new THREE.MeshStandardMaterial({
            color: 0xf04e12,
            roughness: 0.58,
            metalness: 0.02,
            envMapIntensity: 0.32
        });
        const pcbOledCarrierMat = new THREE.MeshStandardMaterial({
            map: loadCrispTexture(texLoader, '/assets/tyvor/thumbs/pcb-oled-carrier.jpg'),
            color: 0xffffff,
            roughness: 0.36,
            metalness: 0.18,
            flatShading: true
        });
        const pcbGreenMat = new THREE.MeshStandardMaterial({
            color: 0x162b1d,
            roughness: 0.38,
            metalness: 0.20,
            envMapIntensity: 0.52,
            flatShading: true
        });
        const pcbMainRealMat = new THREE.MeshStandardMaterial({
            color: 0x1c220e,
            roughness: 0.42,
            metalness: 0.18
        });
        const pcbMainFrontMat = new THREE.MeshStandardMaterial({
            map: loadCrispTexture(texLoader, '/assets/tyvor/thumbs/pcb-mainboard-front.jpg'),
            color: 0xffffff,
            roughness: 0.36,
            metalness: 0.18,
            polygonOffset: true,
            polygonOffsetFactor: -1
        });
        const pcbMainBackMat = new THREE.MeshStandardMaterial({
            map: loadCrispTexture(texLoader, '/assets/tyvor/thumbs/pcb-mainboard-back.jpg'),
            color: 0xffffff,
            roughness: 0.36,
            metalness: 0.18,
            polygonOffset: true,
            polygonOffsetFactor: -1
        });
        const pcbRfFrontMat = new THREE.MeshStandardMaterial({
            map: loadCrispTexture(texLoader, '/assets/tyvor/rf/top_without_shield.png'),
            color: 0xffffff,
            roughness: 0.34,
            metalness: 0.22,
            polygonOffset: true,
            polygonOffsetFactor: -1
        });
        const pcbRfBackMat = new THREE.MeshStandardMaterial({
            map: loadCrispTexture(texLoader, '/assets/tyvor/rf/bottom.png'),
            color: 0xffffff,
            roughness: 0.36,
            metalness: 0.20,
            polygonOffset: true,
            polygonOffsetFactor: -1
        });
        const pcbCompMat = new THREE.MeshStandardMaterial({
            color: 0x06070a,
            roughness: 0.42,
            metalness: 0.12,
            envMapIntensity: 0.24
        });

        const clickableMeshes = [];
        const focusGroups = {
            faceplate: { meshes: [], mats: [] },
            antenna: { meshes: [], mats: [] },
            rf_board: { meshes: [], mats: [] },
            controls: { meshes: [], mats: [] },
            gimbals: { meshes: [], mats: [] },
            pcb: { meshes: [], mats: [] },
            rear: { meshes: [], mats: [] }
        };

        function registerClickable(obj, chapterIdx, focusKey) {
            obj.traverse(child => {
                if (child.isMesh) {
                    // Give each focus group its own material instance so fading one part never affects another
                    if (child.material && !Array.isArray(child.material)) {
                        child.material = child.material.clone();
                        if (focusGroups[focusKey]) {
                            focusGroups[focusKey].mats.push(child.material);
                        }
                    }
                    child.userData.chapterIdx = chapterIdx;
                    child.userData.focusKey = focusKey;
                    clickableMeshes.push(child);
                    if (focusGroups[focusKey]) {
                        focusGroups[focusKey].meshes.push(child);
                    }
                }
            });
        }

        // Hide 3D root until GLB finishes loading so no floating antenna/PCB fragments flash during load
        root.visible = false;
        let onModelReady = null;

        // Fast zero-copy index-only splitter (avoids expensive toNonIndexed() on 140k+ triangles!)
        function splitIndexedMesh(srcGeom, classifyTri) {
            const posAttr = srcGeom.attributes.position;
            const normAttr = srcGeom.attributes.normal;
            const idxAttr = srcGeom.index;
            const buckets = {};
            const addIdx = (key, i0, i1, i2) => {
                if (!buckets[key]) buckets[key] = [];
                buckets[key].push(i0, i1, i2);
            };
            if (idxAttr) {
                const arr = idxAttr.array;
                for (let t = 0; t < arr.length; t += 3) {
                    const i0 = arr[t], i1 = arr[t + 1], i2 = arr[t + 2];
                    const cx = (posAttr.getX(i0) + posAttr.getX(i1) + posAttr.getX(i2)) / 3;
                    const cy = (posAttr.getY(i0) + posAttr.getY(i1) + posAttr.getY(i2)) / 3;
                    const cz = (posAttr.getZ(i0) + posAttr.getZ(i1) + posAttr.getZ(i2)) / 3;
                    addIdx(classifyTri(cx, cy, cz), i0, i1, i2);
                }
            } else {
                for (let i = 0; i < posAttr.count; i += 3) {
                    const cx = (posAttr.getX(i) + posAttr.getX(i + 1) + posAttr.getX(i + 2)) / 3;
                    const cy = (posAttr.getY(i) + posAttr.getY(i + 1) + posAttr.getY(i + 2)) / 3;
                    const cz = (posAttr.getZ(i) + posAttr.getZ(i + 1) + posAttr.getZ(i + 2)) / 3;
                    addIdx(classifyTri(cx, cy, cz), i, i + 1, i + 2);
                }
            }
            const out = {};
            Object.keys(buckets).forEach(k => {
                const g = new THREE.BufferGeometry();
                g.setAttribute('position', posAttr);
                if (normAttr) g.setAttribute('normal', normAttr);
                g.setIndex(buckets[k]);
                out[k] = g;
            });
            return out;
        }

        // ------------------------------------------------------------------
        // 1. LOAD COMPLETE SOLIDWORKS ASSEMBLY (tyvor-v1-basic.glb)
        // ------------------------------------------------------------------
        if (typeof THREE.GLTFLoader !== 'undefined') {
            const gltfLoader = new THREE.GLTFLoader();
            gltfLoader.load('/assets/tyvor/models/tyvor-v1-basic.glb', gltf => {
                const meshes = [];
                gltf.scene.traverse(obj => {
                    if (obj.isMesh) meshes.push(obj);
                });

                meshes.forEach(mesh => {
                    const name = (mesh.name || (mesh.parent && mesh.parent.name) || '').toLowerCase();
                    if (!mesh.geometry.attributes.normal) {
                        mesh.geometry.computeVertexNormals();
                    }
                    mesh.scale.set(S, S, S);
                    mesh.position.set(0, offY, offZ);

                    if (name.includes('faceplate')) {
                        applyPlanarFaceUVs(mesh.geometry);
                        mesh.material = titaniumFaceMat;
                        parts.faceplate.add(mesh);
                        registerClickable(mesh, 0, 'faceplate');
                    } else if (name.includes('front_shell')) {
                        mesh.material = matteBlackMat;
                        parts.upperShell.add(mesh);
                        registerClickable(mesh, 0, 'faceplate');
                    } else if (name.includes('rear_shell')) {
                        mesh.material = matteBlackMat;
                        parts.rear.add(mesh);
                        registerClickable(mesh, 5, 'rear');
                    } else if (name.includes('rear_grips')) {
                        mesh.material = orangeGripMat;
                        parts.grips.add(mesh);
                        registerClickable(mesh, 5, 'rear');
                    } else if (name.includes('sma_brass')) {
                        mesh.material = brassMat;
                        parts.antenna.add(mesh);
                        registerClickable(mesh, 1, 'antenna');
                    } else if (name.includes('gimbals_metal')) {
                        // Fast zero-copy index split: keep mainboard JST on parts.pcb, gimbal metal on parts.gimbals
                        const split = splitIndexedMesh(mesh.geometry, (cx, cy, cz) =>
                            (cy < -0.0155 && cz < -0.011 && cx >= 0.015 && cx <= 0.028) ? 'jst' : 'gimbal'
                        );
                        if (split.gimbal) {
                            const m = new THREE.Mesh(split.gimbal, chromeMat);
                            m.scale.set(S, S, S); m.position.set(0, offY, offZ);
                            parts.gimbals.add(m); registerClickable(m, 3, 'gimbals');
                        }
                        if (split.jst) {
                            const m = new THREE.Mesh(split.jst, pcbCompMat);
                            m.scale.set(S, S, S); m.position.set(0, offY, offZ);
                            parts.pcb.add(m); registerClickable(m, 4, 'pcb');
                        }
                    } else if (name.includes('gimbals_body')) {
                        mesh.material = gimbalBodyMat;
                        parts.gimbals.add(mesh);
                        registerClickable(mesh, 3, 'gimbals');
                    } else if (name.includes('controls_chrome')) {
                        mesh.material = chromeMat;
                        parts.controls.add(mesh);
                        registerClickable(mesh, 2, 'controls');
                    } else if (name.includes('controls_dark')) {
                        mesh.material = darkControlMat;
                        parts.controls.add(mesh);
                        registerClickable(mesh, 2, 'controls');
                    } else if (name.includes('oled_pcb')) {
                        applyPlanarBoundsUVs(mesh.geometry);
                        mesh.material = pcbOledCarrierMat;
                        parts.controls.add(mesh);
                        registerClickable(mesh, 2, 'controls');
                    } else if (name.includes('pcb_mainboard')) {
                        mesh.material = pcbMainRealMat;
                        parts.pcb.add(mesh);
                        registerClickable(mesh, 4, 'pcb');
                    } else if (name.includes('pcb_rf_board')) {
                        mesh.material = pcbMainRealMat;
                        parts.rfBoard.add(mesh);
                        registerClickable(mesh, 1, 'rf_board');
                    } else if (name.includes('pcb_subboards')) {
                        mesh.material = pcbGreenMat;
                        parts.controls.add(mesh);
                        registerClickable(mesh, 2, 'controls');
                    } else if (name.includes('pcb_components')) {
                        // Fast zero-copy index split across controls, rfBoard, and mainboard pcb
                        const split = splitIndexedMesh(mesh.geometry, (cx, cy) => {
                            if (cy > 0.0295) return 'ctrl';
                            if (cy >= -0.004 && cy <= 0.0295 && cx >= -0.022 && cx <= 0.0215) return 'rf';
                            return 'pcb';
                        });
                        if (split.pcb) {
                            const m = new THREE.Mesh(split.pcb, pcbCompMat);
                            m.scale.set(S, S, S); m.position.set(0, offY, offZ);
                            parts.pcb.add(m); registerClickable(m, 4, 'pcb');
                        }
                        if (split.rf) {
                            const m = new THREE.Mesh(split.rf, pcbCompMat);
                            m.scale.set(S, S, S); m.position.set(0, offY, offZ);
                            parts.rfBoard.add(m); registerClickable(m, 1, 'rf_board');
                        }
                        if (split.ctrl) {
                            const m = new THREE.Mesh(split.ctrl, darkControlMat);
                            m.scale.set(S, S, S); m.position.set(0, offY, offZ);
                            parts.controls.add(m); registerClickable(m, 2, 'controls');
                        }
                    } else {
                        mesh.material = pcbGreenMat;
                        parts.pcb.add(mesh);
                        registerClickable(mesh, 4, 'pcb');
                    }
                });

                root.visible = true;
                if (typeof onModelReady === 'function') onModelReady();
            });
        }

        // ------------------------------------------------------------------
        // 2. REALISTIC MOLDED 2.4 GHz T-ANTENNA (SEATED FLUSH ON BRASS SMA)
        // ------------------------------------------------------------------
        const topY = cadY(64.2);
        const antZ = cadZ(-15.6);
        const antCoaxMat = new THREE.MeshStandardMaterial({
            color: 0x06070a,
            roughness: 0.30,
            metalness: 0.10,
            envMapIntensity: 0.46
        });
        const antBodyMat = new THREE.MeshStandardMaterial({
            color: 0x090b0f,
            roughness: 0.46,
            metalness: 0.06,
            envMapIntensity: 0.38
        });

        const antAssembly = new THREE.Group();
        antAssembly.position.set(0, topY, antZ);

        // Stepped strain-relief boot directly above brass SMA connector
        const bootBase = new THREE.Mesh(new THREE.CylinderGeometry(mm(3.0), mm(3.4), mm(3.2), 24), antBodyMat);
        bootBase.position.y = mm(2.6);
        const bootNeck = new THREE.Mesh(new THREE.CylinderGeometry(mm(2.35), mm(2.85), mm(4.2), 24), antBodyMat);
        bootNeck.position.y = mm(6.1);

        // Semi-gloss coaxial shaft
        const mast = new THREE.Mesh(new THREE.CylinderGeometry(mm(1.85), mm(1.95), mm(24.0), 24), antCoaxMat);
        mast.position.y = mm(19.0);

        // Sculpted flaring Y/T-junction feedpoint hub (beveled ExtrudeGeometry)
        const hubShape = new THREE.Shape();
        hubShape.moveTo(mm(-3.1), mm(0));
        hubShape.lineTo(mm(3.1), mm(0));
        hubShape.quadraticCurveTo(mm(3.4), mm(5.5), mm(8.4), mm(9.8));
        hubShape.lineTo(mm(9.0), mm(14.8));
        hubShape.lineTo(mm(-9.0), mm(14.8));
        hubShape.lineTo(mm(-8.4), mm(9.8));
        hubShape.quadraticCurveTo(mm(-3.4), mm(5.5), mm(-3.1), mm(0));
        const hubGeom = new THREE.ExtrudeGeometry(hubShape, {
            depth: mm(4.6),
            bevelEnabled: true,
            bevelThickness: mm(0.95),
            bevelSize: mm(0.75),
            bevelSegments: 4,
            curveSegments: 16
        });
        hubGeom.translate(0, 0, -mm(2.3));
        const antHub = new THREE.Mesh(hubGeom, antBodyMat);
        antHub.position.y = mm(26.0);

        // Wide chamfered-octagon open-frame 2.4 GHz T-dipole head with 2 beveled cutouts
        const hw = mm(28.0), hh = mm(12.2), ch = mm(5.4);
        const frameShape = new THREE.Shape();
        frameShape.moveTo(-hw + ch, -hh);
        frameShape.lineTo(hw - ch, -hh);
        frameShape.lineTo(hw, -hh + ch);
        frameShape.lineTo(hw, hh - ch);
        frameShape.lineTo(hw - ch, hh);
        frameShape.lineTo(-hw + ch, hh);
        frameShape.lineTo(-hw, hh - ch);
        frameShape.lineTo(-hw, -hh + ch);
        frameShape.closePath();

        const addCutout = (x0, x1, y0, y1, r) => {
            const hole = new THREE.Path();
            hole.moveTo(x0 + r, y0);
            hole.lineTo(x1 - r, y0);
            hole.quadraticCurveTo(x1, y0, x1, y0 + r);
            hole.lineTo(x1, y1 - r);
            hole.quadraticCurveTo(x1, y1, x1 - r, y1);
            hole.lineTo(x0 + r, y1);
            hole.quadraticCurveTo(x0, y1, x0, y1 - r);
            hole.lineTo(x0, y0 + r);
            hole.quadraticCurveTo(x0, y0, x0 + r, y0);
            frameShape.holes.push(hole);
        };
        addCutout(mm(-23.2), mm(-3.4), mm(-7.6), mm(7.6), mm(2.2));
        addCutout(mm(3.4), mm(23.2), mm(-7.6), mm(7.6), mm(2.2));

        const frameGeom = new THREE.ExtrudeGeometry(frameShape, {
            depth: mm(3.6),
            bevelEnabled: true,
            bevelThickness: mm(0.85),
            bevelSize: mm(0.65),
            bevelSegments: 4,
            curveSegments: 12
        });
        frameGeom.translate(0, 0, -mm(1.8));
        const antFrame = new THREE.Mesh(frameGeom, antBodyMat);
        antFrame.position.y = mm(45.5);

        antAssembly.add(bootBase, bootNeck, mast, antHub, antFrame);
        parts.antenna.add(antAssembly);
        registerClickable(antAssembly, 1, 'antenna');

        const rfRings = [];
        for (let i = 0; i < 3; i++) {
            const rMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
            const ring = new THREE.Mesh(new THREE.RingGeometry(0.38 + i * 0.16, 0.41 + i * 0.16, 48), rMat);
            ring.position.set(0, topY + mm(45.5), antZ);
            ring.rotation.x = Math.PI / 2;
            parts.antenna.add(ring);
            rfRings.push(ring);
        }

        // ------------------------------------------------------------------
        // 3. SOLID OLED DISPLAY MODULE (GLASS + BACKING HOUSING FLUSH ON OLED PCB)
        // ------------------------------------------------------------------
        const oledHousing = new THREE.Mesh(
            new THREE.BoxGeometry(mm(58.4), mm(35.6), mm(3.75)),
            darkControlMat
        );
        oledHousing.position.set(cadX(0), cadY(-42.5), cadZ(-0.62));
        parts.controls.add(oledHousing);
        registerClickable(oledHousing, 2, 'controls');

        const lcdTex = loadCrispTexture(texLoader, '/assets/tyvor/thumbs/real-oled-screen.jpg');
        const lcdScreen = new THREE.Mesh(
            new THREE.PlaneGeometry(mm(57.0), mm(34.2)),
            new THREE.MeshBasicMaterial({ map: lcdTex })
        );
        lcdScreen.position.set(cadX(0), cadY(-42.5), cadZ(1.30));
        parts.controls.add(lcdScreen);
        registerClickable(lcdScreen, 2, 'controls');

        // ------------------------------------------------------------------
        // 3B. REAL FRONT & BACK SAOLALINK V1 MAINBOARD ARTWORK (EXACT 60x50mm ALIGNMENT)
        // ------------------------------------------------------------------
        const mbFrontPlane = new THREE.Mesh(new THREE.PlaneGeometry(mm(59.6), mm(49.6)), pcbMainFrontMat);
        mbFrontPlane.position.set(cadX(3.1), cadY(-40.7), cadZ(-12.35));
        parts.pcb.add(mbFrontPlane);
        registerClickable(mbFrontPlane, 4, 'pcb');

        const mbBackPlane = new THREE.Mesh(new THREE.PlaneGeometry(mm(59.6), mm(49.6)), pcbMainBackMat);
        mbBackPlane.position.set(cadX(3.1), cadY(-40.7), cadZ(-13.85));
        mbBackPlane.rotation.y = Math.PI;
        parts.pcb.add(mbBackPlane);
        registerClickable(mbBackPlane, 4, 'pcb');

        // ------------------------------------------------------------------
        // 3C. REAL FRONT & BACK SL-TX24 1W RF MODULE ARTWORK (EXACT 40x30mm ALIGNMENT)
        // ------------------------------------------------------------------
        const rfFrontPlane = new THREE.Mesh(new THREE.PlaneGeometry(mm(39.6), mm(29.6)), pcbRfFrontMat);
        rfFrontPlane.position.set(cadX(-0.3), cadY(12.8), cadZ(-5.65));
        parts.rfBoard.add(rfFrontPlane);
        registerClickable(rfFrontPlane, 1, 'rf_board');

        const rfBackPlane = new THREE.Mesh(new THREE.PlaneGeometry(mm(39.6), mm(29.6)), pcbRfBackMat);
        rfBackPlane.position.set(cadX(-0.3), cadY(12.8), cadZ(-7.35));
        rfBackPlane.rotation.y = Math.PI;
        parts.rfBoard.add(rfBackPlane);
        registerClickable(rfBackPlane, 1, 'rf_board');

        // ------------------------------------------------------------------
        // 4. DUAL 18650 LI-ION BATTERY CELLS (Aligned inside exact left/right rear grip bays!)
        // ------------------------------------------------------------------
        const bChromeMat = new THREE.MeshStandardMaterial({ color: 0xedf2f7, roughness: 0.16, metalness: 0.94, transparent: true, opacity: 0 });
        const bBlueMat = new THREE.MeshStandardMaterial({ color: 0x1668dc, roughness: 0.28, metalness: 0.50, transparent: true, opacity: 0 });
        const bOrangeMat = new THREE.MeshStandardMaterial({ color: 0xf96b1f, roughness: 0.35, metalness: 0.40, transparent: true, opacity: 0 });
        const battMats = [bChromeMat, bBlueMat, bOrangeMat];

        [
            { xMm: -46.5, rz: -0.095 },
            { xMm: 46.5, rz: 0.095 }
        ].forEach(({ xMm, rz }) => {
            const cell = new THREE.Group();
            cell.position.set(cadX(xMm), cadY(-15.9), cadZ(-38.5));
            cell.rotation.z = rz;
            const body = new THREE.Mesh(new THREE.CylinderGeometry(mm(9.0), mm(9.0), mm(63.0), 28), bBlueMat);
            const band = new THREE.Mesh(new THREE.CylinderGeometry(mm(9.15), mm(9.15), mm(8.0), 28), bOrangeMat);
            band.position.y = mm(14.0);
            const capPos = new THREE.Mesh(new THREE.CylinderGeometry(mm(4.2), mm(4.8), mm(2.5), 20), bChromeMat);
            capPos.position.y = mm(32.5);
            const capNeg = new THREE.Mesh(new THREE.CylinderGeometry(mm(7.6), mm(7.6), mm(1.6), 20), bChromeMat);
            capNeg.position.y = -mm(32.0);
            cell.add(body, band, capPos, capNeg);
            parts.batteries.add(cell);
            registerClickable(cell, 5, 'rear');
            cell.traverse(c => {
                if (c.isMesh && c.material) c.material.userData.isBattery = true;
            });
        });
        parts.batteries.visible = false;

        return {
            root,
            parts,
            rfRings,
            clickableMeshes,
            focusGroups,
            materials: { battMats },
            setReadyCallback(fn) {
                onModelReady = fn;
                if (root.visible && typeof fn === 'function') fn();
            }
        };
    }

    function init3DHero() {
        const section = document.getElementById('tyvor-3d-story');
        if (!section) return;

        const canvasWrap = document.getElementById('tyvor-3d-canvas-wrap');
        const stepBadge = document.getElementById('tyvor-3d-step');
        const tagEl = document.getElementById('tyvor-3d-tag');
        const titleEl = document.getElementById('tyvor-3d-title');
        const descEl = document.getElementById('tyvor-3d-desc');
        const thumbEl = document.getElementById('tyvor-3d-thumb');
        const specsEl = document.getElementById('tyvor-3d-specs');
        const navWrap = document.getElementById('tyvor-3d-chapters');
        const explodeBtn = document.getElementById('tyvor-3d-explode-btn');
        const prevBtn = document.getElementById('tyvor-3d-prev');
        const nextBtn = document.getElementById('tyvor-3d-next');
        const eyebrowEl = section.querySelector('.tyvor-3d-eyebrow');
        const dragHintEl = section.querySelector('.tyvor-3d-drag-hint');
        const ctaEl = section.querySelector('.tyvor-3d-cta');

        let flipBtn = document.getElementById('tyvor-3d-flip-btn');
        let isFlippedBack = false;
        if (!flipBtn && explodeBtn && explodeBtn.parentElement) {
            flipBtn = document.createElement('button');
            flipBtn.type = 'button';
            flipBtn.id = 'tyvor-3d-flip-btn';
            flipBtn.className = 'tyvor-3d-btn';
            explodeBtn.parentElement.insertBefore(flipBtn, explodeBtn);
        }

        const EXPLODED_FOCUS_CAM = {
            faceplate: { cam: { x: 0.65, y: 0.14, z: 5.15, lookX: 0.0, lookY: 0.02, lookZ: 1.35 }, rot: { x: 0.10, y: -0.24 } },
            antenna:   { cam: { x: 0.95, y: 1.48, z: 4.35, lookX: 0.0, lookY: 1.25, lookZ: 0.95 }, rot: { x: 0.08, y: -0.28 } },
            rf_board:  { cam: { x: -1.15, y: 0.35, z: 3.55, lookX: 0.0, lookY: 0.25, lookZ: 0.0 }, rot: { x: 0.08, y: 0.42 } },
            controls:  { cam: { x: -0.55, y: 0.08, z: 5.15, lookX: 0.0, lookY: -0.10, lookZ: 1.86 }, rot: { x: 0.10, y: 0.24 } },
            gimbals:   { cam: { x: 0.72, y: 0.08, z: 4.85, lookX: 0.0, lookY: -0.02, lookZ: 1.28 }, rot: { x: 0.12, y: -0.28 } },
            pcb:       { cam: { x: -1.15, y: -0.14, z: 3.85, lookX: 0.0, lookY: -0.35, lookZ: 0.0 }, rot: { x: 0.10, y: 0.44 } },
            rear:      { cam: { x: 1.65, y: 0.12, z: 3.85, lookX: 0.0, lookY: -0.12, lookZ: -1.55 }, rot: { x: 0.12, y: -0.68 } }
        };

        let activeChapter = 0;
        let isExplodedAll = false;
        let explodedFocusKey = null;
        let targetDragRotY = 0;
        let targetDragRotX = 0;
        let targetZoom = 1.0;
        let curZoom = 1.0;
        const ZOOM_MIN = 0.42;
        const ZOOM_MAX = 1.65;

        // Floating sleek zoom toolbar (+ / % / -) in bottom-right of the 3D stage
        let zoomPctEl = null;
        if (canvasWrap && !document.getElementById('tyvor-3d-zoom-bar')) {
            const zBar = document.createElement('div');
            zBar.id = 'tyvor-3d-zoom-bar';
            zBar.className = 'tyvor-3d-zoom-bar';
            zBar.innerHTML =
                '<button type="button" class="tyvor-3d-zoom-btn" data-zoom="out" aria-label="Zoom out">&minus;</button>' +
                '<span class="tyvor-3d-zoom-pct" data-zoom="reset" title="Reset zoom">100%</span>' +
                '<button type="button" class="tyvor-3d-zoom-btn" data-zoom="in" aria-label="Zoom in">+</button>';
            canvasWrap.appendChild(zBar);
            zoomPctEl = zBar.querySelector('.tyvor-3d-zoom-pct');
            zBar.addEventListener('pointerdown', e => e.stopPropagation());
            zBar.addEventListener('click', e => {
                const act = e.target && e.target.getAttribute('data-zoom');
                if (act === 'in') setZoom(targetZoom * 0.82);
                else if (act === 'out') setZoom(targetZoom * 1.22);
                else if (act === 'reset') {
                    setZoom(1.0);
                    targetDragRotX = 0;
                    targetDragRotY = isFlippedBack ? Math.PI : 0;
                }
            });
        }

        function setZoom(z) {
            targetZoom = Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, z));
            if (zoomPctEl) {
                zoomPctEl.textContent = Math.round((1 / targetZoom) * 100) + '%';
            }
        }

        const pillBtns = CHAPTERS.map((ch, idx) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'tyvor-3d-pill' + (idx === 0 ? ' is-active' : '');
            b.textContent = (idx + 1) + '. ' + ch.id.toUpperCase();
            b.addEventListener('click', () => selectChapter(idx));
            navWrap.appendChild(b);
            return b;
        });

        function updateStaticChrome() {
            const vi = getLang() === 'vi';
            if (eyebrowEl) {
                eyebrowEl.textContent = vi
                    ? 'Bản Vẽ Lắp Ráp 3D Thật · Xoay 360° & Tách Linh Kiện'
                    : 'Full 3D CAD Assembly · Rotate 360° & Inspect Parts';
            }
            if (dragHintEl) {
                if (isExplodedAll && explodedFocusKey) {
                    dragHintEl.textContent = vi ? 'Cuộn chuột để zoom · Click ra nền trống để quay lại' : 'Scroll to zoom · Click background to return';
                } else if (isExplodedAll) {
                    dragHintEl.textContent = vi ? 'Click linh kiện để zoom cận · Cuộn chuột zoom · Kéo xoay 360°' : 'Click part to isolate · Scroll zoom · Drag 360°';
                } else {
                    dragHintEl.textContent = vi ? 'Kéo xoay 360° · Cuộn chuột để zoom · Click linh kiện' : 'Drag 360° · Scroll to zoom · Click component';
                }
            }
            if (flipBtn) {
                flipBtn.classList.toggle('is-active', isFlippedBack);
                flipBtn.textContent = isFlippedBack
                    ? (vi ? 'Xem Mặt Trước' : 'Front View')
                    : (vi ? 'Xem Mặt Sau' : 'Back View');
            }
            if (explodeBtn) {
                explodeBtn.classList.toggle('is-active', isExplodedAll);
                explodeBtn.textContent = isExplodedAll
                    ? (vi ? 'Lắp Lại' : 'Assemble')
                    : (vi ? 'Bung Toàn Bộ' : 'Explode All');
            }
            if (prevBtn) prevBtn.innerHTML = vi ? '&larr; Trước' : '&larr; Prev';
            if (nextBtn) nextBtn.innerHTML = vi ? 'Tiếp &rarr;' : 'Next &rarr;';
            if (ctaEl) ctaEl.innerHTML = vi ? 'Khám Phá TYVOR V1' : 'Explore TYVOR V1';
            pillBtns.forEach((p, i) => {
                p.textContent = (i + 1) + '. ' + (vi ? CHAPTERS_VI[i].pill : CHAPTERS[i].id.toUpperCase());
            });
        }

        function renderChapterUI(idx) {
            const ch = CHAPTERS[idx];
            const loc = getLang() === 'vi' ? CHAPTERS_VI[idx] : ch;
            stepBadge.textContent = ch.step;
            tagEl.textContent = loc.tag;
            titleEl.textContent = loc.title;
            descEl.textContent = loc.desc;
            if (thumbEl) {
                thumbEl.src = ch.img;
                thumbEl.alt = loc.title;
            }
            specsEl.innerHTML = loc.specs
                .map(([k, v]) => `<div class="tyvor-3d-spec"><span>${k}</span><strong>${v}</strong></div>`)
                .join('');
            pillBtns.forEach((p, i) => p.classList.toggle('is-active', i === idx));
            updateStaticChrome();
        }

        function selectChapter(idx) {
            activeChapter = Math.max(0, Math.min(CHAPTERS.length - 1, idx));
            isExplodedAll = false;
            explodedFocusKey = null;
            isFlippedBack = false;
            targetDragRotX = 0;
            targetDragRotY = 0;
            setZoom(1.0);
            renderChapterUI(activeChapter);
        }

        if (prevBtn) prevBtn.addEventListener('click', () => selectChapter((activeChapter - 1 + CHAPTERS.length) % CHAPTERS.length));
        if (nextBtn) nextBtn.addEventListener('click', () => selectChapter((activeChapter + 1) % CHAPTERS.length));
        if (flipBtn) {
            flipBtn.addEventListener('click', () => {
                isFlippedBack = !isFlippedBack;
                explodedFocusKey = null;
                targetDragRotX = 0;
                targetDragRotY = isFlippedBack ? Math.PI : 0;
                setZoom(1.0);
                updateStaticChrome();
            });
        }
        function explodeAll() {
            isExplodedAll = true;
            explodedFocusKey = null;
            isFlippedBack = false;
            targetDragRotX = 0;
            targetDragRotY = 0;
            setZoom(1.0);
            updateStaticChrome();
        }

        function reassembleAll() {
            isExplodedAll = false;
            explodedFocusKey = null;
            activeChapter = 0;
            isFlippedBack = false;
            targetDragRotX = 0;
            targetDragRotY = 0;
            setZoom(1.0);
            renderChapterUI(0);
        }

        if (explodeBtn) {
            explodeBtn.addEventListener('click', () => {
                if (isExplodedAll) {
                    reassembleAll();
                } else {
                    explodeAll();
                }
            });
        }

        window.addEventListener('tyvor:langchange', () => renderChapterUI(activeChapter));
        renderChapterUI(0);

        if (typeof THREE === 'undefined') return;
        let renderer;
        try {
            renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
        } catch (err) {
            return;
        }

        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.outputEncoding = THREE.sRGBEncoding;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.08;
        canvasWrap.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        scene.environment = createStudioEnvMap(renderer);

        const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
        camera.position.set(0, 0.14, 6.95);

        // Neutral softbox studio lighting — deep obsidian-black ABS, crisp brushed Titanium Silver, warm brass & stainless
        scene.add(new THREE.HemisphereLight(0xf8f9fa, 0x080a0e, 0.24));
        const keyLight = new THREE.DirectionalLight(0xfffdf9, 1.48);
        keyLight.position.set(4.2, 6.5, 6.2);
        scene.add(keyLight);
        const rimLight = new THREE.DirectionalLight(0xeef2f7, 0.55);
        rimLight.position.set(-5.5, 3.8, -4.5);
        scene.add(rimLight);
        const backFill = new THREE.DirectionalLight(0xfff1dc, 0.44);
        backFill.position.set(2.5, -2.5, -5.5);
        scene.add(backFill);

        const texLoader = new THREE.TextureLoader();
        const model = buildSolidWorksAssembly(texLoader);
        scene.add(model.root);

        // Instant zero-delay preview poster while 3D GLB initializes, cross-fading smoothly once ready
        let posterEl = null;
        if (canvasWrap && !model.root.visible) {
            posterEl = document.createElement('div');
            posterEl.style.cssText =
                'position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none;z-index:2;transition:opacity 0.28s ease;';
            posterEl.innerHTML =
                '<img src="/assets/tyvor/thumbs/tyvor-v1-hero-transparent.png" alt="TYVOR V1 3D" style="max-height:76%;max-width:74%;object-fit:contain;filter:drop-shadow(0 18px 34px rgba(0,0,0,0.45));"/>';
            canvasWrap.appendChild(posterEl);
            model.setReadyCallback(() => {
                if (posterEl) {
                    posterEl.style.opacity = '0';
                    setTimeout(() => { if (posterEl && posterEl.parentNode) posterEl.remove(); }, 300);
                }
            });
        }

        const raycaster = new THREE.Raycaster();
        const pointer = new THREE.Vector2(-9, -9);

        let isDragging = false;
        let downX = 0, downY = 0, lastX = 0, lastY = 0;
        let dragRotY = 0, dragRotX = 0;

        renderer.domElement.addEventListener('pointerdown', e => {
            isDragging = true;
            downX = lastX = e.clientX;
            downY = lastY = e.clientY;
            renderer.domElement.setPointerCapture(e.pointerId);
        });

        function isObjectVisibleInHierarchy(obj) {
            let o = obj;
            while (o) {
                if (!o.visible) return false;
                o = o.parent;
            }
            return true;
        }

        function raycastVisibleComponent() {
            raycaster.setFromCamera(pointer, camera);
            const hits = raycaster.intersectObjects(model.clickableMeshes, false);
            for (let i = 0; i < hits.length; i++) {
                if (isObjectVisibleInHierarchy(hits[i].object)) return hits[i];
            }
            return null;
        }

        renderer.domElement.addEventListener('pointermove', e => {
            const rect = renderer.domElement.getBoundingClientRect();
            const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
            const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
            pointer.set(nx, ny);

            if (isDragging) {
                const dx = e.clientX - lastX;
                const dy = e.clientY - lastY;
                lastX = e.clientX;
                lastY = e.clientY;
                targetDragRotY += dx * 0.0085;
                targetDragRotX = Math.max(-1.15, Math.min(1.15, targetDragRotX + dy * 0.0065));
                return;
            }

            const hit = raycastVisibleComponent();
            renderer.domElement.style.cursor = hit ? 'pointer' : 'grab';
        });

        let lastTapTime = 0;
        let singleTapTimer = null;

        renderer.domElement.addEventListener('pointerup', e => {
            if (!isDragging) return;
            isDragging = false;
            const moved = Math.hypot(e.clientX - downX, e.clientY - downY);
            if (moved < 7) {
                const now = performance.now();
                const isDoubleTap = (now - lastTapTime) < 340;
                lastTapTime = now;

                if (singleTapTimer) {
                    clearTimeout(singleTapTimer);
                    singleTapTimer = null;
                }

                // Double-click / double-tap anywhere on model or beside it -> reassemble cleanly
                if (isDoubleTap) {
                    lastTapTime = 0;
                    reassembleAll();
                    return;
                }

                const rect = renderer.domElement.getBoundingClientRect();
                pointer.set(
                    ((e.clientX - rect.left) / rect.width) * 2 - 1,
                    -((e.clientY - rect.top) / rect.height) * 2 + 1
                );
                const hit = raycastVisibleComponent();

                // Single click when assembled (on model OR beside it in 3D stage) -> explode all layers immediately
                if (!isExplodedAll) {
                    explodeAll();
                    return;
                }

                // Already exploded: wait briefly so a 2nd click reassembles without jitter; otherwise inspect clicked part
                singleTapTimer = setTimeout(() => {
                    singleTapTimer = null;
                    if (hit) {
                        const { chapterIdx, focusKey } = hit.object.userData;
                        if (explodedFocusKey === focusKey) {
                            explodedFocusKey = null;
                        } else {
                            explodedFocusKey = focusKey;
                            activeChapter = chapterIdx;
                            renderChapterUI(activeChapter);
                        }
                        targetDragRotX = 0;
                        targetDragRotY = 0;
                        isFlippedBack = false;
                        setZoom(1.0);
                        updateStaticChrome();
                    } else if (explodedFocusKey !== null) {
                        // Click empty background while focused -> zoom back out to full exploded view
                        explodedFocusKey = null;
                        targetDragRotX = 0;
                        targetDragRotY = 0;
                        isFlippedBack = false;
                        setZoom(1.0);
                        updateStaticChrome();
                    }
                }, 260);
            }
        });
        renderer.domElement.addEventListener('pointercancel', () => { isDragging = false; });

        // Optimal line-of-sight Mouse Wheel Zoom with smart page-scroll pass-through at max zoom-out
        renderer.domElement.addEventListener('wheel', e => {
            const zoomingIn = e.deltaY < 0;
            if (!zoomingIn && targetZoom >= ZOOM_MAX - 0.01) {
                // Already zoomed out to max -> let user scroll down the page naturally
                return;
            }
            if (zoomingIn && targetZoom <= ZOOM_MIN + 0.01) {
                e.preventDefault();
                return;
            }
            e.preventDefault();
            const factor = e.deltaY > 0 ? 1.11 : 0.90;
            setZoom(targetZoom * factor);
        }, { passive: false });

        // 2-finger pinch-to-zoom on touch devices
        let pinchDist = 0;
        renderer.domElement.addEventListener('touchstart', e => {
            if (e.touches.length === 2) {
                pinchDist = Math.hypot(
                    e.touches[0].clientX - e.touches[1].clientX,
                    e.touches[0].clientY - e.touches[1].clientY
                );
            }
        }, { passive: true });
        renderer.domElement.addEventListener('touchmove', e => {
            if (e.touches.length === 2 && pinchDist > 0) {
                e.preventDefault();
                const d = Math.hypot(
                    e.touches[0].clientX - e.touches[1].clientX,
                    e.touches[0].clientY - e.touches[1].clientY
                );
                if (d > 0) {
                    setZoom(targetZoom * (pinchDist / d));
                    pinchDist = d;
                }
            }
        }, { passive: false });
        renderer.domElement.addEventListener('touchend', () => { pinchDist = 0; }, { passive: true });

        function resize() {
            const w = canvasWrap.clientWidth || 640;
            const h = canvasWrap.clientHeight || 480;
            const aspect = w / h;
            camera.aspect = aspect;
            // Auto-fit 3D camera FOV across wide desktops, compact laptops, and all smartphones (320px-430px)
            const baseFov = 34;
            const aspectBoost = aspect < 1.38 ? (1.38 - aspect) * 14 : 0;
            const heightBoost = h < 560 ? (560 - h) * 0.016 : 0;
            const phoneBoost = w < 480 ? (480 - w) * 0.022 : 0;
            camera.fov = Math.min(48, baseFov + aspectBoost + heightBoost + phoneBoost);
            camera.updateProjectionMatrix();
            renderer.setSize(w, h, false);
        }
        resize();
        window.addEventListener('resize', resize);
        if (typeof ResizeObserver !== 'undefined') {
            new ResizeObserver(resize).observe(canvasWrap);
        }

        const cur = {
            camX: CHAPTERS[0].cam.x, camY: CHAPTERS[0].cam.y, camZ: CHAPTERS[0].cam.z,
            lookX: CHAPTERS[0].cam.lookX, lookY: CHAPTERS[0].cam.lookY, lookZ: CHAPTERS[0].cam.lookZ,
            rotX: CHAPTERS[0].rot.x, rotY: CHAPTERS[0].rot.y,
            antenna: 0, faceplate: 0, upperShell: 0, controls: 0, gimbals: 0, rfBoard: 0, pcb: 0, batteries: 0, rear: 0, grips: 0,
            aBatt: 0,
            vis: { faceplate: 1, antenna: 1, rf_board: 1, controls: 1, gimbals: 1, pcb: 1, rear: 1 }
        };

        function shouldGroupBeVisible(key) {
            if (isExplodedAll) {
                if (!explodedFocusKey) return true;
                if (explodedFocusKey === 'antenna' || explodedFocusKey === 'rf_board') {
                    return key === 'antenna' || key === 'rf_board';
                }
                if (explodedFocusKey === 'pcb') {
                    return key === 'pcb';
                }
                return key === explodedFocusKey;
            }
            // 1. TỔNG QUAN -> keep full assembled controller
            if (activeChapter === 0) return true;
            // 2..6 -> isolate ONLY that component!
            if (activeChapter === 1) return key === 'antenna' || key === 'rf_board';
            if (activeChapter === 2) return key === 'controls';
            if (activeChapter === 3) return key === 'gimbals';
            if (activeChapter === 4) return key === 'pcb';
            if (activeChapter === 5) return key === 'rear';
            return true;
        }

        const lerp = (a, b, t) => a + (b - a) * t;
        const clock = new THREE.Clock();

        function animate() {
            requestAnimationFrame(animate);
            const t = clock.getElapsedTime();
            const ch = isExplodedAll ? EXPLODED_ALL_PRESET : CHAPTERS[activeChapter];
            const focusPreset = (isExplodedAll && explodedFocusKey && EXPLODED_FOCUS_CAM[explodedFocusKey])
                ? EXPLODED_FOCUS_CAM[explodedFocusKey]
                : null;
            const targetCam = focusPreset ? focusPreset.cam : ch.cam;
            const targetRot = focusPreset ? focusPreset.rot : ch.rot;
            const smooth = 0.085;

            cur.camX = lerp(cur.camX, targetCam.x, smooth);
            cur.camY = lerp(cur.camY, targetCam.y, smooth);
            cur.camZ = lerp(cur.camZ, targetCam.z, smooth);
            cur.lookX = lerp(cur.lookX, targetCam.lookX, smooth);
            cur.lookY = lerp(cur.lookY, targetCam.lookY, smooth);
            cur.lookZ = lerp(cur.lookZ, targetCam.lookZ, smooth);
            cur.rotX = lerp(cur.rotX, targetRot.x, smooth);
            cur.rotY = lerp(cur.rotY, targetRot.y, smooth);

            cur.antenna = lerp(cur.antenna, ch.explode.antenna, smooth);
            cur.faceplate = lerp(cur.faceplate, ch.explode.faceplate, smooth);
            cur.upperShell = lerp(cur.upperShell, ch.explode.upperShell, smooth);
            cur.controls = lerp(cur.controls, ch.explode.controls, smooth);
            cur.gimbals = lerp(cur.gimbals, ch.explode.gimbals, smooth);
            cur.rfBoard = lerp(cur.rfBoard, ch.explode.rfBoard || 0, smooth);
            cur.pcb = lerp(cur.pcb, ch.explode.pcb, smooth);
            cur.batteries = lerp(cur.batteries, ch.explode.batteries, smooth);
            cur.rear = lerp(cur.rear, ch.explode.rear, smooth);
            cur.grips = lerp(cur.grips, ch.explode.grips, smooth);

            cur.aBatt = lerp(cur.aBatt, ch.layerAlpha.batteries, smooth);

            dragRotX = lerp(dragRotX, targetDragRotX, 0.12);
            dragRotY = lerp(dragRotY, targetDragRotY, 0.12);
            curZoom = lerp(curZoom, targetZoom, 0.12);

            // Zoom smoothly along the exact camera-to-target line of sight
            const vx = cur.camX - cur.lookX;
            const vy = cur.camY - cur.lookY;
            const vz = cur.camZ - cur.lookZ;
            camera.position.set(
                cur.lookX + vx * curZoom,
                cur.lookY + vy * curZoom,
                cur.lookZ + vz * curZoom
            );
            camera.lookAt(cur.lookX, cur.lookY, cur.lookZ);

            model.root.position.y = -0.22 + Math.sin(t * 1.25) * 0.025;
            model.root.rotation.x = cur.rotX + dragRotX;
            model.root.rotation.y = cur.rotY + dragRotY + Math.sin(t * 0.45) * 0.018;

            model.parts.antenna.position.set(0, cur.antenna, cur.upperShell);
            model.parts.faceplate.position.z = cur.faceplate;
            model.parts.upperShell.position.z = cur.upperShell;
            model.parts.controls.position.z = cur.controls;
            model.parts.gimbals.position.z = cur.gimbals;
            model.parts.rfBoard.position.z = cur.rfBoard;
            model.parts.pcb.position.z = cur.pcb;
            model.parts.batteries.position.z = cur.batteries;
            model.parts.rear.position.z = cur.rear;
            model.parts.grips.position.z = cur.grips;

            const rearVis = cur.vis.rear;
            const battAlpha = cur.aBatt * rearVis;
            model.parts.batteries.visible = battAlpha > 0.02;

            // Smoothly hide all non-selected parts when inspecting a clicked component in exploded view
            Object.keys(model.focusGroups).forEach(key => {
                const targetVis = shouldGroupBeVisible(key) ? 1 : 0;
                cur.vis[key] = lerp(cur.vis[key], targetVis, 0.14);
                const op = cur.vis[key];
                const grp = model.focusGroups[key];
                const isShown = op > 0.03;
                grp.meshes.forEach(mesh => {
                    mesh.visible = isShown;
                });
                grp.mats.forEach(mat => {
                    const effOp = mat.userData && mat.userData.isBattery ? op * cur.aBatt : op;
                    if (effOp >= 0.98) {
                        if (mat.transparent) {
                            mat.transparent = false;
                            mat.depthWrite = true;
                            mat.needsUpdate = true;
                        }
                        mat.opacity = 1;
                    } else if (effOp > 0.02) {
                        if (!mat.transparent) {
                            mat.transparent = true;
                            mat.needsUpdate = true;
                        }
                        mat.depthWrite = effOp > 0.5;
                        mat.opacity = effOp;
                    }
                });
            });

            model.rfRings.forEach((ring, i) => {
                const showRings = activeChapter === 1 && shouldGroupBeVisible('antenna');
                if (showRings) {
                    const pulse = ((t * 0.9 + i * 0.33) % 1);
                    const sc = 0.55 + pulse * 1.35;
                    ring.scale.set(sc, sc, 1);
                    ring.material.opacity = (1 - pulse) * 0.58;
                } else {
                    ring.material.opacity = lerp(ring.material.opacity, 0, 0.12);
                }
            });

            renderer.render(scene, camera);
        }

        animate();
    }

    document.addEventListener('DOMContentLoaded', init3DHero);
})();
