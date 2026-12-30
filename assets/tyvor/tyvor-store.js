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
            hoverImg: '/assets/tyvor/products/rear-grip-2.jpg',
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
    const THEME_KEY = 'tyvor_theme';

    // Apply saved theme immediately to avoid flash on navigation
    (function () {
        try {
            const savedTheme = localStorage.getItem(THEME_KEY);
            if (savedTheme === 'dark') {
                document.documentElement.setAttribute('data-theme', 'dark');
            }
        } catch (e) { }
    })();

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

    function updateCartQty(productId, delta) {
        const cart = loadList(CART_KEY);
        const item = cart.find(i => i.id === productId);
        if (!item) return;
        item.qty = Math.max(1, (item.qty || 1) + delta);
        saveList(CART_KEY, cart);
        updateCartBadges();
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
                '<td><div style="display:inline-flex;align-items:center;gap:6px;">' +
                '<button type="button" class="button" data-tyvor-qty-dec="' + p.id + '" style="padding:2px 9px;min-width:28px;font-size:14px;">−</button>' +
                '<strong style="min-width:22px;text-align:center;">' + item.qty + '</strong>' +
                '<button type="button" class="button" data-tyvor-qty-inc="' + p.id + '" style="padding:2px 9px;min-width:28px;font-size:14px;">+</button>' +
                '</div></td>' +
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

        // 2-Tab Product Quote & Project / ODM-OEM Quote on /contact-us/
        const qTabs = document.querySelectorAll('[data-quote-tab]');
        const qPanes = document.querySelectorAll('[data-quote-pane]');
        if (qTabs.length) {
            function activateQuoteTab(key) {
                qTabs.forEach(b => b.classList.toggle('is-active', b.getAttribute('data-quote-tab') === key));
                qPanes.forEach(p => p.classList.toggle('is-active', p.getAttribute('data-quote-pane') === key));
            }
            qTabs.forEach(b => b.addEventListener('click', () => activateQuoteTab(b.getAttribute('data-quote-tab'))));
            const mode = new URLSearchParams(window.location.search).get('mode');
            if (mode === 'project') activateQuoteTab('project');
        }

        const qItemsList = document.getElementById('q-items-list');
        const qItemsSummary = document.getElementById('q-items-summary');
        function renderQuoteItemsBox() {
            if (!qItemsList) return;
            const cart = loadList(CART_KEY);
            const totalQty = cart.reduce((s, i) => s + (i.qty || 1), 0);
            if (qItemsSummary) {
                qItemsSummary.textContent = totalQty + ' ' + t(totalQty === 1 ? 'unit' : 'units', 'bộ');
            }
            if (!cart.length) {
                qItemsList.innerHTML = '<div style="font-size:12.5px;color:#5b6b84;padding:4px 0;">' +
                    t('No products selected yet — choose a model below and click "+ Add".', 'Chưa chọn sản phẩm nào — hãy chọn mẫu bên dưới rồi bấm "+ Thêm".') + '</div>';
                return;
            }
            qItemsList.innerHTML = cart.map(item => {
                const p = findProduct(item.id);
                return '<div class="q-item-row">' +
                    '<div><strong>' + p.shortName + '</strong> <span style="font-size:11.5px;color:#5b6b84;">(' + p.sku + ')</span></div>' +
                    '<div class="q-qty">' +
                    '<button type="button" data-q-dec="' + p.id + '">−</button>' +
                    '<span>' + (item.qty || 1) + '</span>' +
                    '<button type="button" data-q-inc="' + p.id + '">+</button>' +
                    '<button type="button" data-q-rm="' + p.id + '" title="Remove" style="color:#d90429;">&times;</button>' +
                    '</div></div>';
            }).join('');
        }
        if (qItemsList) {
            renderQuoteItemsBox();
            qItemsList.addEventListener('click', e => {
                const dec = e.target.getAttribute('data-q-dec');
                const inc = e.target.getAttribute('data-q-inc');
                const rm = e.target.getAttribute('data-q-rm');
                if (dec) { updateCartQty(dec, -1); renderQuoteItemsBox(); }
                else if (inc) { updateCartQty(inc, 1); renderQuoteItemsBox(); }
                else if (rm) { removeFromCart(rm); renderQuoteItemsBox(); }
            });
            const qAddBtn = document.getElementById('q-add-btn');
            const qAddSel = document.getElementById('q-add-select');
            if (qAddBtn && qAddSel) {
                qAddBtn.addEventListener('click', () => {
                    addToCart(qAddSel.value, 1);
                    renderQuoteItemsBox();
                });
            }
        }

        let quoteAuthChecked = false;
        let quoteAuthUser = null;
        let quoteAuthPromise = null;
        let authDrawerNextUrl = '';

        const GOOGLE_SVG =
            '<svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">' +
            '<path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>' +
            '<path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>' +
            '<path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>' +
            '<path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>' +
            '</svg>';

        function ensureAuthDrawer() {
            let drawer = document.getElementById('tyvor-auth-drawer');
            if (drawer) return drawer;

            const backdrop = document.createElement('div');
            backdrop.id = 'tyvor-auth-backdrop';
            backdrop.className = 'tyvor-auth-backdrop';
            backdrop.addEventListener('click', closeAuthDrawer);

            drawer = document.createElement('aside');
            drawer.id = 'tyvor-auth-drawer';
            drawer.className = 'tyvor-auth-drawer';
            drawer.setAttribute('aria-hidden', 'true');

            document.body.appendChild(backdrop);
            document.body.appendChild(drawer);
            document.addEventListener('keydown', e => {
                if (e.key === 'Escape') closeAuthDrawer();
            });
            return drawer;
        }

        function closeAuthDrawer() {
            const drawer = document.getElementById('tyvor-auth-drawer');
            const backdrop = document.getElementById('tyvor-auth-backdrop');
            if (drawer) {
                if (document.activeElement && drawer.contains(document.activeElement)) {
                    document.activeElement.blur();
                }
                drawer.classList.remove('is-open');
                drawer.setAttribute('aria-hidden', 'true');
            }
            if (backdrop) backdrop.classList.remove('is-open');
        }

        function renderAuthDrawer(mode) {
            const drawer = ensureAuthDrawer();
            const isReg = mode === 'register';
            const nextParam = authDrawerNextUrl ? '?next=' + encodeURIComponent(authDrawerNextUrl) : '';

            drawer.innerHTML =
                '<div class="tyvor-auth-drawer-head">' +
                    '<h2>' + (isReg ? t('Create Account', 'Tạo Tài Khoản') : t('Log In', 'Đăng Nhập')) + '</h2>' +
                    '<button type="button" class="tyvor-auth-close" aria-label="Close">&times;</button>' +
                '</div>' +
                '<div id="tyvor-drawer-err" class="tyvor-auth-err"></div>' +
                (isReg
                    ? '<form id="tyvor-drawer-reg-form">' +
                        '<div class="tyvor-auth-field"><label>' + t('Full Name *', 'Họ và tên *') + '</label><input class="tyvor-auth-input" name="full_name" required type="text" placeholder="' + t('Nguyen Van A', 'Nguyễn Văn A') + '"/></div>' +
                        '<div class="tyvor-auth-field"><label>' + t('Company / Organization *', 'Công ty / Tổ chức *') + '</label><input class="tyvor-auth-input" name="company" required type="text" placeholder="' + t('Company or University', 'Công ty / Trường đại học') + '"/></div>' +
                        '<div class="tyvor-auth-field"><label>' + t('Phone / Zalo', 'Số điện thoại / Zalo') + '</label><input class="tyvor-auth-input" name="phone" type="tel" placeholder="+84 ..."/></div>' +
                        '<div class="tyvor-auth-field"><label>' + t('Email Address *', 'Địa chỉ Email *') + '</label><input class="tyvor-auth-input" name="email" required type="email" placeholder="partner@company.com"/></div>' +
                        '<div class="tyvor-auth-field"><label>' + t('Password (min 6 chars) *', 'Mật khẩu (tối thiểu 6 ký tự) *') + '</label><input class="tyvor-auth-input" name="password" required minlength="6" type="password" placeholder="••••••••"/></div>' +
                        '<button type="submit" class="tyvor-auth-submit">' + t('Create Account', 'Tạo Tài Khoản') + '</button>' +
                      '</form>' +
                      '<div class="tyvor-auth-switch"><button type="button" id="tyvor-drawer-to-login" class="tyvor-auth-switch-btn">' + t('Back to Login', 'Quay lại Đăng Nhập') + '</button></div>'
                    : '<form id="tyvor-drawer-login-form">' +
                        '<div class="tyvor-auth-field"><label>' + t('Email Address', 'Địa chỉ Email') + '</label><input class="tyvor-auth-input" name="email" required type="email" placeholder="Email"/></div>' +
                        '<div class="tyvor-auth-field"><label>' + t('Password', 'Mật khẩu') + '</label><input class="tyvor-auth-input" name="password" required type="password" placeholder="' + t('Password', 'Mật khẩu') + '"/></div>' +
                        '<button type="submit" class="tyvor-auth-submit">' + t('Login', 'Đăng Nhập') + '</button>' +
                      '</form>' +
                      '<div class="tyvor-auth-divider"><span>' + t('or', 'hoặc') + '</span></div>' +
                      '<a href="/api/auth/google' + nextParam + '" class="tyvor-auth-google">' + GOOGLE_SVG + '<span>' + t('Continue with Google', 'Tiếp tục với Google') + '</span></a>' +
                      '<div class="tyvor-auth-switch"><button type="button" id="tyvor-drawer-to-reg" class="tyvor-auth-switch-btn">' + t('Create an account', 'Tạo tài khoản mới') + '</button></div>');

            drawer.querySelector('.tyvor-auth-close')?.addEventListener('click', closeAuthDrawer);
            drawer.querySelector('#tyvor-drawer-to-reg')?.addEventListener('click', () => renderAuthDrawer('register'));
            drawer.querySelector('#tyvor-drawer-to-login')?.addEventListener('click', () => renderAuthDrawer('login'));

            const errBox = drawer.querySelector('#tyvor-drawer-err');
            const showErr = msg => {
                if (!errBox) return;
                errBox.textContent = msg;
                errBox.style.display = 'block';
            };

            const onAuthSuccess = user => {
                quoteAuthChecked = true;
                quoteAuthUser = user;
                closeAuthDrawer();
                if (authDrawerNextUrl && authDrawerNextUrl !== (window.location.pathname + window.location.search)) {
                    window.location.href = authDrawerNextUrl;
                } else if (user && user.role === 'admin' && !authDrawerNextUrl) {
                    window.location.href = '/admin/';
                } else {
                    autofillQuoteFormsFromUser();
                    showToast(t('Signed in successfully!', 'Đăng nhập thành công!'));
                }
            };

            drawer.querySelector('#tyvor-drawer-login-form')?.addEventListener('submit', async e => {
                e.preventDefault();
                const fd = new FormData(e.target);
                try {
                    const resp = await fetch('/api/auth/login', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        credentials: 'same-origin',
                        body: JSON.stringify({
                            email: (fd.get('email') || '').toString().trim(),
                            password: (fd.get('password') || '').toString()
                        })
                    });
                    const data = await resp.json().catch(() => ({}));
                    if (resp.ok && data.ok) {
                        onAuthSuccess(data.user);
                    } else {
                        showErr(data.error || t('Invalid email or password.', 'Sai email hoặc mật khẩu.'));
                    }
                } catch (_) {
                    showErr(t('Unable to reach backend API.', 'Không kết nối được máy chủ Backend.'));
                }
            });

            drawer.querySelector('#tyvor-drawer-reg-form')?.addEventListener('submit', async e => {
                e.preventDefault();
                const fd = new FormData(e.target);
                try {
                    const resp = await fetch('/api/auth/register', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        credentials: 'same-origin',
                        body: JSON.stringify({
                            full_name: (fd.get('full_name') || '').toString().trim(),
                            company: (fd.get('company') || '').toString().trim(),
                            phone: (fd.get('phone') || '').toString().trim(),
                            email: (fd.get('email') || '').toString().trim(),
                            password: (fd.get('password') || '').toString()
                        })
                    });
                    const data = await resp.json().catch(() => ({}));
                    if (resp.ok && data.ok) {
                        onAuthSuccess(data.user);
                    } else {
                        showErr(data.error || t('Registration failed.', 'Đăng ký thất bại.'));
                    }
                } catch (_) {
                    showErr(t('Unable to reach backend API.', 'Không kết nối được máy chủ Backend.'));
                }
            });
        }

        function openAuthDrawer(nextUrl, mode) {
            authDrawerNextUrl = nextUrl || '';
            renderAuthDrawer(mode || 'login');
            const drawer = document.getElementById('tyvor-auth-drawer');
            const backdrop = document.getElementById('tyvor-auth-backdrop');
            requestAnimationFrame(() => {
                if (backdrop) backdrop.classList.add('is-open');
                if (drawer) {
                    drawer.classList.add('is-open');
                    drawer.setAttribute('aria-hidden', 'false');
                }
            });
        }

        function redirectToLoginForQuote(customNext) {
            const nextPath = customNext || (window.location.pathname + window.location.search);
            openAuthDrawer(nextPath, 'login');
        }

        function autofillQuoteFormsFromUser() {
            if (!quoteAuthUser) return;
            const forms = [
                document.getElementById('tyvor-product-quote-form'),
                document.getElementById('tyvor-project-quote-form')
            ].filter(Boolean);
            forms.forEach(form => {
                const setIfEmpty = (sel, val) => {
                    if (!val) return;
                    const el = form.querySelector(sel);
                    if (el && !el.value) el.value = val;
                };
                setIfEmpty('input[name="name"]', quoteAuthUser.full_name);
                setIfEmpty('input[name="email"]', quoteAuthUser.email);
                setIfEmpty('input[name="phone"]', quoteAuthUser.phone);
                setIfEmpty('input[name="company"]', quoteAuthUser.company);
            });
        }

        // Check session once so we can auto-fill quote forms or open Oxbot-style login drawer
        quoteAuthPromise = fetch('/api/auth/me', { credentials: 'same-origin' })
            .then(r => (r.ok && (r.headers.get('content-type') || '').includes('application/json')) ? r.json() : null)
            .then(data => {
                quoteAuthChecked = true;
                quoteAuthUser = (data && data.authenticated && data.user) ? data.user : null;
                autofillQuoteFormsFromUser();
                return quoteAuthUser;
            })
            .catch(() => {
                quoteAuthChecked = true;
                return null;
            });

        // Clicking Account icon in header (on any page except /login/) or Proceed to Quote blurs the current page and opens the right-side Login drawer
        document.addEventListener('click', async e => {
            const quoteLink = e.target.closest('a[href="/contact-us/?inquiry=cart"]');
            if (quoteLink) {
                if (!quoteAuthChecked && quoteAuthPromise) {
                    e.preventDefault();
                    const u = await quoteAuthPromise;
                    if (u) {
                        window.location.href = '/contact-us/?inquiry=cart';
                    } else {
                        openAuthDrawer('/contact-us/?inquiry=cart', 'login');
                    }
                    return;
                }
                if (!quoteAuthUser) {
                    e.preventDefault();
                    openAuthDrawer('/contact-us/?inquiry=cart', 'login');
                }
                return;
            }
            const loginLink = e.target.closest('header.header a[href="/login/"], .halo-menu-sidebar a[href="/login/"]');
            if (loginLink && window.location.pathname !== '/login/') {
                if (!quoteAuthChecked && quoteAuthPromise) {
                    e.preventDefault();
                    const u = await quoteAuthPromise;
                    if (u) {
                        window.location.href = '/login/';
                    } else {
                        openAuthDrawer(window.location.pathname + window.location.search, 'login');
                    }
                    return;
                }
                if (!quoteAuthUser) {
                    e.preventDefault();
                    openAuthDrawer(window.location.pathname + window.location.search, 'login');
                }
            }
        });

        async function submitQuotePayload(payload, statusEl, formEl, clearCartAfter) {
            if (quoteAuthChecked && !quoteAuthUser) {
                redirectToLoginForQuote();
                return;
            }
            try {
                const resp = await fetch('/api/quotes', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                    credentials: 'same-origin',
                    body: JSON.stringify(payload)
                });
                const data = await resp.json().catch(() => ({}));
                if (resp.status === 401 || data.code === 'AUTH_REQUIRED') {
                    redirectToLoginForQuote();
                    return;
                }
                if (resp.ok && data.ok) {
                    if (clearCartAfter) {
                        saveList(CART_KEY, []);
                        updateCartBadges();
                        renderQuoteItemsBox();
                    }
                    if (statusEl) {
                        statusEl.style.display = 'block';
                        statusEl.innerHTML = t(
                            'Request saved! Reference code: <strong>' + data.quote_code + '</strong>. Saolatek team will respond via email/phone shortly.',
                            'Đã gửi thành công! Mã hồ sơ: <strong>' + data.quote_code + '</strong>. Đội ngũ Saolatek sẽ liên hệ báo giá sớm nhất.'
                        );
                    }
                    showToast(t('Quote ' + data.quote_code + ' submitted!', 'Đã gửi báo giá ' + data.quote_code + '!'));
                    formEl.reset();
                    autofillQuoteFormsFromUser();
                    return;
                }
                showToast(data.error || t('Please check required fields.', 'Vui lòng kiểm tra lại thông tin bắt buộc.'));
            } catch (_) {
                showToast(t('Unable to reach backend API.', 'Không kết nối được máy chủ Backend.'));
            }
        }

        const pqForm = document.getElementById('tyvor-product-quote-form');
        if (pqForm) {
            pqForm.addEventListener('submit', async e => {
                e.preventDefault();
                const fd = new FormData(pqForm);
                let cart = loadList(CART_KEY);
                if (!cart.length) {
                    const sel = document.getElementById('q-add-select');
                    if (sel && sel.value) cart = [{ id: sel.value, qty: 1 }];
                }
                const items = cart.map(c => {
                    const p = findProduct(c.id);
                    return { id: p.id, sku: p.sku, name: p.shortName, qty: c.qty || 1 };
                });
                await submitQuotePayload({
                    quote_type: 'product',
                    name: (fd.get('name') || '').toString().trim(),
                    email: (fd.get('email') || '').toString().trim(),
                    phone: (fd.get('phone') || '').toString().trim(),
                    company: (fd.get('company') || '').toString().trim(),
                    customer_type: (fd.get('customer_type') || '').toString().trim(),
                    notes: (fd.get('notes') || '').toString().trim(),
                    items
                }, document.getElementById('tyvor-pq-status'), pqForm, true);
            });
        }

        const pjForm = document.getElementById('tyvor-project-quote-form');
        if (pjForm) {
            pjForm.addEventListener('submit', async e => {
                e.preventDefault();
                const fd = new FormData(pjForm);
                await submitQuotePayload({
                    quote_type: 'project',
                    name: (fd.get('name') || '').toString().trim(),
                    company: (fd.get('company') || '').toString().trim(),
                    email: (fd.get('email') || '').toString().trim(),
                    phone: (fd.get('phone') || '').toString().trim(),
                    project_scope: (fd.get('project_scope') || '').toString().trim(),
                    quantity_tier: (fd.get('quantity_tier') || '').toString().trim(),
                    timeline: (fd.get('timeline') || '').toString().trim(),
                    budget_range: (fd.get('budget_range') || '').toString().trim(),
                    notes: (fd.get('notes') || '').toString().trim(),
                    items: []
                }, document.getElementById('tyvor-pj-status'), pjForm, false);
            });
        }

        const contactForm = document.getElementById('tyvor-contact-form');
        if (contactForm) {
            contactForm.addEventListener('submit', async e => {
                e.preventDefault();
                const fd = new FormData(contactForm);
                const name = (fd.get('contact_fullname') || fd.get('name') || '').toString().trim();
                const company = (fd.get('contact_company') || fd.get('company') || '').toString().trim();
                const email = (fd.get('contact_email') || fd.get('email') || '').toString().trim();
                const phone = (fd.get('contact_phone') || fd.get('phone') || '').toString().trim();
                const topic = (fd.get('contact_topic') || fd.get('topic') || 'TYVOR Quote / Technical Inquiry').toString().trim();
                const message = (fd.get('contact_question') || fd.get('message') || '').toString().trim();
                const statusEl = document.getElementById('tyvor-contact-status');

                const cart = loadList(CART_KEY);
                const isQuote = cart.length > 0 || new URLSearchParams(window.location.search).get('inquiry') === 'cart';
                const endpoint = isQuote ? '/api/quotes' : '/api/contact';
                const payload = isQuote
                    ? {
                        name, company, email, phone, notes: (topic ? '[' + topic + '] ' : '') + message,
                        items: cart.map(c => {
                            const p = findProduct(c.id);
                            return { id: p.id, sku: p.sku, name: p.shortName, qty: c.qty || 1 };
                        })
                    }
                    : { name, company, email, phone, topic, message };

                let savedOnline = false;
                let quoteCode = '';
                try {
                    const resp = await fetch(endpoint, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                        credentials: 'same-origin',
                        body: JSON.stringify(payload)
                    });
                    if (isQuote && resp.status === 401) {
                        redirectToLoginForQuote();
                        return;
                    }
                    const ct = resp.headers.get('content-type') || '';
                    if (resp.ok && ct.includes('application/json')) {
                        const data = await resp.json();
                        if (data && data.ok) {
                            savedOnline = true;
                            quoteCode = data.quote_code || '';
                            if (isQuote && cart.length > 0) {
                                saveList(CART_KEY, []);
                                updateCartBadges();
                            }
                        }
                    }
                } catch (_) { }

                if (savedOnline) {
                    if (statusEl) {
                        statusEl.style.display = 'block';
                        statusEl.innerHTML = quoteCode
                            ? t(
                                'Quote request saved! Reference code: <strong>' + quoteCode + '</strong>. Saolatek sales (contact@saolatek.vn) will respond shortly.',
                                'Đã gửi yêu cầu báo giá thành công! Mã đơn: <strong>' + quoteCode + '</strong>. Đội ngũ kinh doanh Saolatek sẽ liên hệ sớm nhất.'
                            )
                            : t(
                                'Message received! Our Saolatek engineering & sales team will get back to you shortly.',
                                'Đã tiếp nhận tin nhắn! Đội ngũ kỹ thuật & kinh doanh Saolatek sẽ phản hồi bạn sớm nhất.'
                            );
                    }
                    showToast(quoteCode
                        ? t('Quote ' + quoteCode + ' submitted!', 'Đã gửi báo giá ' + quoteCode + '!')
                        : t('Message sent to Saolatek!', 'Đã gửi tin nhắn tới Saolatek!'));
                    contactForm.reset();
                    return;
                }

                // Graceful mailto fallback when running on static-only server
                const mailSubject = encodeURIComponent('[TYVOR] ' + topic + (name ? ' — ' + name : ''));
                const mailBody = encodeURIComponent(
                    'Name: ' + name + '\nEmail: ' + email + '\nTopic: ' + topic + '\n\nMessage:\n' + message
                );
                const mailtoHref = 'mailto:contact@saolatek.vn?subject=' + mailSubject + '&body=' + mailBody;
                if (statusEl) {
                    statusEl.style.display = 'block';
                    statusEl.innerHTML =
                        t(
                            'Your inquiry is ready. Click below to send via your email app to <strong>contact@saolatek.vn</strong> or call <strong>+84 586 721 021</strong>.',
                            'Yêu cầu đã sẵn sàng. Bấm nút dưới để gửi qua ứng dụng email tới <strong>contact@saolatek.vn</strong> hoặc gọi <strong>+84 586 721 021</strong>.'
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
            const loginCard = document.getElementById('tyvor-login-card') || loginForm.closest('.tyvor-section-card');
            const registerCard = document.getElementById('tyvor-register-card');
            const grid = document.getElementById('tyvor-auth-shell') || (loginCard ? loginCard.parentElement : null);
            const loginStatusEl = document.getElementById('tyvor-login-status');

            const showRegBtn = document.getElementById('tyvor-show-register-btn');
            const showLoginBtn = document.getElementById('tyvor-show-login-btn');
            function setAuthCardMode(mode) {
                if (!loginCard || !registerCard) return;
                const isReg = mode === 'register';
                loginCard.style.display = isReg ? 'none' : 'block';
                registerCard.style.display = isReg ? 'block' : 'none';
            }
            if (showRegBtn) showRegBtn.addEventListener('click', () => setAuthCardMode('register'));
            if (showLoginBtn) showLoginBtn.addEventListener('click', () => setAuthCardMode('login'));
            try {
                if (new URLSearchParams(window.location.search).get('mode') === 'register') {
                    setAuthCardMode('register');
                }
            } catch (_) { }

            let safeNextUrl = '';
            // Handle Google OAuth callback status/error & login-required return URL
            try {
                const qp = new URLSearchParams(window.location.search);
                const rawNext = (qp.get('next') || '').trim();
                if (rawNext.startsWith('/') && !rawNext.startsWith('//') && !rawNext.startsWith('/api/')) {
                    safeNextUrl = rawNext;
                    const gBtn = document.getElementById('tyvor-google-login-btn');
                    if (gBtn) gBtn.href = '/api/auth/google?next=' + encodeURIComponent(safeNextUrl);
                }
                const authErr = qp.get('auth_error');
                const authOk = qp.get('auth');
                const reason = qp.get('reason');
                if (authErr) {
                    const errMap = {
                        google_not_configured: t(
                            'Google Sign-In is not configured yet. Add GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in .dev.vars (or Cloudflare Pages settings).',
                            'Đăng nhập Google chưa được cấu hình. Hãy thêm GOOGLE_CLIENT_ID và GOOGLE_CLIENT_SECRET vào file .dev.vars (hoặc cài đặt Cloudflare Pages).'
                        ),
                        google_cancelled: t('Google Sign-In was cancelled.', 'Bạn đã hủy đăng nhập bằng Google.'),
                        google_state_mismatch: t('Security session expired. Please try signing in with Google again.', 'Phiên xác thực đã hết hạn. Vui lòng thử đăng nhập Google lại.'),
                        google_email_unverified: t('Your Google account email is not verified.', 'Email Google của bạn chưa được xác minh.'),
                        account_disabled: t('This account has been disabled.', 'Tài khoản này đã bị khóa.'),
                        google_failed: t('Google Sign-In failed. Please try again.', 'Đăng nhập Google thất bại. Vui lòng thử lại.')
                    };
                    const msgText = errMap[authErr] || errMap.google_failed;
                    if (loginStatusEl) {
                        loginStatusEl.textContent = msgText;
                        loginStatusEl.style.display = 'block';
                    }
                    showToast(msgText);
                    window.history.replaceState({}, '', window.location.pathname);
                } else if (reason === 'quote_required') {
                    const msgText = t(
                        'Please sign in or create an account to place an order or request a quote.',
                        'Vui lòng đăng nhập hoặc tạo tài khoản để mua hàng và gửi yêu cầu báo giá.'
                    );
                    if (loginStatusEl) {
                        loginStatusEl.style.background = '#eff6ff';
                        loginStatusEl.style.borderColor = '#bfdbfe';
                        loginStatusEl.style.color = '#1e3a8a';
                        loginStatusEl.textContent = msgText;
                        loginStatusEl.style.display = 'block';
                    }
                } else if (authOk === 'google_ok') {
                    showToast(t('Signed in with Google!', 'Đăng nhập bằng Google thành công!'));
                    window.history.replaceState({}, '', window.location.pathname);
                }
            } catch (_) { }

            let cachedPartnerSession = null;

            function escPortal(s) {
                return String(s || '')
                    .replace(/&/g, '&amp;')
                    .replace(/</g, '&lt;')
                    .replace(/>/g, '&gt;')
                    .replace(/"/g, '&quot;');
            }

            function formatQuoteItems(itemsJson) {
                try {
                    const arr = JSON.parse(itemsJson || '[]');
                    if (Array.isArray(arr) && arr.length) {
                        return arr.map(it => escPortal(it.name || it.sku || it.id) + ' × ' + (it.qty || 1)).join(', ');
                    }
                } catch (_) { }
                return t('Project / ODM-OEM Inquiry', 'Yêu cầu dự án / ODM-OEM');
            }

            function formatQuoteStatus(st) {
                const key = String(st || 'new').toLowerCase();
                const map = {
                    new: t('New', 'Mới'),
                    contacted: t('Contacted', 'Đã liên hệ'),
                    quoted: t('Quoted', 'Đã báo giá'),
                    closed: t('Closed', 'Hoàn tất')
                };
                const cls = map[key] ? 'tyvor-qstatus--' + key : 'tyvor-qstatus--new';
                return '<span class="tyvor-qstatus ' + cls + '">' + (map[key] || escPortal(st)) + '</span>';
            }

            function renderPartnerSession(data) {
                if (!data || !data.authenticated || !data.user || !grid) return;
                const u = data.user;
                const quotes = Array.isArray(data.quotes) ? data.quotes : [];

                const displayName = u.full_name || u.email || 'Partner';
                const avatarHtml = u.avatar_url
                    ? '<img class="tyvor-portal-avatar" src="' + escPortal(u.avatar_url) + '" alt="" referrerpolicy="no-referrer"/>'
                    : '';

                const metaParts = [u.email, u.company, u.phone].filter(Boolean);
                const countText = quotes.length
                    ? quotes.length + ' ' + t(quotes.length === 1 ? 'request' : 'requests', 'yêu cầu')
                    : '';

                const quotesBody = quotes.length
                    ? '<div class="tyvor-portal-table-wrap"><table class="tyvor-portal-table">' +
                      '<thead><tr>' +
                      '<th>' + t('Quote Code', 'Mã báo giá') + '</th>' +
                      '<th>' + t('Items', 'Sản phẩm') + '</th>' +
                      '<th>' + t('Status', 'Trạng thái') + '</th>' +
                      '<th>' + t('Notes', 'Ghi chú') + '</th>' +
                      '<th>' + t('Date', 'Ngày gửi') + '</th>' +
                      '</tr></thead><tbody>' +
                      quotes.map(q => {
                          const dateStr = String(q.created_at || '').slice(0, 10);
                          return '<tr>' +
                              '<td class="tyvor-portal-code">' + escPortal(q.quote_code) + '</td>' +
                              '<td>' + formatQuoteItems(q.items_json) + '</td>' +
                              '<td>' + formatQuoteStatus(q.status) + '</td>' +
                              '<td>' + (q.notes ? escPortal(q.notes) : '—') + '</td>' +
                              '<td class="tyvor-portal-date">' + escPortal(dateStr) + '</td>' +
                              '</tr>';
                      }).join('') +
                      '</tbody></table></div>'
                    : '<p class="tyvor-portal-empty">' + t('No quote requests yet.', 'Chưa có yêu cầu báo giá nào.') + '</p>';

                document.body.classList.remove('tyvor-login-page-docked');
                document.querySelector('.tyvor-login-stage')?.remove();
                grid.removeAttribute('style');
                grid.className = 'tyvor-portal-shell';
                grid.innerHTML =
                    '<aside class="tyvor-portal-card">' +
                        '<div class="tyvor-portal-profile-head">' +
                            avatarHtml +
                            '<div>' +
                                '<h2 class="tyvor-portal-name">' + escPortal(displayName) + '</h2>' +
                                (u.role === 'admin' ? '<div class="tyvor-portal-sub">Admin</div>' : '') +
                            '</div>' +
                        '</div>' +
                        '<div class="tyvor-portal-meta">' +
                            metaParts.map(m => '<div>' + escPortal(m) + '</div>').join('') +
                        '</div>' +
                        '<div class="tyvor-portal-actions">' +
                            (u.role === 'admin'
                                ? '<a href="/admin/" class="tyvor-portal-btn tyvor-portal-btn--primary">' + t('Admin Console', 'Trang quản trị') + '</a>'
                                : '<a href="/contact-us/" class="tyvor-portal-btn tyvor-portal-btn--primary">' + t('Request Quote', 'Yêu cầu báo giá') + '</a>') +
                            '<button type="button" id="tyvor-logout-btn" class="tyvor-portal-btn">' + t('Sign Out', 'Đăng xuất') + '</button>' +
                        '</div>' +
                    '</aside>' +
                    '<section class="tyvor-portal-card">' +
                        '<div class="tyvor-portal-main-head">' +
                            '<h2>' + t('Quote History', 'Lịch sử báo giá') + '</h2>' +
                            (countText ? '<span class="tyvor-portal-count">' + countText + '</span>' : '') +
                        '</div>' +
                        quotesBody +
                    '</section>';

                const outBtn = document.getElementById('tyvor-logout-btn');
                if (outBtn) {
                    outBtn.addEventListener('click', async () => {
                        await fetch('/api/auth/logout', { method: 'POST', credentials: 'same-origin' });
                        window.location.reload();
                    });
                }
            }

            window.addEventListener('tyvor:langchange', () => {
                if (cachedPartnerSession) renderPartnerSession(cachedPartnerSession);
            });

            async function refreshPartnerSession() {
                try {
                    const resp = await fetch('/api/auth/me', { credentials: 'same-origin' });
                    if (!resp.ok || !(resp.headers.get('content-type') || '').includes('application/json')) return;
                    const data = await resp.json();
                    if (data && data.authenticated && data.user && grid) {
                        cachedPartnerSession = data;
                        renderPartnerSession(data);
                    }
                } catch (_) { }
            }
            refreshPartnerSession();

            loginForm.addEventListener('submit', async e => {
                e.preventDefault();
                const email = (document.getElementById('login_email')?.value || '').trim();
                const password = document.getElementById('login_pass')?.value || '';
                try {
                    const resp = await fetch('/api/auth/login', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        credentials: 'same-origin',
                        body: JSON.stringify({ email, password })
                    });
                    const data = await resp.json().catch(() => ({}));
                    if (resp.ok && data.ok) {
                        showToast(t('Signed in successfully!', 'Đăng nhập thành công!'));
                        if (safeNextUrl) {
                            window.location.href = safeNextUrl;
                        } else if (data.user && data.user.role === 'admin') {
                            window.location.href = '/admin/';
                        } else {
                            refreshPartnerSession();
                        }
                    } else {
                        showToast(data.error || t('Invalid email or password.', 'Sai email hoặc mật khẩu.'));
                    }
                } catch (_) {
                    showToast(t(
                        'Backend API offline. Start with "npm run dev" to enable Partner Login.',
                        'Chưa chạy Backend API. Chạy "npm run dev" để sử dụng đăng nhập thật.'
                    ));
                }
            });

            const regForm = document.getElementById('tyvor-register-form');
            if (regForm) {
                regForm.addEventListener('submit', async e => {
                    e.preventDefault();
                    const statusEl = document.getElementById('tyvor-reg-status');
                    if (statusEl) { statusEl.style.display = 'none'; statusEl.textContent = ''; }
                    const fd = new FormData(regForm);
                    try {
                        const resp = await fetch('/api/auth/register', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            credentials: 'same-origin',
                            body: JSON.stringify({
                                full_name: (fd.get('full_name') || '').toString().trim(),
                                company: (fd.get('company') || '').toString().trim(),
                                phone: (fd.get('phone') || '').toString().trim(),
                                email: (fd.get('email') || '').toString().trim(),
                                password: (fd.get('password') || '').toString()
                            })
                        });
                        const data = await resp.json().catch(() => ({}));
                        if (resp.ok && data.ok) {
                            showToast(t('Partner account created! Signed in.', 'Đã tạo tài khoản đối tác & đăng nhập thành công!'));
                            if (safeNextUrl) {
                                window.location.href = safeNextUrl;
                            } else {
                                refreshPartnerSession();
                            }
                        } else {
                            const errMsg = data.error || t('Registration failed.', 'Đăng ký thất bại.');
                            if (statusEl) { statusEl.style.display = 'block'; statusEl.textContent = errMsg; }
                            showToast(errMsg);
                        }
                    } catch (_) {
                        showToast(t('Unable to reach backend API.', 'Không kết nối được máy chủ Backend.'));
                    }
                });
            }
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
        const decBtn = e.target.closest('[data-tyvor-qty-dec]');
        if (decBtn) {
            e.preventDefault();
            updateCartQty(decBtn.getAttribute('data-tyvor-qty-dec'), -1);
            return;
        }
        const incBtn = e.target.closest('[data-tyvor-qty-inc]');
        if (incBtn) {
            e.preventDefault();
            updateCartQty(incBtn.getAttribute('data-tyvor-qty-inc'), 1);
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
    const I18N_CACHE_KEY = 'tyvor_i18n_vi_cache_v2';
    let i18nLoaded = false;

    function hydrateViDictFromCache() {
        if (i18nLoaded) return true;
        try {
            const raw = sessionStorage.getItem(I18N_CACHE_KEY);
            if (!raw) return false;
            const data = JSON.parse(raw);
            if (data && data.texts) {
                Object.assign(VI_DICT, data.texts);
                if (data.placeholders) Object.assign(VI_PLACEHOLDERS, data.placeholders);
                if (data.titles) Object.assign(VI_TITLES, data.titles);
                i18nLoaded = true;
                return true;
            }
        } catch (_) { }
        return false;
    }

    function loadFullViDict() {
        if (hydrateViDictFromCache()) return Promise.resolve();
        return fetch('/assets/tyvor/tyvor-i18n-vi.json')
            .then(r => (r.ok ? r.json() : null))
            .then(data => {
                if (!data) return;
                if (data.texts) Object.assign(VI_DICT, data.texts);
                if (data.placeholders) Object.assign(VI_PLACEHOLDERS, data.placeholders);
                if (data.titles) Object.assign(VI_TITLES, data.titles);
                i18nLoaded = true;
                try { sessionStorage.setItem(I18N_CACHE_KEY, JSON.stringify(data)); } catch (_) { }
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

        // Re-render dynamic JS views (Cart, Wishlist, Search, Theme tooltip) in the active language
        updateCartBadges();
        renderWishlistPage();
        if (document.getElementById('tyvor-search-results')) initSearchPage();
        document.querySelectorAll('.tyvor-theme-btn').forEach(btn => {
            btn.title = window.TYVOR_THEME === 'dark'
                ? t('Switch to Light Mode', 'Chuyển sang Giao diện Sáng')
                : t('Switch to Dark Mode', 'Chuyển sang Giao diện Tối');
        });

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
        hydrateViDictFromCache();
        applyLanguage(saved);
        if (!i18nLoaded) loadFullViDict();
    }

    const MOON_SVG = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    const SUN_SVG = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';

    function applyTheme(theme) {
        const normalized = theme === 'dark' ? 'dark' : 'light';
        window.TYVOR_THEME = normalized;
        document.documentElement.setAttribute('data-theme', normalized);
        try { localStorage.setItem(THEME_KEY, normalized); } catch (e) { }

        document.querySelectorAll('.tyvor-theme-btn').forEach(btn => {
            btn.innerHTML = normalized === 'dark' ? SUN_SVG : MOON_SVG;
            btn.setAttribute('aria-pressed', normalized === 'dark' ? 'true' : 'false');
            btn.title = normalized === 'dark'
                ? t('Switch to Light Mode', 'Chuyển sang Giao diện Sáng')
                : t('Switch to Dark Mode', 'Chuyển sang Giao diện Tối');
        });

        // Swap dark/light TYVOR logo on /flasher/ to preserve blue owl eyes
        document.querySelectorAll('img.fl-logo').forEach(img => {
            img.src = normalized === 'dark'
                ? '/assets/tyvor/logo-header-white.png'
                : '/assets/tyvor/logo-header.png';
        });

        window.dispatchEvent(new CustomEvent('tyvor:themechange', { detail: { theme: normalized } }));
    }

    function createThemeButton(extraClass) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'tyvor-theme-btn' + (extraClass ? ' ' + extraClass : '');
        btn.setAttribute('aria-label', 'Toggle dark mode');
        btn.addEventListener('click', e => {
            e.preventDefault();
            e.stopPropagation();
            applyTheme(window.TYVOR_THEME === 'dark' ? 'light' : 'dark');
        });
        return btn;
    }

    function initThemeSwitcher() {
        const rightActions = document.querySelector('header.header .halo-topHeader .topHeader-item.right .navUser-section');
        if (rightActions && !rightActions.querySelector('.tyvor-theme-btn')) {
            const li = document.createElement('li');
            li.className = 'navUser-item navUser-item--alt navUser-item--theme';
            li.appendChild(createThemeButton(''));
            const langLi = rightActions.querySelector('.navUser-item--lang');
            if (langLi && langLi.nextSibling) {
                rightActions.insertBefore(li, langLi.nextSibling);
            } else {
                rightActions.insertBefore(li, rightActions.firstChild);
            }
        }

        const mobileRight = document.querySelector('header.header .halo-middleHeader .middleHeader-item--right');
        if (mobileRight && !mobileRight.querySelector('.tyvor-theme-btn--mobile')) {
            const mobileLang = mobileRight.querySelector('.tyvor-lang-switch--mobile');
            const btn = createThemeButton('tyvor-theme-btn--mobile');
            if (mobileLang && mobileLang.nextSibling) {
                mobileRight.insertBefore(btn, mobileLang.nextSibling);
            } else {
                mobileRight.insertBefore(btn, mobileRight.firstChild);
            }
        }

        let saved = 'light';
        try { saved = localStorage.getItem(THEME_KEY) || 'light'; } catch (e) { }
        applyTheme(saved);
    }

    document.addEventListener('DOMContentLoaded', () => {
        initUnifiedHeader();
        initLanguageSwitcher();
        initThemeSwitcher();
        initHeroSlideshow();
        initQuickSearch();
        initSearchPage();
        initProductGalleryAndTabs();
        initForms();
        updateCartBadges();
        renderWishlistPage();
    });
})();
