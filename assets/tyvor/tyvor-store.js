/* TYVOR by Saolatek — Interactive Client-Side Storefront Engine (5-Product Roadmap) */
(function () {
    'use strict';

    const CATALOG = [
        {
            id: 'tyvor-v1-base',
            sku: 'TVR-V1-BASE',
            name: 'TYVOR V1 (Base Edition) — 1W ExpressLRS 2.4 GHz Controller',
            nameVi: 'TYVOR V1 (Bản Tiêu Chuẩn) — Tay Điều Khiển ExpressLRS 2.4 GHz 1W',
            shortName: 'TYVOR V1 (Base)',
            url: '/tyvor-v1-base/',
            category: 'Base Controller',
            categoryVi: 'Tay cầm tiêu chuẩn',
            categoryUrl: '/base-controller/',
            status: 'Current Flagship · Request Quote',
            statusVi: 'Chủ lực hiện tại · Yêu cầu báo giá',
            badge: 'Flagship · 1W ELRS',
            img: '/assets/tyvor/products/tyvor-v1-clean-studio.jpg',
            hoverImg: '/assets/tyvor/products/tyvor-v1-ti-2.jpg',
            summary: 'Our flagship palm-sized remote controller powered by the custom SaolaLink V1 PCB (60×50 mm) and integrated 1W ExpressLRS 2.4 GHz RF module, EdgeTX OS, 4-bearing Hall-effect gimbals, 128×64 OLED (SSD1309), Nano module bay, and dual 18650 USB-C charging.',
            summaryVi: 'Tay điều khiển cầm tay chủ lực trang bị bo mạch SaolaLink V1 (60×50 mm) tự chủ và mô-đun RF ExpressLRS 2.4 GHz 1W tích hợp, hệ điều hành EdgeTX, gimbal Hall 4 bạc đạn, màn hình OLED 128×64 (SSD1309), khay mô-đun Nano và sạc USB-C 2×18650.',
            keywords: 'tyvor v1 base flagship 1w 1000mw elrs expresslrs 2.4ghz edgetx hall gimbal titanium silver saolalink v1 pcb saolatek'
        },
        {
            id: 'tyvor-edu-diy-kit',
            sku: 'TVR-EDU-KIT',
            name: 'TYVOR Edu DIY Kit — Self-Assembly UAV Controller Kit',
            nameVi: 'TYVOR Edu DIY Kit — Bộ Kit Tự Lắp Ráp Tay Điều Khiển UAV',
            shortName: 'TYVOR Edu DIY Kit',
            url: '/tyvor-edu-diy-kit/',
            category: 'Education DIY Kit',
            categoryVi: 'Bộ kit giáo dục DIY',
            categoryUrl: '/education-kit/',
            status: 'Coming Soon · Pre-Order Inquiry',
            statusVi: 'Sắp ra mắt · Đăng ký đặt trước',
            badge: 'Education DIY',
            img: '/assets/tyvor/products/tyvor-edu-kit-1.jpg',
            hoverImg: '/assets/tyvor/thumbs/pcb-mainboard-front.jpg',
            summary: 'Hands-on self-assembly educational RC kit with full TYVOR V1 Base specifications: SaolaLink V1 mainboard PCB, 1W ExpressLRS 2.4 GHz RF module, EdgeTX OS, 4-bearing Hall-effect gimbals, 128×64 LCD, Titanium Silver faceplate, orange grips, and assembly tools.',
            summaryVi: 'Bộ kit giáo dục tự lắp ráp giữ nguyên cấu hình TYVOR V1 Base: bo mạch SaolaLink V1, mô-đun RF ExpressLRS 2.4 GHz 1W, EdgeTX OS, gimbal Hall 4 bạc đạn, màn hình 128×64, mặt Bạc Titan, đệm cam và đủ dụng cụ lắp ráp.',
            keywords: 'tyvor edu diy kit education self assembly stem university lab saolalink v1 1w elrs edgetx hall gimbal'
        },
        {
            id: 'tyvor-pro-gamepad',
            sku: 'TVR-PRO-GP',
            name: 'TYVOR Pro (Gamepad Edition) — Ergonomic 1W ELRS Controller',
            nameVi: 'TYVOR Pro (Bản Gamepad) — Tay Điều Khiển 1W ELRS Công Thái Học',
            shortName: 'TYVOR Pro Gamepad',
            url: '/tyvor-pro-gamepad/',
            category: 'Pro Gamepad',
            categoryVi: 'Tay cầm Pro Gamepad',
            categoryUrl: '/pro-gamepad/',
            status: 'In Development · Reserve Interest',
            statusVi: 'Đang phát triển · Đăng ký sớm',
            badge: 'Pro · Gamepad',
            img: '/assets/tyvor/products/tyvor-pro-gamepad-1.jpg',
            hoverImg: '/assets/tyvor/pcb/saolalink-v2-top.jpg',
            summary: 'Compact gamepad-style pro controller built on the next-gen SaolaLink V2 PCB (56×57.1 mm) with integrated 1W ExpressLRS 2.4 GHz RF module, contoured ergonomic grips, brushed Titanium Silver trim, CNC Hall-effect gimbals, OLED telemetry, and EdgeTX.',
            summaryVi: 'Tay điều khiển chuyên nghiệp dáng gamepad nhỏ gọn dùng bo mạch SaolaLink V2 (56×57.1 mm), tích hợp ExpressLRS 2.4 GHz 1W, tay cầm công thái học, mặt nhôm phay Bạc Titan, gimbal Hall CNC, màn OLED và EdgeTX.',
            keywords: 'tyvor pro gamepad ergonomic compact saolalink v2 pcb 1w elrs expresslrs edgetx hall gimbal fpv uav'
        },
        {
            id: 'tyvor-tab-7',
            sku: 'TVR-TAB-7',
            name: 'TYVOR Tab 7 — 7-Inch Android Integrated Smart Controller',
            nameVi: 'TYVOR Tab 7 — Tay Điều Khiển Thông Minh Tích Hợp Android 7 Inch',
            shortName: 'TYVOR Tab 7 (Android 7")',
            url: '/tyvor-tab-7/',
            category: '7" Android Smart RC',
            categoryVi: 'Tay cầm Android 7"',
            categoryUrl: '/android-controller/',
            status: 'Roadmap · Enterprise Inquiry',
            statusVi: 'Lộ trình · Tư vấn doanh nghiệp',
            badge: 'Android 7"',
            img: '/assets/tyvor/products/tyvor-tab-7-1.jpg',
            hoverImg: '/assets/tyvor/products/tyvor-tab-7-1.jpg',
            summary: 'All-in-one 7-inch sunlight-readable Android touchscreen UAV controller combining dual CNC Hall-effect gimbals, integrated 1W ExpressLRS 2.4 GHz RF control, digital telemetry/video readiness, and native QGroundControl / Mission Planner support.',
            summaryVi: 'Tay điều khiển UAV tất-cả-trong-một tích hợp màn hình cảm ứng Android 7-inch chống chói, cặp gimbal Hall CNC, RF ExpressLRS 2.4 GHz 1W, sẵn sàng truyền hình ảnh/telemetry số và hỗ trợ trực tiếp QGroundControl / Mission Planner.',
            keywords: 'tyvor tab 7 android 7 inch touchscreen smart controller qgroundcontrol mission planner 1w elrs uav telemetry'
        },
        {
            id: 'tyvor-gcs-10',
            sku: 'TVR-GCS-10',
            name: 'TYVOR GCS 10 — 10-Inch Industrial Ground Control Station',
            nameVi: 'TYVOR GCS 10 — Trạm Điều Khiển Mặt Đất Công Nghiệp 10 Inch',
            shortName: 'TYVOR GCS 10 (10" GCS)',
            url: '/tyvor-gcs-10/',
            category: '10" Ground Control Station',
            categoryVi: 'Trạm mặt đất GCS 10"',
            categoryUrl: '/ground-control-station/',
            status: 'Roadmap · Enterprise Inquiry',
            statusVi: 'Lộ trình · Tư vấn doanh nghiệp',
            badge: 'GCS 10"',
            img: '/assets/tyvor/products/tyvor-gcs-10-1.jpg',
            hoverImg: '/assets/tyvor/products/tyvor-gcs-10-1.jpg',
            summary: 'Ruggedized 10-inch tactical Ground Control Station built for BVLOS, industrial inspection, and multi-UAV missions — featuring a high-brightness 10" display, dual full-size Hall-effect joysticks, physical mission switches, rotary gimbal wheels, and dual-antenna 1W RF/datalink.',
            summaryVi: 'Trạm điều khiển mặt đất chiến thuật 10-inch siêu bền cho bay BVLOS, kiểm tra công nghiệp và đa UAV — trang bị màn hình 10" độ sáng cao, cặp cần Hall cỡ lớn, công tắc nhiệm vụ vật lý, bánh xe gimbal và RF/datalink 1W ăng-ten kép.',
            keywords: 'tyvor gcs 10 10 inch ground control station rugged industrial bvlos waypoint map joystick dual antenna saolatek'
        }
    ];

    window.TYVOR_CATALOG = CATALOG;

    const CART_KEY = 'tyvor_inquiry_cart_v2';
    const WISH_KEY = 'tyvor_wishlist_v2';

    function loadList(key) {
        try { return JSON.parse(localStorage.getItem(key) || '[]'); } catch (e) { return []; }
    }
    function saveList(key, val) {
        try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { }
    }

    function showToast(msg) {
        let el = document.getElementById('tyvor-toast');
        if (!el) {
            el = document.createElement('div');
            el.id = 'tyvor-toast';
            el.className = 'tyvor-toast';
            document.body.appendChild(el);
        }
        el.textContent = msg;
        el.classList.add('is-visible');
        clearTimeout(el._t);
        el._t = setTimeout(() => el.classList.remove('is-visible'), 2600);
    }

    function findProduct(id) {
        return CATALOG.find(p => p.id === id) || CATALOG[0];
    }

    function updateCartBadges() {
        const cart = loadList(CART_KEY);
        const total = cart.reduce((s, item) => s + (item.qty || 1), 0);
        document.querySelectorAll('.cart-quantity').forEach(el => {
            el.textContent = String(total);
            el.classList.toggle('countPill--positive', total > 0);
        });
        renderCartDrawer(cart);
        renderCartPage(cart);
    }

    function isVi() {
        return window.TYVOR_LANG === 'vi';
    }
    function t(en, vi) {
        return isVi() ? vi : en;
    }
    function pField(p, field) {
        return isVi() && p[field + 'Vi'] ? p[field + 'Vi'] : p[field];
    }

    function addToCart(productId, qty) {
        const q = Math.max(1, parseInt(qty, 10) || 1);
        const cart = loadList(CART_KEY);
        const existing = cart.find(i => i.id === productId);
        if (existing) existing.qty += q;
        else cart.push({ id: productId, qty: q });
        saveList(CART_KEY, cart);
        updateCartBadges();
        const prod = findProduct(productId);
        showToast(t('Added "' + prod.shortName + '" to Quote Cart', 'Đã thêm "' + prod.shortName + '" vào Giỏ báo giá'));
    }

    function removeFromCart(productId) {
        const cart = loadList(CART_KEY).filter(i => i.id !== productId);
        saveList(CART_KEY, cart);
        updateCartBadges();
    }

    function toggleWishlist(productId) {
        const wish = loadList(WISH_KEY);
        const idx = wish.indexOf(productId);
        const prod = findProduct(productId);
        if (idx >= 0) {
            wish.splice(idx, 1);
            showToast(t('Removed "' + prod.shortName + '" from Wish List', 'Đã xóa "' + prod.shortName + '" khỏi Yêu thích'));
        } else {
            wish.push(productId);
            showToast(t('Saved "' + prod.shortName + '" to Wish List', 'Đã lưu "' + prod.shortName + '" vào Yêu thích'));
        }
        saveList(WISH_KEY, wish);
        renderWishlistPage();
    }

    function renderCartDrawer(cart) {
        const drawer = document.querySelector('#halo-cart-sidebar .halo-sidebar-wrapper');
        if (!drawer) return;
        if (!cart.length) {
            drawer.innerHTML =
                '<div style="padding:36px 20px;text-align:center;">' +
                '<p style="font-size:15px;color:#53627c;margin-bottom:18px;">' + t('Your inquiry cart is currently empty.', 'Giỏ báo giá của bạn đang trống.') + '</p>' +
                '<a href="/shop/" class="button button--primary">' + t('Explore TYVOR Lineup', 'Khám phá sản phẩm TYVOR') + '</a></div>';
            return;
        }
        let html = '<div style="padding:16px;">';
        cart.forEach(item => {
            const p = findProduct(item.id);
            html +=
                '<div style="display:flex;gap:12px;align-items:center;padding:12px 0;border-bottom:1px solid #eef2f7;">' +
                '<img src="' + p.img + '" alt="' + p.shortName + '" style="width:60px;height:60px;border-radius:8px;object-fit:cover;">' +
                '<div style="flex:1;"><a href="' + p.url + '" style="font-weight:600;font-size:13px;color:#0b2247;display:block;margin-bottom:4px;">' + p.shortName + '</a>' +
                '<span style="font-size:12px;color:#5b6b84;">SKU: ' + p.sku + ' · ' + t('Qty:', 'SL:') + ' ' + item.qty + '</span></div>' +
                '<button type="button" data-tyvor-remove-cart="' + p.id + '" style="border:none;background:none;color:#d93025;cursor:pointer;font-size:18px;" title="' + t('Remove', 'Xóa') + '">&times;</button>' +
                '</div>';
        });
        html +=
            '<div style="margin-top:18px;display:flex;flex-direction:column;gap:10px;">' +
            '<a href="/cart/" class="button button--primary" style="width:100%;text-align:center;">' + t('View Quote Cart', 'Xem Giỏ Báo Giá') + '</a>' +
            '<a href="/contact-us/" class="button" style="width:100%;text-align:center;">' + t('Request Official Quote', 'Yêu Cầu Báo Giá Chính Thức') + '</a>' +
            '</div></div>';
        drawer.innerHTML = html;
    }

    function renderCartPage(cart) {
        const box = document.getElementById('tyvor-cart-page-root');
        if (!box) return;
        if (!cart.length) {
            box.innerHTML =
                '<div class="tyvor-section-card" style="text-align:center;padding:48px 24px;">' +
                '<h2 style="margin-top:0;">' + t('Your Quote & Inquiry Cart is Empty', 'Giỏ Báo Giá & Tư Vấn Đang Trống') + '</h2>' +
                '<p style="color:#53627c;margin-bottom:24px;">' + t('Explore the 5-product TYVOR lineup — from TYVOR V1 Base and Edu DIY Kit to Pro Gamepad, Tab 7, and GCS 10.', 'Khám phá hệ sinh thái 5 sản phẩm TYVOR — từ TYVOR V1 Base, Edu DIY Kit đến Pro Gamepad, Tab 7 và GCS 10.') + '</p>' +
                '<a href="/shop/" class="button button--primary">' + t('Browse All 5 Products', 'Xem Cả 5 Dòng Sản Phẩm') + '</a></div>';
            return;
        }
        let rows = '';
        cart.forEach(item => {
            const p = findProduct(item.id);
            rows +=
                '<tr>' +
                '<td style="display:flex;align-items:center;gap:14px;"><img src="' + p.img + '" style="width:68px;height:68px;border-radius:10px;object-fit:cover;">' +
                '<div><a href="' + p.url + '" style="font-weight:700;color:#0b2247;">' + pField(p, 'name') + '</a><div style="font-size:12px;color:#5b6b84;">SKU: ' + p.sku + '</div></div></td>' +
                '<td>' + pField(p, 'status') + '</td>' +
                '<td><strong>' + item.qty + '</strong></td>' +
                '<td><button type="button" class="button" data-tyvor-remove-cart="' + p.id + '" style="padding:6px 12px;font-size:12px;">' + t('Remove', 'Xóa') + '</button></td>' +
                '</tr>';
        });
        box.innerHTML =
            '<div class="tyvor-section-card">' +
            '<table class="tyvor-spec-table"><thead><tr><th>' + t('Product', 'Sản phẩm') + '</th><th>' + t('Status', 'Trạng thái') + '</th><th>' + t('Quantity', 'Số lượng') + '</th><th>' + t('Action', 'Thao tác') + '</th></tr></thead><tbody>' + rows + '</tbody></table>' +
            '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;margin-top:24px;">' +
            '<a href="/shop/" class="button">' + t('Continue Browsing', 'Tiếp tục xem sản phẩm') + '</a>' +
            '<a href="/contact-us/?inquiry=cart" class="button button--primary">' + t('Proceed to Quote Request (Saolatek Sales)', 'Gửi yêu cầu báo giá (Kinh doanh Saolatek)') + '</a>' +
            '</div></div>';
    }

    function renderWishlistPage() {
        const box = document.getElementById('tyvor-wishlist-page-root');
        if (!box) return;
        const wish = loadList(WISH_KEY);
        if (!wish.length) {
            box.innerHTML =
                '<div class="tyvor-section-card" style="text-align:center;padding:48px 24px;">' +
                '<h2 style="margin-top:0;">' + t('Your Wish List is Empty', 'Danh Sách Yêu Thích Đang Trống') + '</h2>' +
                '<p style="color:#53627c;margin-bottom:24px;">' + t('Click the heart icon on any TYVOR controller or GCS to save it here for comparison.', 'Bấm biểu tượng trái tim trên bất kỳ tay cầm hoặc trạm GCS TYVOR nào để lưu lại so sánh tại đây.') + '</p>' +
                '<a href="/shop/" class="button button--primary">' + t('Explore Lineup', 'Khám Phá Sản Phẩm') + '</a></div>';
            return;
        }
        let cards = '<div class="tyvor-grid-3">';
        wish.forEach(id => {
            const p = findProduct(id);
            cards +=
                '<div class="tyvor-download-card">' +
                '<a href="' + p.url + '"><img src="' + p.img + '" alt="' + pField(p, 'name') + '" style="aspect-ratio:1/1;"></a>' +
                '<div class="dl-body"><div><span class="tyvor-status-pill">' + pField(p, 'category') + '</span>' +
                '<h3 style="margin:6px 0 8px;font-size:16px;"><a href="' + p.url + '">' + pField(p, 'name') + '</a></h3>' +
                '<p style="font-size:13px;color:#53627c;">' + pField(p, 'status') + '</p></div>' +
                '<div style="display:flex;gap:8px;margin-top:12px;">' +
                '<button type="button" class="button button--primary" data-tyvor-add-cart="' + p.id + '" style="flex:1;padding:8px 10px;font-size:13px;">' + t('Add to Quote', 'Thêm Báo Giá') + '</button>' +
                '<button type="button" class="button" data-tyvor-wishlist="' + p.id + '" style="padding:8px 10px;font-size:13px;">' + t('Remove', 'Xóa') + '</button>' +
                '</div></div></div>';
        });
        cards += '</div>';
        box.innerHTML = cards;
    }

    function searchCatalog(q) {
        const term = (q || '').trim().toLowerCase();
        if (!term) return CATALOG;
        return CATALOG.filter(p =>
            (p.name + ' ' + p.sku + ' ' + p.category + ' ' + p.summary + ' ' + p.keywords).toLowerCase().includes(term)
        );
    }

    function initQuickSearch() {
        document.querySelectorAll('form[data-quick-search-form], form[action="/search/"]').forEach(form => {
            const input = form.querySelector('input[type="text"], input[type="search"], input[name="quick_search_header"], input[name="search_query"]');
            if (!input) return;
            const field = input.closest('.form-field') || form;
            field.style.position = 'relative';

            let dd = field.querySelector('.tyvor-quicksearch-dropdown');
            if (!dd) {
                dd = document.createElement('div');
                dd.className = 'tyvor-quicksearch-dropdown';
                field.appendChild(dd);
            }

            input.addEventListener('input', () => {
                const q = input.value.trim();
                if (!q) {
                    dd.classList.remove('is-open');
                    return;
                }
                const matches = searchCatalog(q).slice(0, 5);
                if (!matches.length) {
                    dd.innerHTML = '<div style="padding:14px;font-size:13px;color:#5b6b84;">' + t('No matching TYVOR products for "', 'Không tìm thấy sản phẩm TYVOR phù hợp với "') + q.replace(/</g, '&lt;') + '".</div>';
                } else {
                    dd.innerHTML = matches.map(p =>
                        '<a class="tyvor-qs-item" href="' + p.url + '">' +
                        '<img src="' + p.img + '" alt="' + p.shortName + '">' +
                        '<div class="tyvor-qs-meta"><strong>' + pField(p, 'name') + '</strong><span>' + pField(p, 'category') + ' · ' + p.sku + '</span></div>' +
                        '</a>'
                    ).join('') +
                        '<a class="tyvor-qs-item" href="/search/?search_query=' + encodeURIComponent(q) + '" style="justify-content:center;font-weight:700;color:#1668dc;">' + t('View all results for "', 'Xem tất cả kết quả cho "') + q.replace(/</g, '&lt;') + '"</a>';
                }
                dd.classList.add('is-open');
            });

            form.addEventListener('submit', e => {
                e.preventDefault();
                const q = input.value.trim();
                if (q) window.location.href = '/search/?search_query=' + encodeURIComponent(q);
            });
        });

        document.addEventListener('click', e => {
            if (!e.target.closest('.form-field')) {
                document.querySelectorAll('.tyvor-quicksearch-dropdown').forEach(d => d.classList.remove('is-open'));
            }
        });
    }

    function initSearchPage() {
        const root = document.getElementById('tyvor-search-page-root');
        if (!root) return;
        const params = new URLSearchParams(window.location.search);
        const q = params.get('search_query') || '';
        const input = document.getElementById('tyvor-search-input');
        if (input) input.value = q;
        const matches = searchCatalog(q);
        const countEl = document.getElementById('tyvor-search-count');
        if (countEl) {
            countEl.textContent = q
                ? t('Showing ' + matches.length + ' result(s) for "' + q + '"', 'Hiển thị ' + matches.length + ' kết quả cho "' + q + '"')
                : t('Showing all ' + matches.length + ' TYVOR products', 'Hiển thị tất cả ' + matches.length + ' sản phẩm TYVOR');
        }
        if (!matches.length) {
            root.innerHTML = '<div class="tyvor-section-card"><p>' + t('No products matched your query. Try searching for <strong>TYVOR V1</strong>, <strong>Edu DIY Kit</strong>, <strong>Pro Gamepad</strong>, <strong>Tab 7</strong>, <strong>GCS 10</strong>, or <strong>1W ELRS</strong>.', 'Không tìm thấy sản phẩm phù hợp. Hãy thử tìm <strong>TYVOR V1</strong>, <strong>Edu DIY Kit</strong>, <strong>Pro Gamepad</strong>, <strong>Tab 7</strong>, <strong>GCS 10</strong> hoặc <strong>1W ELRS</strong>.') + '</p></div>';
            return;
        }
        root.innerHTML = '<div class="tyvor-grid-3">' + matches.map(p =>
            '<div class="tyvor-download-card">' +
            '<a href="' + p.url + '"><img src="' + p.img + '" alt="' + pField(p, 'name') + '" style="aspect-ratio:1/1;"></a>' +
            '<div class="dl-body"><div><span class="tyvor-status-pill">' + pField(p, 'category') + '</span>' +
            '<h3 style="margin:6px 0 8px;font-size:16px;"><a href="' + p.url + '">' + pField(p, 'name') + '</a></h3>' +
            '<p style="font-size:13px;color:#53627c;line-height:1.5;">' + pField(p, 'summary') + '</p></div>' +
            '<div style="display:flex;gap:8px;margin-top:14px;">' +
            '<a href="' + p.url + '" class="button button--primary" style="flex:1;text-align:center;padding:8px 10px;font-size:13px;">' + t('View Product', 'Xem sản phẩm') + '</a>' +
            '<button type="button" class="button" data-tyvor-add-cart="' + p.id + '" style="padding:8px 10px;font-size:13px;">' + t('+ Quote', '+ Báo giá') + '</button>' +
            '</div></div></div>'
        ).join('') + '</div>';
    }

    function openQuickView(productId) {
        const p = findProduct(productId);
        let modal = document.getElementById('tyvor-qv-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'tyvor-qv-modal';
            modal.style.cssText = 'position:fixed;inset:0;background:rgba(8,19,38,0.68);z-index:99998;display:flex;align-items:center;justify-content:center;padding:20px;';
            modal.addEventListener('click', e => { if (e.target === modal) modal.remove(); });
            document.body.appendChild(modal);
        }
        modal.innerHTML =
            '<div class="tyvor-qv-card" style="background:#fff;border-radius:18px;max-width:820px;width:100%;max-height:92vh;overflow-y:auto;box-shadow:0 24px 64px rgba(0,0,0,0.35);position:relative;">' +
            '<button type="button" onclick="document.getElementById(\'tyvor-qv-modal\').remove()" style="position:absolute;top:12px;right:14px;border:none;background:#f0f4f9;width:34px;height:34px;border-radius:50%;font-size:20px;cursor:pointer;z-index:2;">&times;</button>' +
            '<div style="background:#f5f7fa;display:flex;align-items:center;justify-content:center;"><img src="' + p.img + '" alt="' + pField(p, 'name') + '" style="width:100%;height:100%;object-fit:cover;max-height:420px;"></div>' +
            '<div style="padding:28px;display:flex;flex-direction:column;justify-content:space-between;">' +
            '<div><span class="tyvor-status-pill">' + pField(p, 'category') + '</span>' +
            '<h2 style="margin:8px 0 8px;font-size:20px;line-height:1.3;color:#0b2247;">' + pField(p, 'name') + '</h2>' +
            '<div style="font-size:13px;color:#5b6b84;margin-bottom:12px;">SKU: <strong>' + p.sku + '</strong> · ' + pField(p, 'status') + '</div>' +
            '<p style="font-size:14px;color:#3d4d66;line-height:1.65;">' + pField(p, 'summary') + '</p></div>' +
            '<div style="display:flex;gap:10px;margin-top:20px;flex-wrap:wrap;">' +
            '<button type="button" class="button button--primary" data-tyvor-add-cart="' + p.id + '" style="flex:1;">' + t('Add to Quote Cart', 'Thêm vào giỏ báo giá') + '</button>' +
            '<a href="' + p.url + '" class="button" style="flex:1;text-align:center;">' + t('Full Specs & Gallery', 'Thông số & Hình ảnh') + '</a>' +
            '</div></div></div>';
    }

    function initProductGalleryAndTabs() {
        const mainImg = document.getElementById('tyvor-main-gallery-img');
        const mainLink = document.getElementById('tyvor-main-gallery-link');
        const thumbs = Array.from(document.querySelectorAll('.tyvor-thumb-btn'));
        if (mainImg && thumbs.length) {
            let currentIdx = Math.max(0, thumbs.findIndex(b => b.classList.contains('is-active')));
            const wrap = mainImg.closest('.productView-image-main-wrap');
            let counterEl = null;

            function showPhoto(idx) {
                const n = thumbs.length;
                currentIdx = ((idx % n) + n) % n;
                const btn = thumbs[currentIdx];
                const src = btn.getAttribute('data-full-src');
                if (src) {
                    mainImg.src = src;
                    if (mainLink) mainLink.href = src;
                }
                thumbs.forEach((b, i) => b.classList.toggle('is-active', i === currentIdx));
                if (counterEl) counterEl.textContent = (currentIdx + 1) + ' / ' + n;
            }

            thumbs.forEach((btn, i) => {
                btn.addEventListener('click', () => showPhoto(i));
            });

            if (wrap && thumbs.length > 1 && !wrap.querySelector('.tyvor-gallery-nav')) {
                const prevBtn = document.createElement('button');
                prevBtn.type = 'button';
                prevBtn.className = 'tyvor-gallery-nav tyvor-gallery-prev';
                prevBtn.setAttribute('aria-label', 'Previous image');
                prevBtn.innerHTML = '&#8249;';
                prevBtn.addEventListener('click', e => {
                    e.preventDefault();
                    e.stopPropagation();
                    showPhoto(currentIdx - 1);
                });

                const nextBtn = document.createElement('button');
                nextBtn.type = 'button';
                nextBtn.className = 'tyvor-gallery-nav tyvor-gallery-next';
                nextBtn.setAttribute('aria-label', 'Next image');
                nextBtn.innerHTML = '&#8250;';
                nextBtn.addEventListener('click', e => {
                    e.preventDefault();
                    e.stopPropagation();
                    showPhoto(currentIdx + 1);
                });

                counterEl = document.createElement('span');
                counterEl.className = 'tyvor-gallery-counter';
                counterEl.textContent = (currentIdx + 1) + ' / ' + thumbs.length;

                wrap.appendChild(prevBtn);
                wrap.appendChild(nextBtn);
                wrap.appendChild(counterEl);

                // Keyboard arrow support
                document.addEventListener('keydown', e => {
                    const tag = (document.activeElement && document.activeElement.tagName) || '';
                    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
                    if (e.key === 'ArrowLeft') showPhoto(currentIdx - 1);
                    else if (e.key === 'ArrowRight') showPhoto(currentIdx + 1);
                });

                // Touch swipe support on mobile
                let touchStartX = 0;
                wrap.addEventListener('touchstart', e => {
                    if (e.touches && e.touches[0]) touchStartX = e.touches[0].clientX;
                }, { passive: true });
                wrap.addEventListener('touchend', e => {
                    if (!touchStartX || !e.changedTouches || !e.changedTouches[0]) return;
                    const dx = e.changedTouches[0].clientX - touchStartX;
                    touchStartX = 0;
                    if (Math.abs(dx) > 40) showPhoto(dx < 0 ? currentIdx + 1 : currentIdx - 1);
                }, { passive: true });
            }
        }

        document.querySelectorAll('.productView-description .tabs .tab-title').forEach(link => {
            link.addEventListener('click', e => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const parent = link.closest('.productView-description');
                if (!parent || !targetId) return;
                parent.querySelectorAll('.tabs .tab').forEach(t => t.classList.remove('is-active'));
                link.closest('.tab').classList.add('is-active');
                parent.querySelectorAll('.tabs-contents .tab-content').forEach(tc => {
                    tc.style.display = ('#' + tc.id === targetId) ? 'block' : 'none';
                    tc.classList.toggle('is-active', '#' + tc.id === targetId);
                });
            });
        });
    }

    function initForms() {
        document.querySelectorAll('.subscribe form, form[action="/subscribe.php"]').forEach(form => {
            form.addEventListener('submit', e => {
                e.preventDefault();
                const inp = form.querySelector('input[type="email"], input[name="nl_email"]');
                if (inp && inp.value.trim()) {
                    showToast(t('Subscribed ' + inp.value.trim() + ' to TYVOR & Saolatek updates!', 'Đã đăng ký ' + inp.value.trim() + ' nhận tin từ TYVOR & Saolatek!'));
                    inp.value = '';
                } else {
                    showToast(t('Please enter a valid email address.', 'Vui lòng nhập địa chỉ email hợp lệ.'));
                }
            });
        });

        const contactForm = document.getElementById('tyvor-contact-form');
        if (contactForm) {
            contactForm.addEventListener('submit', async e => {
                e.preventDefault();
                const fd = new FormData(contactForm);
                const name = (fd.get('name') || '').toString().trim();
                const email = (fd.get('email') || '').toString().trim();
                const topic = (fd.get('topic') || 'TYVOR Quote / Technical Inquiry').toString().trim();
                const message = (fd.get('message') || '').toString().trim();

                if (window.TYVOR_FORM_ENDPOINT) {
                    try {
                        await fetch(window.TYVOR_FORM_ENDPOINT, { method: 'POST', body: fd, headers: { Accept: 'application/json' } });
                    } catch (_) { }
                }

                const mailSubject = encodeURIComponent('[TYVOR] ' + topic + (name ? ' — ' + name : ''));
                const mailBody = encodeURIComponent(
                    'Name: ' + name + '\nEmail: ' + email + '\nTopic: ' + topic + '\n\nMessage:\n' + message
                );
                const mailtoHref = 'mailto:contact@saolatek.vn?subject=' + mailSubject + '&body=' + mailBody;

                const msg = document.getElementById('tyvor-contact-status');
                if (msg) {
                    msg.style.display = 'block';
                    msg.innerHTML =
                        t(
                            'Thank you! Your inquiry is ready. Click below to send directly via your email app to <strong>contact@saolatek.vn</strong> or call <strong>+84 586 721 021</strong>.',
                            'Cảm ơn bạn! Yêu cầu đã sẵn sàng. Bấm nút dưới để gửi trực tiếp qua ứng dụng email tới <strong>contact@saolatek.vn</strong> hoặc gọi <strong>+84 586 721 021</strong>.'
                        ) +
                        ' <a href="' + mailtoHref + '" style="display:inline-block;margin-left:8px;color:#d90429;font-weight:700;text-decoration:underline;">' +
                        t('Open Email App →', 'Mở ứng dụng Email →') + '</a>';
                }
                showToast(t('Inquiry prepared for Saolatek team!', 'Đã chuẩn bị yêu cầu gửi đội ngũ Saolatek!'));
                contactForm.reset();
            });
        }

        const loginForm = document.getElementById('tyvor-login-form');
        if (loginForm) {
            loginForm.addEventListener('submit', e => {
                e.preventDefault();
                showToast(t(
                    'Partner portal authentication requires a live Saolatek account (contact@saolatek.vn).',
                    'Đăng nhập cổng đối tác yêu cầu tài khoản Saolatek chính thức (contact@saolatek.vn).'
                ));
            });
        }
    }

    function initHeroSlideshow() {
        const slider = document.querySelector('section.slideshow');
        if (!slider) return;
        const slides = Array.from(slider.querySelectorAll('.swiper-slide'));
        if (!slides.length) return;
        let current = 0;

        const dotsWrap = document.createElement('div');
        dotsWrap.className = 'tyvor-hero-dots';
        const dots = slides.map((_, idx) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'tyvor-hero-dot' + (idx === 0 ? ' is-active' : '');
            b.setAttribute('aria-label', 'Go to slide ' + (idx + 1));
            b.addEventListener('click', () => go(idx));
            dotsWrap.appendChild(b);
            return b;
        });
        slider.appendChild(dotsWrap);

        const prev = document.createElement('button');
        prev.type = 'button';
        prev.className = 'tyvor-hero-arrow tyvor-hero-prev';
        prev.innerHTML = '&#8249;';
        prev.setAttribute('aria-label', 'Previous slide');
        prev.addEventListener('click', () => go((current - 1 + slides.length) % slides.length));

        const next = document.createElement('button');
        next.type = 'button';
        next.className = 'tyvor-hero-arrow tyvor-hero-next';
        next.innerHTML = '&#8250;';
        next.setAttribute('aria-label', 'Next slide');
        next.addEventListener('click', () => go((current + 1) % slides.length));

        slider.appendChild(prev);
        slider.appendChild(next);

        function go(idx) {
            current = idx;
            slides.forEach((s, i) => s.classList.toggle('is-tyvor-active', i === current));
            dots.forEach((d, i) => d.classList.toggle('is-active', i === current));
        }
        go(0);

        let timer = setInterval(() => go((current + 1) % slides.length), 5500);
        slider.addEventListener('mouseenter', () => clearInterval(timer));
        slider.addEventListener('mouseleave', () => {
            clearInterval(timer);
            timer = setInterval(() => go((current + 1) % slides.length), 5500);
        });
    }

    document.addEventListener('click', e => {
        const addBtn = e.target.closest('[data-tyvor-add-cart]');
        if (addBtn) {
            e.preventDefault();
            const qtyInput = document.getElementById('tyvor-qty-input');
            addToCart(addBtn.getAttribute('data-tyvor-add-cart'), qtyInput ? qtyInput.value : 1);
            return;
        }
        const remBtn = e.target.closest('[data-tyvor-remove-cart]');
        if (remBtn) {
            e.preventDefault();
            removeFromCart(remBtn.getAttribute('data-tyvor-remove-cart'));
            return;
        }
        const wishBtn = e.target.closest('[data-tyvor-wishlist]');
        if (wishBtn) {
            e.preventDefault();
            toggleWishlist(wishBtn.getAttribute('data-tyvor-wishlist'));
            return;
        }
        const qvBtn = e.target.closest('[data-tyvor-quickview]');
        if (qvBtn) {
            e.preventDefault();
            openQuickView(qvBtn.getAttribute('data-tyvor-quickview'));
            return;
        }
        const qDec = e.target.closest('[data-tyvor-qty="dec"]');
        if (qDec) {
            const inp = document.getElementById('tyvor-qty-input');
            if (inp) inp.value = String(Math.max(1, (parseInt(inp.value, 10) || 1) - 1));
            return;
        }
        const qInc = e.target.closest('[data-tyvor-qty="inc"]');
        if (qInc) {
            const inp = document.getElementById('tyvor-qty-input');
            if (inp) inp.value = String((parseInt(inp.value, 10) || 1) + 1);
            return;
        }
    });

    function initUnifiedHeader() {
        const header = document.querySelector('header.header');
        if (!header || header.dataset.tyvorUnified === '1') return;

        const topCenter = header.querySelector('.halo-topHeader .topHeader-item.center');
        const bottomNav = header.querySelector('.halo-bottomHeader .navPages-container');
        const quickSearch = topCenter ? topCenter.querySelector('.item--quicksearch') : null;
        const rightActions = header.querySelector('.halo-topHeader .topHeader-item.right .navUser-section');

        const bottomHost = header.querySelector('.halo-bottomHeader > .container');
        if (!topCenter || !bottomNav) return;
        header.dataset.tyvorUnified = '1';

        // Keep nav inside top header on desktop (>=1025px) and restore to mobile drawer host on mobile
        const syncNavMount = () => {
            if (window.innerWidth >= 1025) {
                bottomNav.classList.add('tyvor-unified-nav');
                if (bottomNav.parentElement !== topCenter) topCenter.appendChild(bottomNav);
            } else if (bottomHost) {
                bottomNav.classList.remove('tyvor-unified-nav');
                if (bottomNav.parentElement !== bottomHost) bottomHost.appendChild(bottomNav);
            }
        };
        syncNavMount();
        window.addEventListener('resize', syncNavMount);

        // Single clean mobile menu drawer toggle (<1025px) — capture phase prevents duplicate Halo sidebar from opening
        const mobileToggle = header.querySelector('[data-mobile-menu-toggle="menu"]');
        const bottomHeader = header.querySelector('.halo-bottomHeader');
        if (mobileToggle && bottomHeader) {
            const setMobileMenu = open => {
                bottomHeader.classList.toggle('is-mobile-open', open);
                mobileToggle.classList.toggle('is-open', open);
                mobileToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
                document.body.classList.remove('openMobileMenu');
                const oldSidebar = document.getElementById('halo-menu-sidebar');
                if (oldSidebar) oldSidebar.classList.remove('is-open');
            };
            mobileToggle.addEventListener('click', e => {
                e.preventDefault();
                e.stopImmediatePropagation();
                setMobileMenu(!bottomHeader.classList.contains('is-mobile-open'));
            }, true);
            document.addEventListener('click', e => {
                if (bottomHeader.classList.contains('is-mobile-open') && !header.contains(e.target)) {
                    setMobileMenu(false);
                }
            });
            document.addEventListener('keydown', e => {
                if (e.key === 'Escape' && bottomHeader.classList.contains('is-mobile-open')) {
                    setMobileMenu(false);
                }
            });
        }

        // Turn 'ELRS 1W & PCB' nav item into a clean dropdown (Overview + FAQ) across all 26 pages
        const elrsLink = bottomNav.querySelector('a.navPages-action[href="/edgetx-elrs/"]');
        if (elrsLink && !elrsLink.closest('.navPages-item').classList.contains('has-dropdown')) {
            const elrsLi = elrsLink.closest('.navPages-item');
            elrsLi.classList.add('has-dropdown');
            elrsLink.classList.remove('no-subMenu');
            elrsLink.classList.add('has-subMenu');
            if (!elrsLink.querySelector('.navPages-action-moreIcon')) {
                const iconSpan = document.createElement('span');
                iconSpan.className = 'icon navPages-action-moreIcon';
                iconSpan.setAttribute('aria-hidden', 'true');
                iconSpan.innerHTML = '<svg><use xlink:href="#icon-chevron-down"></use></svg>';
                elrsLink.appendChild(iconSpan);
            }
            const subDiv = document.createElement('div');
            subDiv.className = 'navPage-subMenu navPage-subMenu-horizontal';
            subDiv.innerHTML =
                '<div class="container"><ul class="navPage-subMenu-list">' +
                '<li class="navPage-subMenu-item-child"><a class="navPage-subMenu-action navPages-action tyvor-all-products" href="/edgetx-elrs/"><span>1W ELRS &amp; SaolaLink PCBs</span></a></li>' +
                '<li class="navPage-subMenu-item-child"><a class="navPage-subMenu-action navPages-action" href="/edgetx-faq/"><span>FAQ</span></a></li>' +
                '</ul></div>';
            elrsLi.appendChild(subDiv);
        }

        // Turn 'Download' nav item into a clean dropdown (WebDFU, Firmware Files, PDF Manuals) across all 26 pages
        const dlLink = bottomNav.querySelector('a.navPages-action[href="/download/"]');
        if (dlLink && !dlLink.closest('.navPages-item').classList.contains('has-dropdown')) {
            const dlLi = dlLink.closest('.navPages-item');
            dlLi.classList.add('has-dropdown');
            dlLink.classList.remove('no-subMenu');
            dlLink.classList.add('has-subMenu');
            if (!dlLink.querySelector('.navPages-action-moreIcon')) {
                const iconSpan = document.createElement('span');
                iconSpan.className = 'icon navPages-action-moreIcon';
                iconSpan.setAttribute('aria-hidden', 'true');
                iconSpan.innerHTML = '<svg><use xlink:href="#icon-chevron-down"></use></svg>';
                dlLink.appendChild(iconSpan);
            }
            const subDiv = document.createElement('div');
            subDiv.className = 'navPage-subMenu navPage-subMenu-horizontal';
            subDiv.innerHTML =
                '<div class="container"><ul class="navPage-subMenu-list">' +
                '<li class="navPage-subMenu-item-child"><a class="navPage-subMenu-action navPages-action tyvor-all-products" href="/flasher/"><span>Flash Firmware (WebDFU)</span></a></li>' +
                '<li class="navPage-subMenu-item-child"><a class="navPage-subMenu-action navPages-action" href="/download/"><span>TYVOR Firmware &amp; Files</span></a></li>' +
                '<li class="navPage-subMenu-item-child"><a class="navPage-subMenu-action navPages-action" href="/download/#docs"><span>Manuals &amp; PDF Guides</span></a></li>' +
                '</ul></div>';
            dlLi.appendChild(subDiv);
        }

        // Make dropdowns ('Products', 'TYVOR V1' & 'Download') toggle cleanly on click instead of navigating away immediately
        bottomNav.querySelectorAll('.navPages-item.has-dropdown').forEach(ddItem => {
            const trigger = ddItem.querySelector(':scope > .navPages-action');
            const subList = ddItem.querySelector('.navPage-subMenu-list');
            if (subList && trigger && trigger.getAttribute('href') === '/shop/' && !subList.querySelector('.tyvor-all-products')) {
                const directMap = {
                    '/base-controller/': '/tyvor-v1-base/',
                    '/education-kit/': '/tyvor-edu-diy-kit/',
                    '/pro-gamepad/': '/tyvor-pro-gamepad/',
                    '/android-controller/': '/tyvor-tab-7/',
                    '/ground-control-station/': '/tyvor-gcs-10/'
                };
                subList.querySelectorAll('a[href]').forEach(a => {
                    const h = a.getAttribute('href');
                    if (directMap[h]) a.setAttribute('href', directMap[h]);
                });
                const allLi = document.createElement('li');
                allLi.className = 'navPage-subMenu-item-child';
                allLi.innerHTML = `<a class="navPage-subMenu-action navPages-action tyvor-all-products" href="${trigger.getAttribute('href')}"><span>All Products</span></a>`;
                subList.insertBefore(allLi, subList.firstChild);
            }
            if (trigger) {
                trigger.addEventListener('click', e => {
                    e.preventDefault();
                    const willOpen = !ddItem.classList.contains('is-open');
                    bottomNav.querySelectorAll('.navPages-item.has-dropdown.is-open').forEach(el => el.classList.remove('is-open'));
                    if (willOpen) ddItem.classList.add('is-open');
                });
            }
            ddItem.querySelectorAll('.navPage-subMenu a').forEach(subA => {
                subA.addEventListener('click', () => {
                    ddItem.classList.remove('is-open');
                });
            });
        });
        document.addEventListener('click', e => {
            if (!e.target.closest('.navPages-item.has-dropdown')) {
                bottomNav.querySelectorAll('.navPages-item.has-dropdown.is-open').forEach(el => el.classList.remove('is-open'));
            }
        });
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape') {
                bottomNav.querySelectorAll('.navPages-item.has-dropdown.is-open').forEach(el => el.classList.remove('is-open'));
            }
        });

        // Add clean tooltips to icon-only utility buttons
        const accountLink = header.querySelector('.topHeader-item.right .navUser-item--account .navUser-action');
        if (accountLink && !accountLink.getAttribute('title')) accountLink.setAttribute('title', 'Partner Portal');
        const wishLink = header.querySelector('.topHeader-item.right .navUser-item--wishlist .navUser-action');
        if (wishLink && !wishLink.getAttribute('title')) wishLink.setAttribute('title', 'Wish Lists');

        // Move search form into a clean expandable popover below the single bar
        if (quickSearch && rightActions) {
            const popover = document.createElement('div');
            popover.className = 'tyvor-search-popover';
            popover.setAttribute('role', 'search');

            const inner = document.createElement('div');
            inner.className = 'tyvor-search-popover-inner';
            inner.appendChild(quickSearch);

            const closeBtn = document.createElement('button');
            closeBtn.type = 'button';
            closeBtn.className = 'tyvor-search-close';
            closeBtn.setAttribute('aria-label', 'Close search');
            closeBtn.innerHTML = '&times;';
            inner.appendChild(closeBtn);

            popover.appendChild(inner);
            header.appendChild(popover);

            const searchLi = document.createElement('li');
            searchLi.className = 'navUser-item navUser-item--alt navUser-item--search';
            const toggleBtn = document.createElement('button');
            toggleBtn.type = 'button';
            toggleBtn.className = 'tyvor-search-toggle';
            toggleBtn.setAttribute('aria-label', 'Search products');
            toggleBtn.setAttribute('title', 'Search');
            toggleBtn.setAttribute('aria-expanded', 'false');
            toggleBtn.innerHTML = '<svg class="icon" aria-hidden="true"><use xlink:href="#icon-search-2"></use></svg>';
            searchLi.appendChild(toggleBtn);
            rightActions.insertBefore(searchLi, rightActions.firstChild);

            const setOpen = open => {
                popover.classList.toggle('is-open', open);
                toggleBtn.classList.toggle('is-active', open);
                toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
                if (open) {
                    const inp = popover.querySelector('input');
                    if (inp) setTimeout(() => inp.focus(), 30);
                }
            };

            toggleBtn.addEventListener('click', e => {
                e.preventDefault();
                e.stopPropagation();
                setOpen(!popover.classList.contains('is-open'));
            });

            closeBtn.addEventListener('click', () => setOpen(false));

            document.addEventListener('click', e => {
                if (popover.classList.contains('is-open') && !popover.contains(e.target) && !toggleBtn.contains(e.target)) {
                    setOpen(false);
                }
            });

            document.addEventListener('keydown', e => {
                if (e.key === 'Escape' && popover.classList.contains('is-open')) {
                    setOpen(false);
                }
            });
        }
    }

    /* ======================================================================
       Global EN / VI Language Switcher (All 26 Pages + 3D Scrollytelling)
       ====================================================================== */
    const LANG_KEY = 'tyvor_lang';
    const VI_DICT = {
        // Header & Navigation
        'Home': 'Trang chủ',
        'Products': 'Sản phẩm',
        'All Products': 'Tất cả sản phẩm',
        'TYVOR V1': 'TYVOR V1',
        'View TYVOR V1': 'Xem sản phẩm TYVOR V1',
        'FAQ': 'Hỏi đáp (FAQ)',
        'Flash Firmware (WebDFU)': 'Nạp Firmware (WebDFU)',
        'TYVOR Firmware & Files': 'Firmware TYVOR & Kho Tải',
        'Manuals & PDF Guides': 'Tài Liệu & Hướng Dẫn PDF',
        'Knowledge Base & FAQ': 'Kiến Thức & Hỏi Đáp (FAQ)',
        'ELRS 1W & PCB': 'ELRS 1W & Mạch PCB',
        'Download': 'Tải về',
        'Support': 'Hỗ trợ',
        'About Us': 'Về chúng tôi',
        'Base Controller': 'Tay cầm tiêu chuẩn',
        'Education DIY Kit': 'Bộ kit giáo dục DIY',
        'Pro Gamepad': 'Tay cầm Pro Gamepad',
        '7" Android Smart RC': 'Tay cầm Android 7"',
        '10" GCS Station': 'Trạm mặt đất GCS 10"',
        'Partner Portal': 'Cổng đối tác',
        'Wish Lists': 'Yêu thích',
        'Quote Cart': 'Báo giá',
        'Skip to main content': 'Chuyển đến nội dung chính',

        // Hero Slideshow
        'Aware in Control. 1W ExpressLRS in Your Palm.': 'Làm Chủ Điều Khiển. ExpressLRS 1W Trong Lòng Bàn Tay.',
        'TYVOR V1 (Base) — Built on SaolaLink V1 PCB with an integrated 1W ExpressLRS 2.4 GHz RF module, EdgeTX OS, and 4-bearing Hall-effect gimbals.': 'TYVOR V1 (Bản Tiêu Chuẩn) — Phát triển trên bo mạch SaolaLink V1 tích hợp mô-đun RF ExpressLRS 2.4 GHz 1W, hệ điều hành EdgeTX và cặp gimbal Hall 4 bạc đạn.',
        'Explore TYVOR V1': 'Khám phá TYVOR V1',
        'From DIY Kit to 10-Inch GCS.': 'Từ Bộ Kit DIY Đến Trạm Điều Khiển 10-Inch.',
        'Five purpose-built controllers unified by 1W ExpressLRS 2.4 GHz & SaolaLink V1/V2 PCBs: Edu DIY Kit, V1 Base, Pro Gamepad, Android Tab 7, and GCS 10.': 'Năm dòng tay điều khiển chuyên dụng dùng chung nền tảng ExpressLRS 2.4 GHz 1W & mạch SaolaLink V1/V2: Edu DIY Kit, V1 Base, Pro Gamepad, Android Tab 7 và GCS 10.',
        'View 5-Product Lineup': 'Xem 5 dòng sản phẩm',
        'Engineered in Vietnam by Saolatek.': 'Thiết Kế & Chế Tạo Tại Việt Nam Bởi Saolatek.',
        'Field-validated alongside Saolatek UAV platforms including Vatomus 850 and First Aid S1100 at Saigon Hi-Tech Park.': 'Kiểm chứng thực địa cùng các dòng UAV của Saolatek như Vatomus 850 và First Aid S1100 tại Khu Công nghệ cao TP.HCM.',
        'About Saolatek': 'Về Saolatek',

        // Homepage Sections & Product Cards
        '5 Product Pillars': '5 Dòng Sản Phẩm Chủ Lực',
        'View All': 'Xem tất cả',
        'TYVOR Hardware Lineup': 'Hệ Sinh Thái Phần Cứng TYVOR',
        'Compare All 5 Models': 'So sánh cả 5 mẫu',
        'Flagship · 1W': 'Chủ lực · 1W',
        'Edu DIY': 'Giáo dục DIY',
        'Request Quote': 'Yêu cầu báo giá',
        'Coming Soon': 'Sắp ra mắt',
        'TYVOR V1 (Base Edition) — 1W ExpressLRS 2.4 GHz Controller': 'TYVOR V1 (Bản Tiêu Chuẩn) — Tay Điều Khiển ExpressLRS 2.4 GHz 1W',
        'TYVOR Edu DIY Kit — Self-Assembly UAV Controller Kit': 'TYVOR Edu DIY Kit — Bộ Kit Tự Lắp Ráp Tay Điều Khiển UAV',
        'TYVOR Pro (Gamepad Edition) — Ergonomic 1W ELRS Controller': 'TYVOR Pro (Bản Gamepad) — Tay Điều Khiển 1W ELRS Công Thái Học',
        'TYVOR Tab 7 — 7-Inch Android Integrated Smart Controller': 'TYVOR Tab 7 — Tay Điều Khiển Thông Minh Tích Hợp Android 7 Inch',
        'TYVOR GCS 10 — 10-Inch Industrial Ground Control Station': 'TYVOR GCS 10 — Trạm Điều Khiển Mặt Đất Công Nghiệp 10 Inch',
        'Designed for the Field. Powered by 1W ELRS.': 'Sinh Ra Cho Thực Địa. Sức Mạnh Từ 1W ELRS.',
        'Every TYVOR controller is built around our in-house SaolaLink PCB architecture and integrated 1W ExpressLRS 2.4 GHz RF module — scaling seamlessly from our current TYVOR V1 Base to Edu DIY Kits, Pro Gamepads, 7-inch Android Smart RCs, and 10-inch Industrial GCS consoles.': 'Mọi tay điều khiển TYVOR đều xây dựng trên kiến trúc mạch SaolaLink tự chủ và mô-đun RF ExpressLRS 2.4 GHz 1W tích hợp — mở rộng liền mạch từ TYVOR V1 Base đến Edu DIY Kit, Pro Gamepad, Android 7 inch và Trạm GCS 10 inch.',
        'Inspect SaolaLink PCBs': 'Khám phá mạch SaolaLink',

        // Subscribe & Footer
        'Be the first to know': 'Nhận thông tin ra mắt sớm nhất',
        'Get launch notifications for TYVOR Edu DIY Kit, TYVOR Pro Gamepad, TYVOR Tab 7, and TYVOR GCS 10.': 'Đăng ký nhận thông báo mở bán TYVOR Edu DIY Kit, TYVOR Pro Gamepad, TYVOR Tab 7 và TYVOR GCS 10.',
        'Subscribe': 'Đăng ký',
        'TYVOR LINEUP': 'DÒNG SẢN PHẨM TYVOR',
        'TECHNOLOGY': 'CÔNG NGHỆ',
        'SUPPORT': 'HỖ TRỢ',
        'RESOURCES': 'TÀI NGUYÊN',
        'TYVOR V1 (Base)': 'TYVOR V1 (Tiêu chuẩn)',
        'TYVOR V1 Deep Dive': 'Chi tiết TYVOR V1',
        '1W ELRS & SaolaLink PCBs': '1W ELRS & Mạch SaolaLink',
        'Download Center': 'Trung tâm tải về',
        'Support & ODM/OEM': 'Hỗ trợ & ODM/OEM',
        'Contact Us': 'Liên hệ',
        'Warranty Policy': 'Chính sách bảo hành',
        'Privacy Policy': 'Chính sách bảo mật',
        'EdgeTX & 1W ELRS FAQ': 'Hỏi đáp EdgeTX & 1W ELRS',
        'Add to Quote Cart': 'Thêm vào giỏ báo giá',
        'Full Specs & Gallery': 'Thông số & Hình ảnh',
        'View Product': 'Xem sản phẩm',
        'Continue Browsing': 'Tiếp tục xem sản phẩm',
        'Proceed to Quote Request (Saolatek Sales)': 'Gửi yêu cầu báo giá (Kinh doanh Saolatek)'
    };

    const VI_PLACEHOLDERS = {
        'Search TYVOR V1, Edu Kit, Pro Gamepad, Tab 7, GCS 10...': 'Tìm TYVOR V1, Edu Kit, Pro Gamepad, Tab 7, GCS 10...',
        'Your email address': 'Nhập địa chỉ email của bạn'
    };
    const VI_TITLES = {};
    let i18nLoaded = false;

    function loadFullViDict() {
        if (i18nLoaded) return Promise.resolve();
        return fetch('/assets/tyvor/tyvor-i18n-vi.json')
            .then(r => (r.ok ? r.json() : null))
            .then(data => {
                if (!data) return;
                if (data.texts) Object.assign(VI_DICT, data.texts);
                if (data.placeholders) Object.assign(VI_PLACEHOLDERS, data.placeholders);
                if (data.titles) Object.assign(VI_TITLES, data.titles);
                i18nLoaded = true;
                if (window.TYVOR_LANG === 'vi') applyLanguage('vi');
            })
            .catch(() => { });
    }

    function applyLanguage(lang) {
        const normalized = lang === 'vi' ? 'vi' : 'en';
        window.TYVOR_LANG = normalized;
        try { localStorage.setItem(LANG_KEY, normalized); } catch (e) { }
        document.documentElement.lang = normalized;

        // Translate document title
        if (document.documentElement.dataset.tyvorEnTitle === undefined) {
            document.documentElement.dataset.tyvorEnTitle = document.title;
        }
        const origTitle = document.documentElement.dataset.tyvorEnTitle;
        if (VI_TITLES[origTitle]) {
            document.title = normalized === 'vi' ? VI_TITLES[origTitle] : origTitle;
        }

        // Translate elements tagged with explicit data-vi bilingual content
        document.querySelectorAll('[data-vi]').forEach(el => {
            if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;
            el.innerHTML = normalized === 'vi' ? el.dataset.vi : el.dataset.en;
        });

        // Translate text nodes losslessly with whitespace normalization
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
        let node;
        while ((node = walker.nextNode())) {
            const parent = node.parentElement;
            if (!parent || parent.tagName === 'SCRIPT' || parent.tagName === 'STYLE') continue;
            if (parent.closest('#tyvor-3d-story') || parent.closest('[data-vi]')) continue;

            const orig = node._tyvorEn !== undefined ? node._tyvorEn : node.nodeValue;
            const key = orig.replace(/\s+/g, ' ').trim();
            if (!key) continue;

            if (VI_DICT[key]) {
                if (node._tyvorEn === undefined) node._tyvorEn = orig;
                if (normalized === 'vi') {
                    const lead = (orig.match(/^\s*/) || [''])[0];
                    const trail = (orig.match(/\s*$/) || [''])[0];
                    node.nodeValue = lead + VI_DICT[key] + trail;
                } else {
                    node.nodeValue = node._tyvorEn;
                }
            }
        }

        // Translate input & textarea placeholders and submit values
        document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach(inp => {
            if (inp.dataset.tyvorEnPh === undefined) inp.dataset.tyvorEnPh = inp.getAttribute('placeholder') || '';
            const origPh = inp.dataset.tyvorEnPh;
            if (VI_PLACEHOLDERS[origPh]) {
                inp.setAttribute('placeholder', normalized === 'vi' ? VI_PLACEHOLDERS[origPh] : origPh);
            }
        });

        document.querySelectorAll('input[type="submit"][value]').forEach(inp => {
            if (inp.dataset.tyvorEnVal === undefined) inp.dataset.tyvorEnVal = inp.value;
            const origVal = inp.dataset.tyvorEnVal;
            if (VI_DICT[origVal]) {
                inp.value = normalized === 'vi' ? VI_DICT[origVal] : origVal;
            }
        });

        // Translate tooltips on header utility buttons
        document.querySelectorAll('header.header [title]').forEach(el => {
            if (el.dataset.tyvorEnTitleAttr === undefined) el.dataset.tyvorEnTitleAttr = el.getAttribute('title') || '';
            const origAttr = el.dataset.tyvorEnTitleAttr;
            if (VI_DICT[origAttr]) {
                el.setAttribute('title', normalized === 'vi' ? VI_DICT[origAttr] : origAttr);
            }
        });

        // Re-render dynamic JS views (Cart, Wishlist, Search) in the active language
        updateCartBadges();
        renderWishlistPage();
        initSearchPage();

        // Update active state on all EN/VI toggle buttons
        document.querySelectorAll('.tyvor-lang-btn').forEach(btn => {
            btn.classList.toggle('is-active', btn.dataset.tyvorLang === normalized);
        });

        window.dispatchEvent(new CustomEvent('tyvor:langchange', { detail: { lang: normalized } }));
    }

    function createLangSwitcher(extraClass) {
        const wrap = document.createElement('div');
        wrap.className = 'tyvor-lang-switch' + (extraClass ? ' ' + extraClass : '');
        wrap.setAttribute('role', 'group');
        wrap.setAttribute('aria-label', 'Language switcher');

        ['en', 'vi'].forEach(code => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'tyvor-lang-btn';
            btn.dataset.tyvorLang = code;
            btn.textContent = code.toUpperCase();
            btn.title = code === 'vi' ? 'Tiếng Việt' : 'English';
            btn.addEventListener('click', e => {
                e.preventDefault();
                e.stopPropagation();
                applyLanguage(code);
            });
            wrap.appendChild(btn);
        });
        return wrap;
    }

    function initLanguageSwitcher() {
        // Desktop unified header
        const rightActions = document.querySelector('header.header .halo-topHeader .topHeader-item.right .navUser-section');
        if (rightActions && !rightActions.querySelector('.tyvor-lang-switch')) {
            const li = document.createElement('li');
            li.className = 'navUser-item navUser-item--alt navUser-item--lang';
            li.appendChild(createLangSwitcher(''));
            rightActions.insertBefore(li, rightActions.firstChild);
        }

        // Mobile header
        const mobileRight = document.querySelector('header.header .halo-middleHeader .middleHeader-item--right');
        if (mobileRight && !mobileRight.querySelector('.tyvor-lang-switch--mobile')) {
            mobileRight.insertBefore(createLangSwitcher('tyvor-lang-switch--mobile'), mobileRight.firstChild);
        }

        let saved = 'en';
        try { saved = localStorage.getItem(LANG_KEY) || 'en'; } catch (e) { }
        applyLanguage(saved);
        loadFullViDict();
    }

    document.addEventListener('DOMContentLoaded', () => {
        initUnifiedHeader();
        initLanguageSwitcher();
        initHeroSlideshow();
        initQuickSearch();
        initSearchPage();
        initProductGalleryAndTabs();
        initForms();
        updateCartBadges();
        renderWishlistPage();
    });
})();
