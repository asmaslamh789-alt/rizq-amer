/**
 * RIZQ AMER (رزق عامر) — Egyptian Heritage Luxury
 * Unified JavaScript Engine (HTML / CSS / JS Integrated Architecture)
 */

// Detect execution environment (root vs subfolders like _1, _2, _3)
const isSubfolder = /[\/\\]_[123][\/\\]/.test(window.location.pathname) || window.location.pathname.includes('/_') || window.location.pathname.includes('\\_');
const PAGE_URLS = {
  home: isSubfolder ? '../_1/code.html' : 'index.html',
  catalog: isSubfolder ? '../_2/code.html' : 'catalog.html',
  product: isSubfolder ? '../_3/code.html' : 'product.html'
};

// ==========================================
// 1. Shared Products Database
// ==========================================
const PRODUCTS_DATA = [
  {
    id: 1,
    name: 'طقم جلابية الصعيدي الفاخر',
    color: 'بني داكن',
    price: 1850,
    sizes: ['M', 'L', 'XL', 'XXL'],
    badge: 'الأكثر مبيعًا',
    sku: 'RA-BALADI-01',
    rank: 1,
    newest: 3,
    fabric: 'قطن مصري 100% عالي الكثافة مع كتان فاخر',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrCLN1fAK-SQmjPTbhD777luuJvuT6YCqMy1Cnl4RKHfxvlS7TEYkbLCUtzqVH51TlOEcrChnxfN4vM6yCDG1JXQ8gFKhzumK7QKB5gcY17f80moDdYvW3CBo3GvzKKYB-sgph_cDIB8Sc2rtthu_lJqYDD_1zfYYVuPdiUgsb3KTT0djsEtoOW7GQUHsJ9eEoekto1QnZdGsNdpY_CpEcmsVIHy24lCtIsdeCjZm7kKC7ajj7FfjBpgOg',
    gallery: [
      'https://lh3.googleusercontent.com/aida/ALJJyrCLN1fAK-SQmjPTbhD777luuJvuT6YCqMy1Cnl4RKHfxvlS7TEYkbLCUtzqVH51TlOEcrChnxfN4vM6yCDG1JXQ8gFKhzumK7QKB5gcY17f80moDdYvW3CBo3GvzKKYB-sgph_cDIB8Sc2rtthu_lJqYDD_1zfYYVuPdiUgsb3KTT0djsEtoOW7GQUHsJ9eEoekto1QnZdGsNdpY_CpEcmsVIHy24lCtIsdeCjZm7kKC7ajj7FfjBpgOg',
      'https://lh3.googleusercontent.com/aida/ALJJyrDeGX5c8pY_6j14ERTr1JQl3r-bj_naBwobjZPMzuHmxlvKvrnhJO0899g4sEf5wFcN_3A13_P5H0802zIwAUUlknf-jI69KNnZuvltnqGO2soxyxNSE6mCcR1gT3xvaIkDMjm0ZntDLloOrWjQf6v4-T_71dkW_ZdDeZRHVT9Jncx17-MAw-oqbX1d4O9IcwjdCTItzaHXh5JcHrmskJtK2nIkfbzicK4ipefB324vPf_S0rXj',
      'https://lh3.googleusercontent.com/aida/ALJJyrCWrlkRIvMiW0j2MadmK4TWiZCDpRMV84D3L87ueDBQGW_31JZF-qdL4TA9N6JzyH4snUTd7IYVPNBquI14Ofh8-64DXEuZ64F7_-I6w1jA99W6AJIkGbgJZZLW6CFosWmA12ClK09Nyrc2u_K4Qk2-jeZ2Bo_KY_P9Y57qa4jxdzULhQItSfybX4uA6HylDgh6QXdxZK2436VhIaBFu4eDYTN69fqrUIQhaUgkVK7VaSiOZpwB',
      'https://lh3.googleusercontent.com/aida/ALJJyrA0X39mp-oYIGmfVKPbjE4t9u_uxL-jSMjTPqeappx-dPjgcwfkn63HzeQkkFSwSke-0chTUiH5kqvvEFnsdgO8aa8O0tE3KOBx92ZFrZNAyj08zM_qmRecB3XG-RsYMAw75gjunGyrY1UxKWKsaqmxhZRnyvwdWVUG1FarOEK_nk9-QyGiyISTIJxRS6LDexSaz03eCdtRjeDBtGReMxuwNCdomZIwn1GJCslbcSrE5xwYenHJ'
    ],
    desc: 'طقم جلابية بلدي مصري أصيل يتكون من قطعتين متكاملتين: جلابية خارجية ملونة باللون البني الداكن الفاخر بتفصيل بلدي واسع، وجلابية بيضاء داخلية من القطن المصري الصافي تظهر بوضوح وأناقة تحتها.'
  },
  {
    id: 2,
    name: 'طقم جلابية النيل الكلاسيكي',
    color: 'بيج رملي',
    price: 1750,
    sizes: ['M', 'L', 'XL', 'XXL'],
    badge: 'طقم قطعتين',
    sku: 'RA-BALADI-02',
    rank: 2,
    newest: 6,
    fabric: 'كتان مصري طبيعي مغسول مريح للصيف والمناسبات',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrCWrlkRIvMiW0j2MadmK4TWiZCDpRMV84D3L87ueDBQGW_31JZF-qdL4TA9N6JzyH4snUTd7IYVPNBquI14Ofh8-64DXEuZ64F7_-I6w1jA99W6AJIkGbgJZZLW6CFosWmA12ClK09Nyrc2u_K4Qk2-jeZ2Bo_KY_P9Y57qa4jxdzULhQItSfybX4uA6HylDgh6QXdxZK2436VhIaBFu4eDYTN69fqrUIQhaUgkVK7VaSiOZpwB',
    gallery: [
      'https://lh3.googleusercontent.com/aida/ALJJyrCWrlkRIvMiW0j2MadmK4TWiZCDpRMV84D3L87ueDBQGW_31JZF-qdL4TA9N6JzyH4snUTd7IYVPNBquI14Ofh8-64DXEuZ64F7_-I6w1jA99W6AJIkGbgJZZLW6CFosWmA12ClK09Nyrc2u_K4Qk2-jeZ2Bo_KY_P9Y57qa4jxdzULhQItSfybX4uA6HylDgh6QXdxZK2436VhIaBFu4eDYTN69fqrUIQhaUgkVK7VaSiOZpwB',
      'https://lh3.googleusercontent.com/aida/ALJJyrDeGX5c8pY_6j14ERTr1JQl3r-bj_naBwobjZPMzuHmxlvKvrnhJO0899g4sEf5wFcN_3A13_P5H0802zIwAUUlknf-jI69KNnZuvltnqGO2soxyxNSE6mCcR1gT3xvaIkDMjm0ZntDLloOrWjQf6v4-T_71dkW_ZdDeZRHVT9Jncx17-MAw-oqbX1d4O9IcwjdCTItzaHXh5JcHrmskJtK2nIkfbzicK4ipefB324vPf_S0rXj'
    ],
    desc: 'طقم بلدي بدرجات رملية هادئة تعكس أصالة ودفء وادي النيل، مع جلابية بيضاء داخلية قطنية مريحة وفاخرة تناسب كافة الأوقات.'
  },
  {
    id: 3,
    name: 'طقم جلابية الأعيان الملكي',
    color: 'كحلي',
    price: 1950,
    sizes: ['L', 'XL', 'XXL'],
    badge: 'الأكثر مبيعًا',
    sku: 'RA-BALADI-03',
    rank: 3,
    newest: 4,
    fabric: 'مزيج قطن جيزة مصري سوبر فاخر',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrA0X39mp-oYIGmfVKPbjE4t9u_uxL-jSMjTPqeappx-dPjgcwfkn63HzeQkkFSwSke-0chTUiH5kqvvEFnsdgO8aa8O0tE3KOBx92ZFrZNAyj08zM_qmRecB3XG-RsYMAw75gjunGyrY1UxKWKsaqmxhZRnyvwdWVUG1FarOEK_nk9-QyGiyISTIJxRS6LDexSaz03eCdtRjeDBtGReMxuwNCdomZIwn1GJCslbcSrE5xwYenHJ',
    gallery: [
      'https://lh3.googleusercontent.com/aida/ALJJyrA0X39mp-oYIGmfVKPbjE4t9u_uxL-jSMjTPqeappx-dPjgcwfkn63HzeQkkFSwSke-0chTUiH5kqvvEFnsdgO8aa8O0tE3KOBx92ZFrZNAyj08zM_qmRecB3XG-RsYMAw75gjunGyrY1UxKWKsaqmxhZRnyvwdWVUG1FarOEK_nk9-QyGiyISTIJxRS6LDexSaz03eCdtRjeDBtGReMxuwNCdomZIwn1GJCslbcSrE5xwYenHJ',
      'https://lh3.googleusercontent.com/aida/ALJJyrDeGX5c8pY_6j14ERTr1JQl3r-bj_naBwobjZPMzuHmxlvKvrnhJO0899g4sEf5wFcN_3A13_P5H0802zIwAUUlknf-jI69KNnZuvltnqGO2soxyxNSE6mCcR1gT3xvaIkDMjm0ZntDLloOrWjQf6v4-T_71dkW_ZdDeZRHVT9Jncx17-MAw-oqbX1d4O9IcwjdCTItzaHXh5JcHrmskJtK2nIkfbzicK4ipefB324vPf_S0rXj'
    ],
    desc: 'أناقة الأعيان الكلاسيكية باللون الكحلي الوقور مع أكمام مريحة وجلابية داخلية بيضاء ناصعة للمناسبات واللقاءات الرفيعة.'
  },
  {
    id: 4,
    name: 'طقم جلابية الواحات الذهبي',
    color: 'جملي',
    price: 1800,
    sizes: ['M', 'L', 'XL'],
    badge: 'جديد',
    sku: 'RA-BALADI-04',
    rank: 4,
    newest: 5,
    fabric: 'قماش صوف خفيف وقطن مصري ممشط',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrB5A39yFP87nGESizxc0MbLhSpZ4VCwYI9ZS2DWe5SaccbuO9K-KoEcjofDrxeiUcAWKP_ZhvkStsuP6a5Eu_weB7F3CQTlS329kD5MS7iTq1U5Fkn3bTvo8gcK_HKd3J8MSnga2g7cbR199SUPkL63SjmXzM4eLgogoyTJNI_jqZTxSH70jHkZNIbewdh8DXm56zZCxQXfOTRn7m1LhnvNkindjxa8oHWXgxPqIzSzXOM1YGMUJA',
    gallery: [
      'https://lh3.googleusercontent.com/aida/ALJJyrB5A39yFP87nGESizxc0MbLhSpZ4VCwYI9ZS2DWe5SaccbuO9K-KoEcjofDrxeiUcAWKP_ZhvkStsuP6a5Eu_weB7F3CQTlS329kD5MS7iTq1U5Fkn3bTvo8gcK_HKd3J8MSnga2g7cbR199SUPkL63SjmXzM4eLgogoyTJNI_jqZTxSH70jHkZNIbewdh8DXm56zZCxQXfOTRn7m1LhnvNkindjxa8oHWXgxPqIzSzXOM1YGMUJA'
    ],
    desc: 'لون جملي دافئ ومميز مستوحى من جمال الواحات، قماش قطني مع كتان طبيعي ناعم ومريح طوال اليوم مع جلابية داخلية بيضاء.'
  },
  {
    id: 5,
    name: 'طقم جلابية الريف المصري',
    color: 'زيتوني',
    price: 1700,
    sizes: ['M', 'L', 'XL', 'XXL'],
    badge: 'طقم قطعتين',
    sku: 'RA-BALADI-05',
    rank: 5,
    newest: 2,
    fabric: 'كتان ريفي تقليدي عالي الجودة',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrCaAQzi3OvcKPSTr6G9SWHBoxoVPrNZbXTL_O1hSoxHe8aByFEIPGZXPXyPd-DpFLw4587gQsXwTtKDEECcboNKhxst6DimHt9zxBnZ3ULexwoN-QAxrHNEglbEKuVyv3h1IXxhNFpiEV0IAntC4i3rVOsQAPEamjKQGTOK5S0pNvrHM-eVJDWVoFtcIRbq8oSh0h5Lxh5U07Buqi6Db1KH291-z1O1v19roEX4xzEaZ7GVNWw2Rg',
    gallery: [
      'https://lh3.googleusercontent.com/aida/ALJJyrCaAQzi3OvcKPSTr6G9SWHBoxoVPrNZbXTL_O1hSoxHe8aByFEIPGZXPXyPd-DpFLw4587gQsXwTtKDEECcboNKhxst6DimHt9zxBnZ3ULexwoN-QAxrHNEglbEKuVyv3h1IXxhNFpiEV0IAntC4i3rVOsQAPEamjKQGTOK5S0pNvrHM-eVJDWVoFtcIRbq8oSh0h5Lxh5U07Buqi6Db1KH291-z1O1v19roEX4xzEaZ7GVNWw2Rg'
    ],
    desc: 'درجة زيتونية ترابية أنيقة تعبر عن الطبيعة والأصالة الريفية، بحبكة متقنة وخياطة تدوم مع جلابية داخلية ناصعة البياض.'
  },
  {
    id: 6,
    name: 'طقم جلابية الدلتا الرسمي',
    color: 'رمادي فحمي',
    price: 1900,
    sizes: ['L', 'XL', 'XXL'],
    badge: 'جديد',
    sku: 'RA-BALADI-06',
    rank: 6,
    newest: 1,
    fabric: 'قطن مصري مخلوط بالحرير الطبيعي',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrBG3dFA2LDoG5tgOIpaOyVphFb2R87vY6jHlHrA67lwoO4Ccw4xblXvqVpnHHJchZ4rpEbLKMr3FXDBrCi_TMHvw7IbwfgHJ4YmWgswJx_zx6MLZ4ZjljbmnulE26s4nu691XkJPab-B6R17NU9ROzbhkRfGUHUsvwcJki0uJfOzCNgrMPMgRs7n36Uvyvs7mt8xJirjFW1W0Gj19h_dwcVLvbP9oSR-E851Vvh01s4m6FdrHRSFifUFh8',
    gallery: [
      'https://lh3.googleusercontent.com/aida/ALJJyrBG3dFA2LDoG5tgOIpaOyVphFb2R87vY6jHlHrA67lwoO4Ccw4xblXvqVpnHHJchZ4rpEbLKMr3FXDBrCi_TMHvw7IbwfgHJ4YmWgswJx_zx6MLZ4ZjljbmnulE26s4nu691XkJPab-B6R17NU9ROzbhkRfGUHUsvwcJki0uJfOzCNgrMPMgRs7n36Uvyvs7mt8xJirjFW1W0Gj19h_dwcVLvbP9oSR-E851Vvh01s4m6FdrHRSFifUFh8'
    ],
    desc: 'طقم أنيق بلون رمادي فحمي فخم مناسب للزيارات والعمل والمناسبات الرسمية مع راحة استثنائية وجلابية بيضاء قطنية.'
  }
];

