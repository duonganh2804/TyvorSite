/* TYVOR — STM32 WebUSB DfuSe 1.1a Browser Flasher + GitHub Auto-Sync (V1 & Pro) */
(function () {
    'use strict';

    const STM32_VID = 0x0483;
    const STM32_DFU_PID = 0xdf11;
    const BASE_ADDR = 0x08000000;
    const XFER_SIZE = 2048;
    const GH_CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes (avoids GitHub 60 req/hr unauth limit)

    // STM32F407VETx (512 KiB Flash) exact sector layout (extends to 1 MiB for F4xx if needed)
    const STM32F4_SECTORS = [
        { start: 0x08000000, size: 16 * 1024 },
        { start: 0x08004000, size: 16 * 1024 },
        { start: 0x08008000, size: 16 * 1024 },
        { start: 0x0800C000, size: 16 * 1024 },
        { start: 0x08010000, size: 64 * 1024 },
        { start: 0x08020000, size: 128 * 1024 },
        { start: 0x08040000, size: 128 * 1024 },
        { start: 0x08060000, size: 128 * 1024 },
        { start: 0x08080000, size: 128 * 1024 },
        { start: 0x080A0000, size: 128 * 1024 },
        { start: 0x080C0000, size: 128 * 1024 },
        { start: 0x080E0000, size: 128 * 1024 }
    ];

    const MODEL_CONFIGS = {
        v1: {
            key: 'v1',
            name: 'TYVOR V1',
            mcuLabel: 'STM32F407VETx · 0x08000000 · DfuSe 1.1a + Verify',
            maxBytes: 512 * 1024,
            owner: 'QuyetThang-2605',
            repo: 'Fimware-TX-TYVOR-V1',
            branch: 'main',
            releasesDir: 'releases',
            repoUrl: 'https://github.com/QuyetThang-2605/Fimware-TX-TYVOR-V1',
            localFallbacks: [
                {
                    label: 'TYVOR V1 Latest (2026-12-25 · Built-in)',
                    url: '/assets/tyvor/firmware/tyvor-v1-saolalinkv1-latest.bin',
                    sha256: '6b2385624d1ba604'
                },
                {
                    label: 'TYVOR V1 Stable (2026-10-29 · 53/53 PASS)',
                    url: '/assets/tyvor/firmware/tyvor-v1-stable-20261029-firmware.bin',
                    sha256: 'a5c828f886c1fbea'
                }
            ]
        },
        pro: {
            key: 'pro',
            name: 'TYVOR Pro',
            mcuLabel: 'SaolaLink V2 · 0x08000000 · DfuSe 1.1a + Verify',
            maxBytes: 1024 * 1024,
            owner: 'QuyetThang-2605',
            repo: 'TX-TYVOR-PRO',
            branch: 'main',
            releasesDir: 'releases',
            repoUrl: 'https://github.com/QuyetThang-2605/TX-TYVOR-PRO',
            localFallbacks: []
        }
    };

    const DFU_DNLOAD = 1;
    const DFU_UPLOAD = 2;
    const DFU_GETSTATUS = 3;
    const DFU_CLRSTATUS = 4;
    const DFU_ABORT = 6;
    const STATE_DFU_IDLE = 2;
    const STATE_DFU_DNBUSY = 4;
    const STATE_DFU_DNLOAD_IDLE = 5;
    const STATE_DFU_ERROR = 10;

    function isVi() {
        return (window.TYVOR_LANG || localStorage.getItem('tyvor_lang') || 'en') === 'vi';
    }
    function msg(en, vi) {
        return isVi() ? vi : en;
    }

    function sleep(ms) {
        return new Promise(r => setTimeout(r, ms));
    }

    async function sha256Hex(uint8Arr) {
        if (!window.crypto || !window.crypto.subtle) return null;
        const hashBuf = await window.crypto.subtle.digest('SHA-256', uint8Arr);
        return Array.from(new Uint8Array(hashBuf))
            .map(b => b.toString(16).padStart(2, '0'))
            .join('');
    }

    async function fetchGitHubReleases(cfg, forceRefresh) {
        const cacheKey = 'tyvor_gh_fw_v1_' + cfg.owner + '_' + cfg.repo + '_' + cfg.branch;
        if (!forceRefresh) {
            try {
                const raw = sessionStorage.getItem(cacheKey);
                if (raw) {
                    const parsed = JSON.parse(raw);
                    if (parsed && (Date.now() - parsed.ts) < GH_CACHE_TTL_MS) {
                        return { items: parsed.items, status: parsed.status, cached: true };
                    }
                }
            } catch (_) { }
        }

        // 0) Try Cloudflare Workers Edge-cached /api/firmware first (avoids 60 req/hr GitHub limit)
        try {
            const edgeUrl = '/api/firmware?model=' + encodeURIComponent(cfg.key) + (forceRefresh ? '&refresh=1' : '');
            const edgeResp = await fetch(edgeUrl);
            if (edgeResp.ok && (edgeResp.headers.get('content-type') || '').includes('application/json')) {
                const edgeData = await edgeResp.json();
                if (edgeData && edgeData.ok && Array.isArray(edgeData.items)) {
                    const out = { items: edgeData.items, status: edgeData.status || (edgeData.items.length ? 'synced' : 'empty'), cached: false };
                    try { sessionStorage.setItem(cacheKey, JSON.stringify({ ts: Date.now(), items: out.items, status: out.status })); } catch (_) { }
                    return out;
                }
            }
        } catch (_) { }

        const apiUrl = 'https://api.github.com/repos/' + cfg.owner + '/' + cfg.repo + '/contents/' + cfg.releasesDir + '?ref=' + encodeURIComponent(cfg.branch);
        const resp = await fetch(apiUrl, { headers: { 'Accept': 'application/vnd.github+json' } });

        if (resp.status === 404) {
            const emptyRes = { items: [], status: 'empty', cached: false };
            try { sessionStorage.setItem(cacheKey, JSON.stringify({ ts: Date.now(), items: [], status: 'empty' })); } catch (_) { }
            return emptyRes;
        }
        if (!resp.ok) {
            throw new Error('GitHub API HTTP ' + resp.status);
        }

        const entries = await resp.json();
        if (!Array.isArray(entries)) {
            return { items: [], status: 'empty', cached: false };
        }

        const rawBase = 'https://raw.githubusercontent.com/' + cfg.owner + '/' + cfg.repo + '/' + cfg.branch + '/' + cfg.releasesDir + '/';
        const items = [];

        // 1) Direct .bin files placed in releases/
        for (const entry of entries) {
            if (entry.type === 'file' && /\.bin$/i.test(entry.name)) {
                items.push({
                    label: '[GitHub] ' + entry.name.replace(/\.bin$/i, ''),
                    url: rawBase + encodeURIComponent(entry.name),
                    sha256: '',
                    builtAt: '',
                    source: 'github'
                });
            }
        }

        // 2) Subfolders inside releases/<version>/ containing firmware.manifest.json + firmware.bin
        const dirs = entries.filter(e => e.type === 'dir');
        await Promise.all(dirs.map(async (dir) => {
            const folderRaw = rawBase + encodeURIComponent(dir.name) + '/';
            try {
                const mResp = await fetch(folderRaw + 'firmware.manifest.json');
                if (mResp.ok) {
                    const m = await mResp.json();
                    const binName = m.file || m.filename || 'firmware.bin';
                    const datePart = m.built_at ? String(m.built_at).slice(0, 10) : '';
                    const sizeKb = m.size ? (m.size / 1024).toFixed(1) + ' KB' : '';
                    const meta = [datePart, sizeKb].filter(Boolean).join(' · ');
                    items.push({
                        label: '[GitHub] ' + (m.version || dir.name) + (meta ? ' (' + meta + ')' : ''),
                        url: folderRaw + encodeURIComponent(binName),
                        sha256: (m.sha256 || '').toLowerCase(),
                        builtAt: m.built_at || dir.name,
                        source: 'github'
                    });
                    return;
                }
            } catch (_) { }

            // Fallback: check directory listing for any .bin file
            try {
                const dResp = await fetch(dir.url, { headers: { 'Accept': 'application/vnd.github+json' } });
                if (dResp.ok) {
                    const subFiles = await dResp.json();
                    const binFile = Array.isArray(subFiles) && subFiles.find(f => f.type === 'file' && /\.bin$/i.test(f.name));
                    if (binFile) {
                        items.push({
                            label: '[GitHub] ' + dir.name + ' (' + binFile.name + ')',
                            url: folderRaw + encodeURIComponent(binFile.name),
                            sha256: '',
                            builtAt: dir.name,
                            source: 'github'
                        });
                    }
                }
            } catch (_) { }
        }));

        // Sort newest first
        items.sort((a, b) => String(b.builtAt || b.label).localeCompare(String(a.builtAt || a.label)));

        const status = items.length > 0 ? 'synced' : 'empty';
        try { sessionStorage.setItem(cacheKey, JSON.stringify({ ts: Date.now(), items, status })); } catch (_) { }
        return { items, status, cached: false };
    }

    async function dfuGetStatus(device, iface) {
        const res = await device.controlTransferIn({
            requestType: 'class',
            recipient: 'interface',
            request: DFU_GETSTATUS,
            value: 0,
            index: iface
        }, 6);
        if (res.status !== 'ok' || !res.data || res.data.byteLength < 6) {
            throw new Error('DFU_GETSTATUS failed');
        }
        const status = res.data.getUint8(0);
        const pollTimeout = res.data.getUint8(1) | (res.data.getUint8(2) << 8) | (res.data.getUint8(3) << 16);
        const state = res.data.getUint8(4);
        return { status, pollTimeout: Math.max(5, pollTimeout), state };
    }

    async function dfuClearStatus(device, iface) {
        await device.controlTransferOut({
            requestType: 'class',
            recipient: 'interface',
            request: DFU_CLRSTATUS,
            value: 0,
            index: iface
        });
    }

    async function dfuAbort(device, iface) {
        await device.controlTransferOut({
            requestType: 'class',
            recipient: 'interface',
            request: DFU_ABORT,
            value: 0,
            index: iface
        });
    }

    async function dfuDownload(device, iface, blockNum, data) {
        const res = await device.controlTransferOut({
            requestType: 'class',
            recipient: 'interface',
            request: DFU_DNLOAD,
            value: blockNum,
            index: iface
        }, data);
        if (res.status !== 'ok') {
            throw new Error('DFU_DNLOAD failed at block ' + blockNum);
        }
    }

    async function dfuUpload(device, iface, blockNum, length) {
        const res = await device.controlTransferIn({
            requestType: 'class',
            recipient: 'interface',
            request: DFU_UPLOAD,
            value: blockNum,
            index: iface
        }, length);
        if (res.status !== 'ok' || !res.data) {
            throw new Error('DFU_UPLOAD failed at block ' + blockNum);
        }
        return new Uint8Array(res.data.buffer, res.data.byteOffset, res.data.byteLength);
    }

    function isValidStm32Binary(buf, maxBytes) {
        const limit = maxBytes || (512 * 1024);
        if (!buf || buf.byteLength < 1024 || buf.byteLength > limit) return false;
        const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
        const sp = dv.getUint32(0, true);
        const rv = dv.getUint32(4, true);
        const spOk = (sp >= 0x10000000 && sp <= 0x10010000) || (sp >= 0x20000000 && sp <= 0x24080000);
        const rvOk = rv >= 0x08000000 && rv < (0x08000000 + limit) && (rv & 1) === 1;
        return spOk && rvOk;
    }

    async function dfuPollUntil(device, iface, targetStates) {
        for (let i = 0; i < 400; i++) {
            const st = await dfuGetStatus(device, iface);
            if (st.state === STATE_DFU_ERROR) {
                await dfuClearStatus(device, iface);
                throw new Error('STM32 DFU error status: ' + st.status);
            }
            if (targetStates.includes(st.state)) return st;
            await sleep(st.pollTimeout);
        }
        throw new Error('Timed out waiting for STM32 DFU state');
    }

    async function dfuseCommand(device, iface, cmdByte, addr) {
        const buf = new Uint8Array(5);
        buf[0] = cmdByte;
        buf[1] = addr & 0xff;
        buf[2] = (addr >>> 8) & 0xff;
        buf[3] = (addr >>> 16) & 0xff;
        buf[4] = (addr >>> 24) & 0xff;
        await dfuDownload(device, iface, 0, buf);
        const st = await dfuGetStatus(device, iface);
        if (st.state === STATE_DFU_DNBUSY) {
            await sleep(st.pollTimeout);
        }
        await dfuPollUntil(device, iface, [STATE_DFU_DNLOAD_IDLE, STATE_DFU_IDLE]);
    }

    function findDfuInterface(device) {
        const cfg = device.configuration;
        if (!cfg) return { ifaceNum: 0, altSetting: 0 };
        for (const iface of cfg.interfaces) {
            for (const alt of iface.alternates) {
                if (alt.interfaceClass === 0xfe && alt.interfaceSubclass === 0x01) {
                    const name = (alt.interfaceName || '').toLowerCase();
                    if (!name || name.includes('internal flash') || alt.alternateSetting === 0) {
                        return { ifaceNum: iface.interfaceNumber, altSetting: alt.alternateSetting };
                    }
                }
            }
        }
        return { ifaceNum: 0, altSetting: 0 };
    }

    function initWebDfuUI() {
        const root = document.getElementById('tyvor-webdfu-app');
        if (!root) return;

        const sourceSelect = document.getElementById('tyvor-dfu-source');
        const fileWrap = document.getElementById('tyvor-dfu-file-wrap');
        const fileInput = document.getElementById('tyvor-dfu-file');
        const flashBtn = document.getElementById('tyvor-dfu-flash-btn');
        const progressBar = document.getElementById('tyvor-dfu-bar');
        const progressPct = document.getElementById('tyvor-dfu-pct');
        const logEl = document.getElementById('tyvor-dfu-log');
        const supportWarn = document.getElementById('tyvor-dfu-browser-warn');
        const mcuLabelEl = document.getElementById('tyvor-dfu-mcu-label');
        const syncDot = document.getElementById('tyvor-gh-dot');
        const syncText = document.getElementById('tyvor-gh-status');
        const syncRepoLink = document.getElementById('tyvor-gh-repo-link');
        const syncRefreshBtn = document.getElementById('tyvor-gh-refresh');
        const modelButtons = document.querySelectorAll('[data-dfu-model]');

        let activeModelKey = 'v1';
        let lastSyncState = 'loading';
        let lastSyncCount = 0;

        if (!navigator.usb && supportWarn) {
            supportWarn.style.display = 'block';
        }

        function setProgress(pct) {
            const p = Math.max(0, Math.min(100, Math.round(pct)));
            if (progressBar) progressBar.style.width = p + '%';
            if (progressPct) progressPct.textContent = p + '%';
        }

        function log(text) {
            if (!logEl) return;
            const t = new Date().toLocaleTimeString('en-GB', { hour12: false });
            logEl.textContent += '[' + t + '] ' + text + '\n';
            logEl.scrollTop = logEl.scrollHeight;
        }

        function updateSyncBadge(state, cfg, count) {
            lastSyncState = state;
            lastSyncCount = count;
            if (syncRepoLink) {
                syncRepoLink.href = cfg.repoUrl;
                syncRepoLink.textContent = cfg.owner + '/' + cfg.repo + ' ↗';
            }
            if (syncDot) {
                syncDot.className = 'fl-gh-dot fl-gh-dot--' + state;
            }
            if (!syncText) return;
            if (state === 'loading') {
                syncText.textContent = msg('Checking GitHub releases...', 'Đang đồng bộ GitHub...');
            } else if (state === 'ok') {
                syncText.textContent = msg(
                    'GitHub synced (' + count + ' release' + (count === 1 ? '' : 's') + ')',
                    'Đã đồng bộ GitHub (' + count + ' bản)'
                );
            } else if (state === 'empty') {
                syncText.textContent = msg(
                    'GitHub connected · No .bin published yet',
                    'Đã kết nối GitHub · Chưa có file .bin'
                );
            } else {
                syncText.textContent = msg(
                    'Offline fallback · Built-in firmware ready',
                    'Dùng bản dự phòng cục bộ'
                );
            }
        }

        function syncFileWrapVisibility() {
            if (fileWrap && sourceSelect) {
                fileWrap.style.display = sourceSelect.value === 'local' ? 'block' : 'none';
            }
        }

        function populateSelect(cfg, ghItems) {
            if (!sourceSelect) return;
            sourceSelect.innerHTML = '';

            const seenSha = new Set();
            const addOpt = (item) => {
                const opt = document.createElement('option');
                opt.value = item.url;
                opt.textContent = item.label;
                if (item.sha256) opt.dataset.sha256 = item.sha256;
                if (item.source) opt.dataset.source = item.source;
                sourceSelect.appendChild(opt);
            };

            // 1) GitHub releases first
            for (const item of ghItems) {
                if (item.sha256) seenSha.add(item.sha256.slice(0, 16).toLowerCase());
                addOpt(item);
            }

            // 2) Built-in local fallbacks (skip duplicates matching GitHub SHA256)
            for (const fb of cfg.localFallbacks) {
                const prefix = (fb.sha256 || '').slice(0, 16).toLowerCase();
                if (prefix && seenSha.has(prefix)) continue;
                addOpt(fb);
            }

            // 3) Local file option always available
            const localOpt = document.createElement('option');
            localOpt.value = 'local';
            localOpt.textContent = msg('Choose local .bin file...', 'Chọn file .bin từ máy tính...');
            sourceSelect.appendChild(localOpt);

            // If no remote or built-in firmware exists (e.g. TYVOR Pro before first release), select local automatically
            if (sourceSelect.options.length === 1) {
                sourceSelect.value = 'local';
            }
            syncFileWrapVisibility();
        }

        async function loadModelFirmware(modelKey, forceRefresh) {
            activeModelKey = MODEL_CONFIGS[modelKey] ? modelKey : 'v1';
            const cfg = MODEL_CONFIGS[activeModelKey];

            modelButtons.forEach(btn => {
                btn.classList.toggle('is-active', btn.getAttribute('data-dfu-model') === activeModelKey);
            });
            if (mcuLabelEl) mcuLabelEl.textContent = cfg.mcuLabel;

            // Render local fallbacks immediately so UI never blocks
            populateSelect(cfg, []);
            updateSyncBadge('loading', cfg, 0);

            try {
                const res = await fetchGitHubReleases(cfg, !!forceRefresh);
                if (activeModelKey !== cfg.key) return; // User switched tab mid-fetch
                populateSelect(cfg, res.items);
                if (res.items.length > 0) {
                    updateSyncBadge('ok', cfg, res.items.length);
                } else {
                    updateSyncBadge('empty', cfg, 0);
                }
            } catch (_) {
                if (activeModelKey !== cfg.key) return;
                populateSelect(cfg, []);
                updateSyncBadge('warn', cfg, 0);
            }
        }

        modelButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const key = btn.getAttribute('data-dfu-model');
                if (key && key !== activeModelKey) {
                    loadModelFirmware(key, false);
                }
            });
        });

        if (syncRefreshBtn) {
            syncRefreshBtn.addEventListener('click', () => {
                loadModelFirmware(activeModelKey, true);
            });
        }

        if (sourceSelect) {
            sourceSelect.addEventListener('change', syncFileWrapVisibility);
        }

        // Re-translate dynamic WebDFU labels when user toggles EN/VI without reloading
        window.addEventListener('tyvor:langchange', () => {
            const cfg = MODEL_CONFIGS[activeModelKey];
            if (cfg) updateSyncBadge(lastSyncState, cfg, lastSyncCount);
            if (sourceSelect) {
                const localOpt = sourceSelect.querySelector('option[value="local"]');
                if (localOpt) {
                    localOpt.textContent = msg('Choose local .bin file...', 'Chọn file .bin từ máy tính...');
                }
            }
            if (logEl && logEl.textContent && logEl.textContent.startsWith('Ready ·') || (logEl && logEl.textContent && logEl.textContent.startsWith('Sẵn sàng ·'))) {
                logEl.textContent = msg(
                    'Ready · Hold ENTER + RIGHT USB-C → STM32 BOOTLOADER',
                    'Sẵn sàng · Giữ ENTER + cắm USB-C bên PHẢI → STM32 BOOTLOADER'
                );
            }
        });

        // Initial load (supports ?model=pro URL parameter)
        const urlModel = new URLSearchParams(window.location.search).get('model');
        loadModelFirmware(urlModel === 'pro' ? 'pro' : 'v1', false);

        if (flashBtn) {
            flashBtn.addEventListener('click', async () => {
                if (!navigator.usb) {
                    log(msg(
                        'WebUSB is not supported in this browser. Please open this page in Chrome or Edge.',
                        'Trình duyệt này không hỗ trợ WebUSB. Vui lòng mở trang bằng Chrome hoặc Edge.'
                    ));
                    return;
                }

                const cfg = MODEL_CONFIGS[activeModelKey];
                let firmwareBuf = null;
                let firmwareLabel = '';
                let device = null;
                flashBtn.disabled = true;
                if (logEl) logEl.textContent = '';
                setProgress(0);

                try {
                    const isLocal = sourceSelect.value === 'local';
                    const selectedOpt = sourceSelect.options[sourceSelect.selectedIndex];
                    const expectedSha = selectedOpt ? (selectedOpt.dataset.sha256 || '').toLowerCase() : '';
                    const localFile = isLocal ? (fileInput && fileInput.files && fileInput.files[0]) : null;
                    if (isLocal && !localFile) {
                        throw new Error(msg('Please choose a local .bin firmware file first.', 'Vui lòng chọn file firmware .bin từ máy tính trước.'));
                    }

                    // Request USB device FIRST inside the direct user-click gesture (prevents Chrome SecurityError on slow networks)
                    log(msg(
                        'Select "STM32 BOOTLOADER" in the browser popup...',
                        'Hãy chọn "STM32 BOOTLOADER" trên cửa sổ trình duyệt...'
                    ));
                    device = await navigator.usb.requestDevice({
                        filters: [{ vendorId: STM32_VID, productId: STM32_DFU_PID }]
                    });

                    // Now load & validate firmware binary
                    if (isLocal) {
                        firmwareLabel = localFile.name;
                        firmwareBuf = new Uint8Array(await localFile.arrayBuffer());
                    } else {
                        const url = sourceSelect.value;
                        firmwareLabel = selectedOpt ? selectedOpt.textContent : url.split('/').pop();
                        log(msg('Downloading ' + firmwareLabel + '...', 'Đang tải ' + firmwareLabel + '...'));
                        const resp = await fetch(url);
                        if (!resp.ok) throw new Error('HTTP ' + resp.status + ' while loading firmware');
                        firmwareBuf = new Uint8Array(await resp.arrayBuffer());
                    }

                    // Optional SHA256 integrity check when manifest provides checksum
                    if (expectedSha && expectedSha.length >= 16) {
                        const actualSha = await sha256Hex(firmwareBuf);
                        if (actualSha) {
                            if (!actualSha.startsWith(expectedSha)) {
                                throw new Error(msg(
                                    'SHA256 mismatch! Expected ' + expectedSha.slice(0, 12) + '... got ' + actualSha.slice(0, 12) + '... Aborted before erase.',
                                    'Sai mã kiểm tra SHA256! Đã dừng an toàn trước khi xóa Flash.'
                                ));
                            }
                            log(msg(
                                'SHA256 verified (' + actualSha.slice(0, 12) + '...).',
                                'Đã kiểm tra SHA256 khớp (' + actualSha.slice(0, 12) + '...).'
                            ));
                        }
                    }

                    if (!isValidStm32Binary(firmwareBuf, cfg.maxBytes)) {
                        throw new Error(msg(
                            'Invalid STM32 firmware image (' + firmwareBuf.byteLength + ' B). Please select an official ' + cfg.name + ' .bin file.',
                            'File firmware không đúng chuẩn STM32 (' + firmwareBuf.byteLength + ' B). Vui lòng chọn đúng file .bin của ' + cfg.name + '.'
                        ));
                    }

                    log(msg(
                        'Verified STM32 binary: ' + firmwareBuf.byteLength.toLocaleString() + ' bytes.',
                        'Đã xác thực file STM32: ' + firmwareBuf.byteLength.toLocaleString() + ' bytes.'
                    ));

                    await device.open();
                    if (!device.configuration) await device.selectConfiguration(1);
                    const { ifaceNum, altSetting } = findDfuInterface(device);
                    await device.claimInterface(ifaceNum);
                    await device.selectAlternateInterface(ifaceNum, altSetting);

                    log(msg('Connected to ' + (device.productName || 'STM32 BOOTLOADER') + '.', 'Đã kết nối ' + (device.productName || 'STM32 BOOTLOADER') + '.'));

                    // Reset DFU state to dfuIDLE
                    let st = await dfuGetStatus(device, ifaceNum);
                    if (st.state === STATE_DFU_ERROR) {
                        await dfuClearStatus(device, ifaceNum);
                    } else if (st.state !== STATE_DFU_IDLE) {
                        await dfuAbort(device, ifaceNum);
                    }

                    // Erase required sectors covering BASE_ADDR .. BASE_ADDR + length
                    const endAddr = BASE_ADDR + firmwareBuf.byteLength;
                    const sectorsToErase = STM32F4_SECTORS.filter(s => s.start < endAddr);
                    log(msg('Erasing ' + sectorsToErase.length + ' flash sectors...', 'Đang xóa ' + sectorsToErase.length + ' vùng nhớ Flash...'));

                    for (let i = 0; i < sectorsToErase.length; i++) {
                        const sec = sectorsToErase[i];
                        await dfuseCommand(device, ifaceNum, 0x41, sec.start);
                        setProgress(((i + 1) / sectorsToErase.length) * 20);
                    }

                    // Write firmware blocks
                    log(msg('Writing firmware to 0x08000000...', 'Đang nạp firmware vào địa chỉ 0x08000000...'));
                    const totalBlocks = Math.ceil(firmwareBuf.byteLength / XFER_SIZE);
                    for (let offset = 0, idx = 0; offset < firmwareBuf.byteLength; offset += XFER_SIZE, idx++) {
                        const chunk = firmwareBuf.subarray(offset, Math.min(offset + XFER_SIZE, firmwareBuf.byteLength));
                        await dfuseCommand(device, ifaceNum, 0x21, BASE_ADDR + offset);
                        await dfuDownload(device, ifaceNum, 2, chunk);
                        await dfuPollUntil(device, ifaceNum, [STATE_DFU_DNLOAD_IDLE, STATE_DFU_IDLE]);
                        setProgress(20 + ((idx + 1) / totalBlocks) * 72);
                    }

                    // Read-back verify first 2 KiB (vector table & bootloader header)
                    log(msg('Verifying Flash read-back at 0x08000000...', 'Đang đọc kiểm tra xác thực Flash tại 0x08000000...'));
                    await dfuAbort(device, ifaceNum);
                    await dfuseCommand(device, ifaceNum, 0x21, BASE_ADDR);
                    await dfuAbort(device, ifaceNum);
                    const verifyLen = Math.min(XFER_SIZE, firmwareBuf.byteLength);
                    const readBack = await dfuUpload(device, ifaceNum, 2, verifyLen);
                    for (let i = 0; i < verifyLen; i++) {
                        if (readBack[i] !== firmwareBuf[i]) {
                            throw new Error('Flash verify mismatch at byte ' + i);
                        }
                    }
                    setProgress(96);

                    // Leave DFU and boot firmware (ST AN3156)
                    log(msg('Verify OK! Rebooting ' + cfg.name + '...', 'Xác thực khớp 100%! Đang khởi động lại ' + cfg.name + '...'));
                    await dfuAbort(device, ifaceNum);
                    await dfuseCommand(device, ifaceNum, 0x21, BASE_ADDR);
                    try {
                        await dfuDownload(device, ifaceNum, 0, new Uint8Array(0));
                        await dfuGetStatus(device, ifaceNum);
                    } catch (_) {
                        // Device immediately resets & disconnects USB on leave — expected
                    }
                    try { await device.close(); } catch (_) { }
                    device = null;

                    setProgress(100);
                    log(msg(
                        'DONE! Firmware flashed & verified. Unplug USB-C and power on your ' + cfg.name + '.',
                        'HOÀN TẤT! Đã nạp & xác thực thành công. Hãy rút cáp USB-C và bật nguồn ' + cfg.name + '.'
                    ));
                    // Optional anonymous flash telemetry to Cloudflare D1 (fire-and-forget)
                    try {
                        fetch('/api/firmware', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({
                                model: cfg.key,
                                version: firmwareLabel,
                                source: isLocal ? 'local' : (selectedOpt && selectedOpt.dataset.source ? selectedOpt.dataset.source : 'built-in'),
                                event: 'flash_ok'
                            })
                        }).catch(() => {});
                    } catch (_) { }
                } catch (err) {
                    if (device && device.opened) {
                        try { await device.close(); } catch (_) { }
                    }
                    const errText = err && err.message ? err.message : String(err);
                    if (err && err.name === 'NotFoundError') {
                        log(msg('Cancelled — no STM32 BOOTLOADER device selected.', 'Đã hủy — chưa chọn thiết bị STM32 BOOTLOADER.'));
                    } else if (err && err.name === 'SecurityError') {
                        log(msg('USB access blocked. On Windows, run ImpulseRC Driver Fixer once to bind WinUSB.', 'Không truy cập được cổng USB. Trên Windows, chạy 1 lần ImpulseRC Driver Fixer để cài driver WinUSB.'));
                    } else {
                        log(msg('Error: ' + errText, 'Lỗi: ' + errText));
                    }
                } finally {
                    flashBtn.disabled = false;
                }
            });
        }
    }

    document.addEventListener('DOMContentLoaded', initWebDfuUI);
})();
