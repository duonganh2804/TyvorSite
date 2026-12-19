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
                flashBtn.disabled = true;
                if (logEl) logEl.textContent = '';
                setProgress(0);

                try {
                    if (sourceSelect.value === 'local') {
                        const f = fileInput && fileInput.files && fileInput.files[0];
                        if (!f) {
                            throw new Error(msg('Please choose a local .bin firmware file first.', 'Vui lòng chọn file firmware .bin từ máy tính trước.'));
                        }
                        firmwareLabel = f.name;
                        firmwareBuf = new Uint8Array(await f.arrayBuffer());
                    } else {
                        const url = sourceSelect.value;
                        firmwareLabel = url.split('/').pop();
                        log(msg('Fetching ' + firmwareLabel + '...', 'Đang tải ' + firmwareLabel + '...'));
                        const resp = await fetch(url);
                        if (!resp.ok) throw new Error('HTTP ' + resp.status + ' while loading ' + firmwareLabel);
                        firmwareBuf = new Uint8Array(await resp.arrayBuffer());
                    }

                    if (firmwareBuf.byteLength < 1024 || firmwareBuf.byteLength > 512 * 1024) {
                        throw new Error(msg(
                            'Invalid firmware size (' + firmwareBuf.byteLength + ' B). Expected 1 KB – 512 KB for STM32F407VETx.',
                            'Dung lượng firmware không hợp lệ (' + firmwareBuf.byteLength + ' B). STM32F407VETx hỗ trợ tối đa 512 KB.'
                        ));
                    }

                    log(msg(
                        'Ready: ' + firmwareLabel + ' (' + firmwareBuf.byteLength.toLocaleString() + ' bytes). Select "STM32 BOOTLOADER" in the browser popup...',
                        'Đã sẵn sàng: ' + firmwareLabel + ' (' + firmwareBuf.byteLength.toLocaleString() + ' bytes). Hãy chọn "STM32 BOOTLOADER" trên cửa sổ trình duyệt...'
                    ));

                    const device = await navigator.usb.requestDevice({
                        filters: [{ vendorId: STM32_VID, productId: STM32_DFU_PID }]
                    });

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
                        setProgress(20 + ((idx + 1) / totalBlocks) * 76);
                    }

                    // Leave DFU and boot firmware
                    log(msg('Finalizing & rebooting TYVOR V1...', 'Đang hoàn tất & khởi động lại TYVOR V1...'));
                    await dfuseCommand(device, ifaceNum, 0x21, BASE_ADDR);
                    try {
                        await dfuDownload(device, ifaceNum, 0, new Uint8Array(0));
                        await dfuGetStatus(device, ifaceNum);
                    } catch (_) {
                        // Device immediately resets & disconnects USB on leave — expected
                    }
                    try { await device.close(); } catch (_) { }

                    setProgress(100);
                    log(msg(
                        'DONE! Firmware flashed successfully. Unplug USB-C and power on your TYVOR V1.',
                        'HOÀN TẤT! Đã nạp firmware thành công. Hãy rút cáp USB-C và bật nguồn TYVOR V1.'
                    ));
                } catch (err) {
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