// ==========================================
// 2. Persistent Shopping Cart System
// ==========================================
const CartManager = {
  storageKey: 'rizq_amer_cart_v2',

  getCart() {
    try {
      const data = localStorage.getItem(this.storageKey);
      if (data) return JSON.parse(data);
    } catch (e) {
      console.warn('LocalStorage read error:', e);
    }
    // Default initial cart items
    return [
      {
        id: 1,
        name: 'طقم جلابية الصعيدي الفاخر',
        img: PRODUCTS_DATA[0].img,
        price: 1850,
        color: 'بني داكن',
        size: 'L',
        qty: 1
      },
      {
        id: 2,
        name: 'طقم جلابية النيل الكلاسيكي',
        img: PRODUCTS_DATA[1].img,
        price: 1750,
        color: 'بيج رملي',
        size: 'XL',
        qty: 1
      }
    ];
  },

  saveCart(cart) {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(cart));
    } catch (e) {
      console.warn('LocalStorage write error:', e);
    }
    this.renderCartUI();
  },

  addItem(item) {
    const cart = this.getCart();
    const existing = cart.find(
      i => i.name === item.name && i.size === (item.size || 'L') && i.color === (item.color || '')
    );
    if (existing) {
      existing.qty += item.qty || 1;
    } else {
      cart.push({
        id: item.id || Date.now(),
        name: item.name,
        img: item.img,
        price: item.price || 1850,
        color: item.color || 'الأصلي',
        size: item.size || 'L',
        qty: item.qty || 1
      });
    }
    this.saveCart(cart);
    window.RizqFirebase?.trackEvent('add_to_cart', {
      currency: 'EGP',
      value: (item.price || 1850) * (item.qty || 1),
      items: [{
        item_id: String(item.id || ''),
        item_name: item.name,
        item_variant: `${item.color || ''} - ${item.size || 'L'}`,
        price: item.price || 1850,
        quantity: item.qty || 1
      }]
    });
    showToast(`تمت إضافة «${item.name}» إلى سلة الطلبات`);
    this.openDrawer();
  },

  updateQty(index, delta) {
    const cart = this.getCart();
    if (cart[index]) {
      cart[index].qty += delta;
      if (cart[index].qty <= 0) {
        cart.splice(index, 1);
      }
      this.saveCart(cart);
    }
  },

  removeItem(index) {
    const cart = this.getCart();
    if (cart[index]) {
      const name = cart[index].name;
      cart.splice(index, 1);
      this.saveCart(cart);
      showToast(`تم حذف «${name}» من السلة`);
    }
  },

  clearCart() {
    this.saveCart([]);
  },

  getTotalCount() {
    return this.getCart().reduce((sum, item) => sum + (item.qty || 1), 0);
  },

  getTotalPrice() {
    return this.getCart().reduce((sum, item) => sum + ((item.price || 0) * (item.qty || 1)), 0);
  },

  renderCartUI() {
    const cart = this.getCart();
    const totalCount = this.getTotalCount();
    const totalPrice = this.getTotalPrice();

    // Update count badges
    document.querySelectorAll('#cart-count-badge, .cart-badge-count').forEach(el => {
      el.textContent = totalCount;
      el.style.display = totalCount > 0 ? 'inline-flex' : 'none';
    });

    // Update total price element if present
    const totalEl = document.getElementById('cart-subtotal-price');
    if (totalEl) {
      totalEl.textContent = `${totalPrice.toLocaleString('en-US')} ج.م`;
    }

    // Update WhatsApp checkout link
    const waLink = document.getElementById('cart-whatsapp-btn');
    if (waLink) {
      if (cart.length === 0) {
        waLink.href = 'https://wa.me/201013350062?text=' + encodeURIComponent('مرحبًا رزق عامر، أريد الاستفسار عن تفصيل وأطقم الجلابية البلدي.');
      } else {
        let msg = `مرحبًا أ. محمد رزق (رزق عامر)، أرغب في طلب الأطقم التالية:%0A`;
        cart.forEach((i, idx) => {
          msg += `%0A${idx + 1}. *${i.name}*%0A   - اللون: ${i.color}%0A   - المقاس: ${i.size}%0A   - الكمية: ${i.qty}%0A   - السعر: ${(i.price * i.qty).toLocaleString('en-US')} ج.م`;
        });
        msg += `%0A%0A*الإجمالي التقديري:* ${totalPrice.toLocaleString('en-US')} ج.م%0Aالعنوان: كفر الشيخ - أبراج الصيانة (أو شحن لمحافظتي).`;
        waLink.href = `https://wa.me/201013350062?text=${msg}`;
      }
      waLink.onclick = () => {
        window.RizqFirebase?.trackEvent('begin_checkout', {
          currency: 'EGP',
          value: totalPrice,
          items: cart.map(i => ({
            item_id: String(i.id || ''),
            item_name: i.name,
            price: i.price || 1850,
            quantity: i.qty || 1
          }))
        });
        if (cart.length > 0) {
          window.RizqFirebase?.saveOrderIntent({
            items: cart.map(i => ({ name: i.name, color: i.color, size: i.size, qty: i.qty, price: i.price })),
            totalPrice,
            totalCount,
            source: 'whatsapp_cart'
          });
        }
      };
    }

    // Render list
    const list = document.getElementById('cart-items-list');
    if (!list) return;

    if (cart.length === 0) {
      list.innerHTML = `
        <div class="py-12 flex flex-col items-center justify-center text-center gap-3">
          <span class="material-symbols-outlined text-5xl text-light-outline">shopping_bag</span>
          <p class="font-title text-title-md text-light-primary">سلة التسوق فارغة حاليًا</p>
          <p class="font-body text-body-sm text-light-on-surface-variant">تصفح تشكيلتنا من أطقم الجلابية البلدي الفاخرة واختر ما يناسبك.</p>
          <a href="${PAGE_URLS.catalog}" onclick="CartManager.closeDrawer()" class="mt-2 px-6 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container">تصفح المتجر الآن</a>
        </div>
      `;
      return;
    }

    list.innerHTML = cart.map((item, idx) => `
      <div class="flex items-center gap-3 border border-light-outline-variant rounded p-3 bg-light-surface-container-low transition-colors">
        <img src="${item.img}" alt="${item.name}" class="w-16 h-20 object-cover object-top rounded border border-light-outline-variant shrink-0" />
        <div class="flex-1 min-w-0">
          <p class="font-title text-title-md text-light-primary truncate">${item.name}</p>
          <p class="font-body text-body-sm text-light-on-surface-variant">طقم كامل (قطعتين) · اللون: ${item.color} · المقاس: ${item.size}</p>
          <div class="flex items-center justify-between mt-2">
            <span class="font-mono text-title-md text-light-primary font-bold tabular-nums">${((item.price || 1850) * item.qty).toLocaleString('en-US')} ج.م</span>
            <div class="flex items-center border border-light-outline-variant rounded bg-pure-white">
              <button type="button" onclick="CartManager.updateQty(${idx}, -1)" aria-label="تقليل" class="w-6 h-6 flex items-center justify-center text-light-primary hover:bg-light-surface-container font-bold">-</button>
              <span class="px-2 font-mono text-label-md tabular-nums">${item.qty}</span>
              <button type="button" onclick="CartManager.updateQty(${idx}, 1)" aria-label="زيادة" class="w-6 h-6 flex items-center justify-center text-light-primary hover:bg-light-surface-container font-bold">+</button>
            </div>
          </div>
        </div>
        <button type="button" onclick="CartManager.removeItem(${idx})" aria-label="حذف" class="text-light-outline hover:text-light-error p-1">
          <span class="material-symbols-outlined text-title-lg">delete</span>
        </button>
      </div>
    `).join('');
  },

  openDrawer() {
    const drawer = document.getElementById('cart-drawer');
    if (drawer) {
      drawer.classList.remove('hidden');
      requestAnimationFrame(() => drawer.classList.add('drawer-open'));
      document.body.style.overflow = 'hidden';
      this.renderCartUI();
    }
  },

  closeDrawer() {
    const drawer = document.getElementById('cart-drawer');
    if (drawer) {
      drawer.classList.remove('drawer-open');
      setTimeout(() => drawer.classList.add('hidden'), 260);
      document.body.style.overflow = '';
    }
  }
};

