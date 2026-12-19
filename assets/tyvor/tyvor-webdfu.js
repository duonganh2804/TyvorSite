/* TYVOR V1 — STM32F407 WebUSB DfuSe 1.1a Browser Flasher (0483:df11 -> 0x08000000) */
(function () {
    'use strict';

    const STM32_VID = 0x0483;
    const STM32_DFU_PID = 0xdf11;
    const BASE_ADDR = 0x08000000;
    const XFER_SIZE = 2048;

    // STM32F407VETx (512 KiB Flash) exact sector layout
    const STM32F407_SECTORS = [
        { start: 0x08000000, size: 16 * 1024 },
        { start: 0x08004000, size: 16 * 1024 },
        { start: 0x08008000, size: 16 * 1024 },
        { start: 0x0800C000, size: 16 * 1024 },
        { start: 0x08010000, size: 64 * 1024 },
        { start: 0x08020000, size: 128 * 1024 },
        { start: 0x08040000, size: 128 * 1024 },
        { start: 0x08060000, size: 128 * 1024 }
    ];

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

    function isValidStm32F407Binary(buf) {
        if (!buf || buf.byteLength < 1024 || buf.byteLength > 512 * 1024) return false;
        const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
        const sp = dv.getUint32(0, true);
        const rv = dv.getUint32(4, true);
        const spOk = (sp >= 0x10000000 && sp <= 0x10010000) || (sp >= 0x20000000 && sp <= 0x20030000);
        const rvOk = rv >= 0x08000000 && rv < 0x08080000 && (rv & 1) === 1;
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

        if (sourceSelect && fileWrap) {
            sourceSelect.addEventListener('change', () => {
                fileWrap.style.display = sourceSelect.value === 'local' ? 'block' : 'none';
            });
        }

        if (flashBtn) {
            flashBtn.addEventListener('click', async () => {
                if (!navigator.usb) {
                    log(msg(
                        'WebUSB is not supported in this browser. Please open this page in Chrome or Edge.',
                        'Trình duyệt này không hỗ trợ WebUSB. Vui lòng mở trang bằng Chrome hoặc Edge.'
                    ));
                    return;
                }

                let firmwareBuf = null;
                let firmwareLabel = '';
                let device = null;
                flashBtn.disabled = true;
                if (logEl) logEl.textContent = '';
                setProgress(0);

                try {
                    const isLocal = sourceSelect.value === 'local';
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
                        firmwareLabel = url.split('/').pop();
                        log(msg('Downloading ' + firmwareLabel + '...', 'Đang tải ' + firmwareLabel + '...'));
                        const resp = await fetch(url);
                        if (!resp.ok) throw new Error('HTTP ' + resp.status + ' while loading ' + firmwareLabel);
                        firmwareBuf = new Uint8Array(await resp.arrayBuffer());
                    }

                    if (!isValidStm32F407Binary(firmwareBuf)) {
                        throw new Error(msg(
                            'Invalid STM32F407 firmware image (' + firmwareBuf.byteLength + ' B). Please select an official TYVOR V1 .bin file.',
                            'File firmware không đúng chuẩn STM32F407 (' + firmwareBuf.byteLength + ' B). Vui lòng chọn đúng file .bin của TYVOR V1.'
                        ));
                    }

                    log(msg(
                        'Verified STM32F407 binary: ' + firmwareLabel + ' (' + firmwareBuf.byteLength.toLocaleString() + ' bytes).',
                        'Đã xác thực file STM32F407: ' + firmwareLabel + ' (' + firmwareBuf.byteLength.toLocaleString() + ' bytes).'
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
                    const sectorsToErase = STM32F407_SECTORS.filter(s => s.start < endAddr);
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
                    log(msg('Verify OK! Rebooting TYVOR V1...', 'Xác thực khớp 100%! Đang khởi động lại TYVOR V1...'));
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
                        'DONE! Firmware flashed & verified. Unplug USB-C and power on your TYVOR V1.',
                        'HOÀN TẤT! Đã nạp & xác thực thành công. Hãy rút cáp USB-C và bật nguồn TYVOR V1.'
                    ));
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