// ==========================================
// 3. UI Helpers: Modals & Toasts
// ==========================================
function showToast(message, icon = 'check_circle') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <span class="material-symbols-outlined text-elegant-gold" style="font-size: 22px;">${icon}</span>
    <span>${message}</span>
  `;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

function openQuickView(id) {
  const product = PRODUCTS_DATA.find(p => p.id === Number(id)) || PRODUCTS_DATA[0];
  const modal = document.getElementById('quick-view-modal');
  if (!modal) return;

  document.getElementById('qv-title').textContent = product.name;
  document.getElementById('qv-img').src = product.img;
  document.getElementById('qv-desc').textContent = `خارجية: ${product.color} + داخلية بيضاء ناصعة قطنية.`;
  document.getElementById('qv-price').textContent = `${product.price.toLocaleString('en-US')} ج.م`;
  document.getElementById('qv-details-link').href = `${PAGE_URLS.product}?id=${product.id}`;

  const addBtn = document.getElementById('qv-add-btn');
  addBtn.onclick = () => {
    CartManager.addItem({
      id: product.id,
      name: product.name,
      img: product.img,
      price: product.price,
      color: product.color,
      size: 'L',
      qty: 1
    });
    closeQuickView();
  };

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeQuickView() {
  const modal = document.getElementById('quick-view-modal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }
}

function openVideoModal() {
  const modal = document.getElementById('video-modal');
  if (modal) {
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
}

function closeVideoModal() {
  const modal = document.getElementById('video-modal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }
}

// Toggle mobile navigation menu
function toggleMobileMenu() {
  const menu = document.getElementById('mobile-nav-menu');
  if (menu) {
    menu.classList.toggle('hidden');
  }
}

// Toggle catalog filter sidebar on mobile
function toggleCatalogFilters() {
  const panel = document.getElementById('catalog-filters-panel');
  const icon = document.getElementById('filters-toggle-icon');
  if (!panel) return;
  const isHidden = panel.classList.contains('hidden');
  panel.classList.toggle('hidden');
  panel.classList.toggle('flex', isHidden);
  if (icon) icon.textContent = isHidden ? 'expand_less' : 'tune';
}

// Close modals on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    CartManager.closeDrawer();
    closeQuickView();
    closeVideoModal();
  }
});

// ==========================================
// 4. Page Initializers
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  // Initialize Cart UI
  CartManager.renderCartUI();

  // Bind Open/Close Cart buttons across all pages
  document.querySelectorAll('#open-cart-btn, .btn-open-cart').forEach(btn => {
    btn.onclick = (e) => {
      e.preventDefault();
      CartManager.openDrawer();
    };
  });
  document.querySelectorAll('#close-cart-btn, .btn-close-cart').forEach(btn => {
    btn.onclick = (e) => {
      e.preventDefault();
      CartManager.closeDrawer();
    };
  });

  // Modal & Drawer backdrop click closes overlay
  const cartDrawer = document.getElementById('cart-drawer');
  if (cartDrawer) {
    cartDrawer.onclick = (e) => {
      if (e.target === cartDrawer) CartManager.closeDrawer();
    };
  }
  const qvModal = document.getElementById('quick-view-modal');
  if (qvModal) {
    qvModal.onclick = (e) => {
      if (e.target === qvModal) closeQuickView();
    };
  }
  const vidModal = document.getElementById('video-modal');
  if (vidModal) {
    vidModal.onclick = (e) => {
      if (e.target === vidModal) closeVideoModal();
    };
  }

  // Active navigation highlight
  const currentPath = window.location.pathname.toLowerCase();
  document.querySelectorAll('header nav a').forEach(link => {
    const href = (link.getAttribute('href') || '').toLowerCase();
    if (
      (currentPath.endsWith('index.html') || currentPath.endsWith('/') || currentPath === '') &&
      (href === 'index.html' || href === './' || href === '/')
    ) {
      link.classList.add('nav-link-active');
    } else if (currentPath.includes('catalog.html') && href.includes('catalog.html')) {
      link.classList.add('nav-link-active');
    } else if (currentPath.includes('product.html') && href.includes('product.html')) {
      link.classList.add('nav-link-active');
    }
  });

  // Init page-specific behavior
  initCatalogPage();
  initProductPage();
  initHomePage();
});

// ==========================================
// 5. Catalog Page Logic (catalog.html)
// ==========================================
function initCatalogPage() {
  const grid = document.getElementById('catalog-grid');
  if (!grid) return; // Not on catalog page

  let selectedSize = 'all';

  function render() {
    const searchInp = document.getElementById('search-input');
    const sortSelect = document.getElementById('sort-select');
    const colorChecked = document.querySelector('input[name="colorFilter"]:checked');

    const q = searchInp ? searchInp.value.trim().toLowerCase() : '';
    const sortVal = sortSelect ? sortSelect.value : 'bestseller';
    const colorVal = colorChecked ? colorChecked.value : 'all';

    let filtered = PRODUCTS_DATA.filter(p => {
      if (q && !p.name.toLowerCase().includes(q) && !p.color.toLowerCase().includes(q)) return false;
      if (selectedSize !== 'all' && !p.sizes.includes(selectedSize)) return false;
      if (colorVal !== 'all' && p.color !== colorVal) return false;
      return true;
    });

    if (sortVal === 'newest') {
      filtered.sort((a, b) => a.newest - b.newest);
    } else if (sortVal === 'price-low') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortVal === 'price-high') {
      filtered.sort((a, b) => b.price - a.price);
    } else {
      filtered.sort((a, b) => a.rank - b.rank);
    }

    const countEl = document.getElementById('results-count');
    if (countEl) countEl.textContent = `عرض ${filtered.length} أطقم كاملة`;

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="col-span-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-12 text-center">
          <span class="material-symbols-outlined text-4xl text-light-outline mb-2">search_off</span>
          <p class="font-title text-title-lg text-light-primary">لا توجد أطقم مطابقة لخيارات البحث الحالية</p>
          <p class="font-body text-body-sm text-light-on-surface-variant mt-1">جرّب اختيار مقاس أو لون آخر أو مسح كلمة البحث.</p>
          <button type="button" onclick="document.getElementById('reset-filters-btn').click()" class="mt-4 px-5 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-md">إعادة ضبط الفلاتر</button>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered.map(p => `
      <article class="luxury-card bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col justify-between h-full group">
        <a href="${PAGE_URLS.product}?id=${p.id}" class="block relative aspect-[3/4] bg-light-surface-container overflow-hidden">
          <img src="${p.img}" alt="${p.name} - طقم قطعتين" class="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105" />
          <span class="absolute top-2 right-2 sm:top-3 sm:right-3 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-light-primary text-light-on-primary font-label text-[10px] sm:text-xs shadow-sm">${p.badge}</span>
        </a>
        <div class="p-2.5 sm:p-4 flex flex-col gap-1.5 sm:gap-2 flex-1">
          <header class="flex flex-col gap-1">
            <a href="${PAGE_URLS.product}?id=${p.id}" class="hover:text-light-secondary">
              <h3 class="font-title text-sm sm:text-base lg:text-lg text-light-on-surface font-bold leading-snug line-clamp-2">${p.name}</h3>
            </a>
            <p class="font-body text-[11px] sm:text-xs text-light-on-surface-variant">اللون: <strong class="text-light-primary">${p.color}</strong> <span class="hidden sm:inline">+ داخلية بيضاء</span></p>
          </header>
          <div class="flex flex-wrap items-center justify-between gap-1 pt-1 mt-auto">
            <span class="font-mono text-sm sm:text-base lg:text-lg text-light-primary font-bold tabular-nums">${p.price.toLocaleString('en-US')} ج.م</span>
            <span class="hidden sm:inline-block font-label text-[11px] text-light-on-surface-variant bg-light-surface-container px-2 py-0.5 rounded">${p.sizes.join(' · ')}</span>
          </div>
        </div>
        <footer class="px-2.5 sm:px-4 pb-2.5 sm:pb-4 flex flex-col sm:grid sm:grid-cols-2 gap-1.5 sm:gap-2">
          <a href="${PAGE_URLS.product}?id=${p.id}" class="px-2 sm:px-3 py-2 rounded border border-light-primary text-light-primary text-center font-label text-xs sm:text-sm font-semibold hover:bg-light-secondary-container transition-colors">عرض الطقم</a>
          <button type="button" onclick="CartManager.addItem({ id: ${p.id}, name: '${p.name}', img: '${p.img}', price: ${p.price}, color: '${p.color}', size: 'L' })" class="px-2 sm:px-3 py-2 rounded bg-light-primary text-light-on-primary font-label text-xs sm:text-sm font-semibold hover:bg-light-primary-container transition-colors">أضف للسلة</button>
        </footer>
      </article>
    `).join('');
  }

  // Filter Event Listeners
  document.querySelectorAll('.size-chip').forEach(btn => {
    btn.onclick = () => {
      selectedSize = btn.dataset.size;
      document.querySelectorAll('.size-chip').forEach(b => {
        b.className = 'size-chip px-3 py-1.5 rounded border border-light-outline-variant bg-light-surface-container-low text-light-on-surface font-label text-label-md';
      });
      btn.className = 'size-chip px-3 py-1.5 rounded border border-light-primary bg-light-primary text-light-on-primary font-label text-label-md';
      render();
    };
  });

  const searchInp = document.getElementById('search-input');
  if (searchInp) searchInp.oninput = render;

  const sortSelect = document.getElementById('sort-select');
  if (sortSelect) sortSelect.onchange = render;

  document.querySelectorAll('input[name="colorFilter"]').forEach(r => r.onchange = render);

  const resetBtn = document.getElementById('reset-filters-btn');
  if (resetBtn) {
    resetBtn.onclick = () => {
      if (searchInp) searchInp.value = '';
      if (sortSelect) sortSelect.value = 'bestseller';
      const allRadio = document.querySelector('input[name="colorFilter"][value="all"]');
      if (allRadio) allRadio.checked = true;
      selectedSize = 'all';
      document.querySelectorAll('.size-chip').forEach(b => {
        b.className = 'size-chip px-3 py-1.5 rounded border border-light-outline-variant bg-light-surface-container-low text-light-on-surface font-label text-label-md';
      });
      const firstChip = document.querySelector('.size-chip[data-size="all"]');
      if (firstChip) firstChip.className = 'size-chip px-3 py-1.5 rounded border border-light-primary bg-light-primary text-light-on-primary font-label text-label-md';
      render();
    };
  }

  render();
}

// ==========================================
// 6. Product Detail Page Logic (product.html)
// ==========================================
function initProductPage() {
  const mainImg = document.getElementById('main-product-img');
  if (!mainImg) return; // Not on product details page

  // Parse product id from URL ?id=X
  const urlParams = new URLSearchParams(window.location.search);
  const idParam = parseInt(urlParams.get('id'), 10) || 1;
  const product = PRODUCTS_DATA.find(p => p.id === idParam) || PRODUCTS_DATA[0];

  let selectedSize = 'L';
  let selectedColor = product.color;
  let currentQty = 1;

  window.RizqFirebase?.trackEvent('view_item', {
    currency: 'EGP',
    value: product.price,
    items: [{
      item_id: String(product.id),
      item_name: product.name,
      price: product.price
    }]
  });

  // Set Content
  document.title = `${product.name} — رزق عامر | RIZQ AMER`;
  const breadcrumbName = document.getElementById('product-breadcrumb-name');
  if (breadcrumbName) breadcrumbName.textContent = product.name;

  const titleEl = document.getElementById('product-title');
  if (titleEl) titleEl.textContent = product.name;

  const skuEl = document.getElementById('product-sku');
  if (skuEl) skuEl.textContent = `SKU: ${product.sku}`;

  const priceEl = document.getElementById('product-price');
  if (priceEl) priceEl.textContent = `${product.price.toLocaleString('en-US')} ج.م`;

  const badgeEl = document.getElementById('product-badge');
  if (badgeEl) badgeEl.textContent = product.badge;

  const descEl = document.getElementById('product-desc');
  if (descEl) descEl.textContent = product.desc;

  const fabricEl = document.getElementById('product-fabric-info');
  if (fabricEl) fabricEl.textContent = product.fabric;

  // Gallery
  mainImg.src = product.img;
  mainImg.alt = `${product.name} - طقم كامل قطعتين`;

  const galleryContainer = document.getElementById('product-thumbnails');
  if (galleryContainer && product.gallery && product.gallery.length) {
    galleryContainer.innerHTML = product.gallery.map((imgSrc, idx) => `
      <button type="button" onclick="setMainImage('${imgSrc}', this)" class="thumb-btn aspect-[3/4] rounded overflow-hidden border-2 ${idx === 0 ? 'border-light-primary' : 'border-light-outline-variant'} bg-light-surface-container-lowest hover:border-light-primary transition-colors">
        <img src="${imgSrc}" alt="معاينة الصورة ${idx + 1}" class="w-full h-full object-cover object-top" />
      </button>
    `).join('');
  }

  // Color name
  const colorNameEl = document.getElementById('selected-color-name');
  if (colorNameEl) colorNameEl.textContent = selectedColor;

  // Size buttons handler
  window.selectProductSize = function (size, btn) {
    selectedSize = size;
    document.querySelectorAll('.detail-size-btn').forEach(b => {
      b.className = 'detail-size-btn py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md hover:border-light-primary';
    });
    btn.className = 'detail-size-btn py-2.5 rounded border border-light-primary bg-light-primary text-light-on-primary font-label text-label-md';
  };

  // Color selection
  window.selectProductColor = function (colorName, imgSrc, btn) {
    selectedColor = colorName;
    if (colorNameEl) colorNameEl.textContent = colorName;
    if (imgSrc) {
      mainImg.src = imgSrc;
    }
    document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('ring-2', 'ring-offset-2', 'ring-light-primary'));
    btn.classList.add('ring-2', 'ring-offset-2', 'ring-light-primary');
  };

  // Switch main image from thumbnail
  window.setMainImage = function (src, btn) {
    mainImg.src = src;
    document.querySelectorAll('.thumb-btn').forEach(b => {
      b.classList.remove('border-light-primary');
      b.classList.add('border-light-outline-variant');
    });
    if (btn) {
      btn.classList.remove('border-light-outline-variant');
      btn.classList.add('border-light-primary');
    }
  };

  // Quantity controls
  const qtyVal = document.getElementById('qty-val');
  window.changeProductQty = function (delta) {
    currentQty = Math.max(1, currentQty + delta);
    if (qtyVal) qtyVal.textContent = currentQty;
  };

  // Add to Cart
  const addBtn = document.getElementById('add-detail-btn');
  if (addBtn) {
    addBtn.onclick = () => {
      CartManager.addItem({
        id: product.id,
        name: product.name,
        img: product.img,
        price: product.price,
        color: selectedColor,
        size: selectedSize,
        qty: currentQty
      });
    };
  }

  // Related products cards
  const relatedContainer = document.getElementById('related-products-grid');
  if (relatedContainer) {
    const others = PRODUCTS_DATA.filter(p => p.id !== product.id).slice(0, 3);
    relatedContainer.innerHTML = others.map(o => `
      <a href="${PAGE_URLS.product}?id=${o.id}" class="luxury-card bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-row sm:flex-col group">
        <div class="w-28 sm:w-full aspect-[3/4] bg-light-surface-container overflow-hidden shrink-0">
          <img src="${o.img}" alt="${o.name}" class="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105" />
        </div>
        <div class="p-3 sm:p-4 flex flex-col justify-between flex-1 gap-1">
          <div>
            <h3 class="font-title text-sm sm:text-base text-light-primary font-bold group-hover:text-elegant-gold transition-colors">${o.name}</h3>
            <p class="font-body text-xs text-light-on-surface-variant mt-0.5">طقم قطعتين · ${o.color} + داخلية بيضاء</p>
          </div>
          <div class="flex items-center justify-between pt-2">
            <span class="font-mono text-sm sm:text-base text-light-primary font-bold tabular-nums">${o.price.toLocaleString('en-US')} ج.م</span>
            <span class="font-label text-xs text-light-secondary">عرض التفاصيل ←</span>
          </div>
        </div>
      </a>
    `).join('');
  }
}

// ==========================================
// 7. Home Page Logic (index.html)
// ==========================================
function initHomePage() {
  const bespokeContainer = document.getElementById('bespoke-atelier-section');
  if (!bespokeContainer) return; // Not on home page

  // Bespoke Atelier State
  const atelierState = {
    collar: 'ياقة بلدي مقفولة',
    collarDelta: 0,
    isEmbroidery: false,
    fabric: 'قطن مصري طويل التيلة',
    fabricBase: 1950,
    sizeMode: 'standard',
    stdSize: 'L'
  };

  window.setPreviewMode = function (mode) {
    const garmentBtn = document.getElementById('preview-mode-garment');
    const diagramBtn = document.getElementById('preview-mode-diagram');
    const garmentPanel = document.getElementById('garment-preview-panel');
    const diagramPanel = document.getElementById('diagram-preview-panel');
    if (!garmentPanel || !diagramPanel) return;

    if (mode === 'garment') {
      garmentPanel.classList.remove('hidden');
      diagramPanel.classList.add('hidden');
      if (garmentBtn) garmentBtn.className = 'py-2 px-3 rounded bg-light-primary text-light-on-primary font-label text-label-md';
      if (diagramBtn) diagramBtn.className = 'py-2 px-3 rounded text-light-on-surface-variant hover:text-light-primary font-label text-label-md';
    } else {
      garmentPanel.classList.add('hidden');
      diagramPanel.classList.remove('hidden');
      if (diagramBtn) diagramBtn.className = 'py-2 px-3 rounded bg-light-primary text-light-on-primary font-label text-label-md';
      if (garmentBtn) garmentBtn.className = 'py-2 px-3 rounded text-light-on-surface-variant hover:text-light-primary font-label text-label-md';
    }
  };

  window.selectCollar = function (name, delta, isEmbroidery, btn) {
    atelierState.collar = name;
    atelierState.collarDelta = delta;
    atelierState.isEmbroidery = isEmbroidery;
    document.querySelectorAll('.collar-card').forEach(c => {
      c.className = 'collar-card text-right p-4 rounded-md border border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary flex flex-col gap-2 transition-colors';
    });
    btn.className = 'collar-card text-right p-4 rounded-md border-2 border-light-primary bg-light-surface-container-low flex flex-col gap-2 transition-colors';
    const label = document.getElementById('preview-collar-label');
    if (label) label.textContent = name;
    updateBespokeSummary();
  };

  window.selectFabric = function (name, basePrice, swatchClass, btn) {
    atelierState.fabric = name;
    atelierState.fabricBase = basePrice;
    document.querySelectorAll('.fabric-card').forEach(c => {
      c.className = 'fabric-card text-right p-4 rounded-md border border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary flex flex-col gap-2 transition-colors';
    });
    btn.className = 'fabric-card text-right p-4 rounded-md border-2 border-light-primary bg-light-surface-container-low flex flex-col gap-2 transition-colors';
    const fl = document.getElementById('preview-fabric-label');
    if (fl) fl.textContent = name;
    const fs = document.getElementById('preview-fabric-swatch');
    if (fs) fs.className = 'w-7 h-7 rounded-full border border-light-outline shrink-0 ' + swatchClass;
    updateBespokeSummary();
  };

  window.setSizeMode = function (mode) {
    atelierState.sizeMode = mode;
    const stdBtn = document.getElementById('size-mode-std');
    const customBtn = document.getElementById('size-mode-custom');
    const stdPanel = document.getElementById('standard-sizes-panel');
    const customPanel = document.getElementById('custom-sizes-panel');
    if (mode === 'standard') {
      if (stdPanel) stdPanel.classList.remove('hidden');
      if (customPanel) customPanel.classList.add('hidden');
      if (stdBtn) stdBtn.className = 'px-3 py-1.5 rounded bg-light-primary text-light-on-primary font-label text-label-sm';
      if (customBtn) customBtn.className = 'px-3 py-1.5 rounded text-light-on-surface-variant font-label text-label-sm';
    } else {
      if (stdPanel) stdPanel.classList.add('hidden');
      if (customPanel) customPanel.classList.remove('hidden');
      if (customBtn) customBtn.className = 'px-3 py-1.5 rounded bg-light-primary text-light-on-primary font-label text-label-sm';
      if (stdBtn) stdBtn.className = 'px-3 py-1.5 rounded text-light-on-surface-variant font-label text-label-sm';
      window.setPreviewMode('diagram');
    }
    updateBespokeSummary();
  };

  window.pickStdSize = function (sz, btn) {
    atelierState.stdSize = sz;
    document.querySelectorAll('.std-size-btn').forEach(b => {
      b.className = 'std-size-btn py-2.5 rounded border border-light-outline-variant bg-light-surface-container-low font-label text-label-md';
    });
    btn.className = 'std-size-btn py-2.5 rounded border border-light-primary bg-light-primary text-light-on-primary font-label text-label-md';
    updateBespokeSummary();
  };

  window.stepMeasure = function (id, delta) {
    const inp = document.getElementById(id);
    if (!inp) return;
    const min = parseInt(inp.min, 10);
    const max = parseInt(inp.max, 10);
    const next = Math.min(max, Math.max(min, (parseInt(inp.value, 10) || min) + delta));
    inp.value = next;
    window.syncDiagramVals();
  };

  window.syncDiagramVals = function () {
    const lengthVal = document.getElementById('m-length') ? document.getElementById('m-length').value : 148;
    const shoulderVal = document.getElementById('m-shoulder') ? document.getElementById('m-shoulder').value : 48;
    const sleeveVal = document.getElementById('m-sleeve') ? document.getElementById('m-sleeve').value : 63;
    const chestVal = document.getElementById('m-chest') ? document.getElementById('m-chest').value : 116;

    if (document.getElementById('svg-length-val')) document.getElementById('svg-length-val').textContent = lengthVal;
    if (document.getElementById('svg-shoulder-val')) document.getElementById('svg-shoulder-val').textContent = shoulderVal;
    if (document.getElementById('svg-sleeve-val')) document.getElementById('svg-sleeve-val').textContent = sleeveVal;
    if (document.getElementById('svg-chest-val')) document.getElementById('svg-chest-val').textContent = chestVal;

    updateBespokeSummary();
  };

  window.highlightDiagram = function (zone) {
    ['length', 'shoulder', 'sleeve', 'chest'].forEach(z => {
      const el = document.getElementById('diag-' + z);
      if (!el) return;
      if (!zone) el.setAttribute('class', 'transition-opacity opacity-70');
      else if (z === zone) el.setAttribute('class', 'transition-opacity opacity-100');
      else el.setAttribute('class', 'transition-opacity opacity-25');
    });
  };

  window.suggestFit = function () {
    const h = parseInt(document.getElementById('helper-height').value, 10);
    const w = parseInt(document.getElementById('helper-weight').value, 10);
    const res = document.getElementById('helper-result');
    if (!res) return;

    if (!h || !w) {
      res.textContent = 'أدخل الطول والوزن لاقتراح المقاس الأنسب.';
      res.classList.remove('hidden');
      return;
    }
    let sz = 'L';
    if (w < 70) sz = 'M';
    else if (w <= 85) sz = 'L';
    else if (w <= 100) sz = 'XL';
    else if (w <= 115) sz = 'XXL';
    else sz = 'XXXL';
    res.textContent = `المقاس المقترح لك كبداية هو (${sz}) — ويمكنك دائمًا اختيار «تفصيل على المقاس» لضبط الطول والكتف بدقة.`;
    res.classList.remove('hidden');
  };

  function updateBespokeSummary() {
    const checks = Array.from(document.querySelectorAll('input[data-pocket-name]:checked'));
    const pocketsNames = checks.map(c => c.dataset.pocketName);
    const pocketsTotal = checks.reduce((s, c) => s + parseInt(c.dataset.pocketPrice, 10), 0);
    const total = atelierState.fabricBase + atelierState.collarDelta + pocketsTotal;
    const days = atelierState.isEmbroidery ? '5–7 أيام عمل' : '3–5 أيام عمل';
    const sizeText = atelierState.sizeMode === 'standard'
      ? `مقاس جاهز (${atelierState.stdSize})`
      : `تفصيل خاص (${document.getElementById('m-length')?.value || 148}×${document.getElementById('m-shoulder')?.value || 48}×${document.getElementById('m-sleeve')?.value || 63}×${document.getElementById('m-chest')?.value || 116} سم)`;

    const sumCollar = document.getElementById('sum-collar');
    if (sumCollar) sumCollar.textContent = atelierState.collar;

    const sumFabric = document.getElementById('sum-fabric');
    if (sumFabric) sumFabric.textContent = atelierState.fabric;

    const sumPockets = document.getElementById('sum-pockets');
    if (sumPockets) sumPockets.textContent = pocketsNames.length ? pocketsNames.join('، ') : 'بدون إضافات';

    const countPockets = document.getElementById('preview-pockets-count');
    if (countPockets) countPockets.textContent = `${pocketsNames.length} تفصيلة`;

    const sumSize = document.getElementById('sum-size');
    if (sumSize) sumSize.textContent = sizeText;

    const sumDays = document.getElementById('summary-days');
    if (sumDays) sumDays.textContent = days;

    const sumTotal = document.getElementById('sum-total-price');
    if (sumTotal) sumTotal.textContent = total.toLocaleString('en-US') + ' ج.م';

    const mobPrice = document.getElementById('mob-total-price');
    const mobDays = document.getElementById('mob-days');
    if (mobPrice) mobPrice.textContent = total.toLocaleString('en-US') + ' ج.م';
    if (mobDays) mobDays.textContent = days;

    const waMsg = `مرحبًا رزق عامر، أرغب في تفصيل طقم جلابية بلدي فاخر:%0A- الياقة: ${atelierState.collar}%0A- القماش: ${atelierState.fabric}%0A- التفاصيل: ${pocketsNames.join('، ') || 'أساسي'}%0A- المقاس: ${sizeText}%0A- التكلفة التقديرية: ${total.toLocaleString('en-US')} ج.م%0Aكفر الشيخ - أبراج الصيانة.`;
    const waHref = `https://wa.me/201013350062?text=${waMsg}`;

    const waLink = document.getElementById('whatsapp-order-link');
    if (waLink) waLink.href = waHref;

    const mobWa = document.getElementById('mob-wa-link');
    if (mobWa) mobWa.href = waHref;
  }

  window.addBespokeToCart = function () {
    const checks = Array.from(document.querySelectorAll('input[data-pocket-name]:checked'));
    const pocketsTotal = checks.reduce((s, c) => s + parseInt(c.dataset.pocketPrice, 10), 0);
    const total = atelierState.fabricBase + atelierState.collarDelta + pocketsTotal;
    const sizeText = atelierState.sizeMode === 'standard' ? atelierState.stdSize : 'تفصيل خاص';

    CartManager.addItem({
      id: Date.now(),
      name: `تفصيل خاص — طقم بلدي قطعتين (${atelierState.collar})`,
      img: 'https://lh3.googleusercontent.com/aida/ALJJyrCLN1fAK-SQmjPTbhD777luuJvuT6YCqMy1Cnl4RKHfxvlS7TEYkbLCUtzqVH51TlOEcrChnxfN4vM6yCDG1JXQ8gFKhzumK7QKB5gcY17f80moDdYvW3CBo3GvzKKYB-sgph_cDIB8Sc2rtthu_lJqYDD_1zfYYVuPdiUgsb3KTT0djsEtoOW7GQUHsJ9eEoekto1QnZdGsNdpY_CpEcmsVIHy24lCtIsdeCjZm7kKC7ajj7FfjBpgOg',
      price: total,
      color: atelierState.fabric,
      size: sizeText,
      qty: 1
    });
  };

  // Checkbox changes in bespoke atelier
  document.querySelectorAll('input[data-pocket-name]').forEach(input => {
    input.onchange = updateBespokeSummary;
  });

  // Booking Form Submission (Saved to Firestore + UI confirmation)
  const bookingForm = document.getElementById('booking-form');
  if (bookingForm) {
    bookingForm.onsubmit = async (e) => {
      e.preventDefault();
      const name = document.getElementById('bk-name')?.value.trim() || '';
      const phone = document.getElementById('bk-phone')?.value.trim() || '';
      const size = document.getElementById('bk-size')?.value || 'L';
      const color = document.getElementById('bk-color')?.value || '';

      const submitBtn = bookingForm.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'جاري تسجيل الحجز...';
      }

      if (window.RizqFirebase) {
        await window.RizqFirebase.saveBooking({ name, phone, size, color });
        window.RizqFirebase.trackEvent('generate_lead', { size, color });
      }

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'إرسال طلب الحجز والاستفسار';
      }

      const confirmMsg = document.getElementById('booking-confirm');
      if (confirmMsg) confirmMsg.classList.remove('hidden');
      showToast('تم تسجيل طلب الحجز بنجاح — سننتظرك في فرع كفر الشيخ!');
      bookingForm.reset();
    };
  }

  // Smart mobile bespoke sticky bar: only show when Bespoke Atelier is in viewport
  const mobBar = document.getElementById('mobile-atelier-bar');
  const atelierSec = document.getElementById('bespoke-atelier');
  if (mobBar && atelierSec && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            mobBar.classList.remove('bar-hidden');
          } else {
            mobBar.classList.add('bar-hidden');
          }
        });
      },
      { threshold: 0.08 }
    );
    observer.observe(atelierSec);
  }

  updateBespokeSummary();
}
