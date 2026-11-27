const TELEGRAM_USERNAME = "RotbeYekk";
const TG_LINK = `tg://resolve?domain=${TELEGRAM_USERNAME}`;

const PRODUCTS = [
  { icon: "📱", name: "🌐شماره مجازی", desc: "شماره مجازی از ۲۳ کشور مختلف برای فعال‌سازی تلگرام و سایر پیام‌رسان‌ها", img: "Images/virtual_number_blue.jpg", price: 160000, type: "countries" },
  { icon: "👤", name: "اکانت جعلی(Fake)", desc: "اکانت تلگرام با تگ مستطیلی «Fake» در کنار نام اکانت", img: "Images/fake_account_badge_no_background_avatar.jpg", price: 250000, type: "direct" },
  { icon: "⚠️", name: "اکانت  Scam", desc: "اکانت تلگرام با تگ مستطیلی «Scam» در کنار نام اکانت", img: "Images/scam_account_badge.jpg", price: 400000, type: "direct" },
  { icon: "📢", name: " چنل جعلی(Fake)", desc: "کانال تلگرام با تگ مستطیلی «Fake» در کنار نام کانال", img: "Images/channel_fake_badge.jpg", price: 400000, type: "direct" },
  { icon: "🚫", name: "چنل  Scam", desc: "کانال تلگرام با تگ مستطیلی «Scam» در کنار نام کانال", img: "Images/scam_channel_badge_channel.jpg", price: 160000, type: "direct" },
  { icon: "🎁", name: "🧸گیفت تلگرام و NFT", desc: "روی دکمه خرید بزنید تا تمام گیفت ها را ببینید", img: "Images/telegram_gifts_nft_teddy_red_heart.jpg", price: null, type: "gifts" },
  { icon: "⭐", name: "⭐استارز تلگرام", desc: "با استارز برای خودت یا هرکی که دوسش داری گیفت بخر و هدیه بده", img: "Images/telegram_stars_product.jpg", price: null, type: "direct" },
  { icon: "🤖", name: "🤖سلف تلگرام", desc: "سلف ۳ ماهه برای اکانت تلگرام", img: "Images/telegram_self_style.jpg", price: 200000, type: "direct" },
  { icon: "🚀", name: "خدمات کانال و گروه تلگرام", desc: "بوست، ممبر، ویو و ری اکشن پست برای کانال و گروه تلگرام", img: "Images/telegram_channel_group_photo_1000x1000.jpg", price: null, type: "direct" },
  { icon: "📸", name: "خدمات اینستاگرام", desc: "فالوور، لایک، کامنت و سایر خدمات اینستاگرام", img: "Images/instagram_services_error_shop.jpg", price: null, type: "direct" },
  { icon: "🔵", name: "خدمات روبیکا", desc: "تمام خدمات اپلیکیشن روبیکا", img: "Images/rubika_services_error_shop.jpg", price: null, type: "direct" },
  { icon: "💎", name: "پرمیوم تلگرام", desc: "اشتراک پرمیوم ۳، ۶ و ۱۲ ماهه تلگرام", img: "Images/telegram_premium_durations_3_6_12_months.jpg", price: null, type: "direct" },
  { icon: "⛔", name: "بن کانال روبیکا", desc: "بن کانال روبیکا", img: "Images/rubika_red_prohibition_error_shop.jpg", price: null, type: "direct" },
  { icon: "💻", name: "ساخت وبسایت و ربات", desc: "وبسایت و ربات تلگرامی اختصاصی برای فروشگاه شما", img: "Images/website_bot_product.jpg", price: null, type: "direct" },
  { icon: "🌐", name: "تمام خدمات مجازی", desc: "هر خدمات مجازی که نیاز دارید، فقط کافیه به ما بسپارید", img: "", price: null, type: "direct" },
];

const COUNTRIES = [
  ["🇮🇷", "ایران"], ["🇺🇸", "آمریکا"], ["🇷🇺", "روسیه"], ["🇫🇯", "فیجی"],
  ["🇮🇩", "اندونزی"], ["🇹🇭", "تایلند"], ["🇩🇪", "آلمان"], ["🇮🇶", "عراق"],
  ["🇪🇸", "اسپانیا"], ["🇹🇷", "ترکیه"], ["🇦🇺", "استرالیا"], ["🇳🇱", "هلند"],
  ["🇮🇹", "ایتالیا"], ["🇺🇦", "اوکراین"], ["🇧🇪", "بلژیک"], ["🇫🇷", "فرانسه"],
  ["🇦🇪", "امارات متحده عربی"], ["🇮🇳", "هند"], ["🇧🇷", "برزیل"], ["🇲🇽", "مکزیک"],
  ["🇨🇦", "کانادا"], ["🇷🇴", "رومانی"], ["🇦🇹", "اتریش"],
];


const GIFTS_REGULAR = [
  ["🧸", "تدی", "Bear"], ["💝", "قلب", "Heart"], ["🌹", "رز", "Rose"],
  ["🎁", "جعبه کادو", "Gift Box"], ["🎂", "کیک", "Cake"], ["💐", "دسته گل", "Bouquet"],
  ["🚀", "موشک", "Rocket"], ["🍾", "شامپاین", "Champagne"], ["🏆", "جام", "Trophy"],
  ["💍", "حلقه", "Ring"], ["💎", "الماس", "Diamond"],
];
const GIFTS_NFT = [
  ["🐸", "پلاش پپه", "Plush Pepe"], ["🧢", "کلاه دورف", "Durov's Cap"], ["💖", "گردنبند قلب", "Heart Locket"],
  ["🍑", "هلوی گران‌بها", "Precious Peach"], ["🌹", "رز ابدی", "Eternal Rose"], ["💍", "حلقه الماس", "Diamond Ring"],
  ["🎒", "کیسه غنیمت", "Loot Bag"], ["⌚", "ساعت سوئیسی", "Swiss Watch"], ["🎩", "کلاه سیلندر", "Top Hat"],
  ["🧞", "چراغ جادو", "Genie Lamp"], ["🐱", "گربه ترسیده", "Scared Cat"], ["🪆", "عروسک ودو", "Voodoo Doll"],
  ["🏅", "اسکار کوچک", "Mini Oscar"], ["🧴", "عطر", "Perfume Bottle"], ["🧪", "معجون جادویی", "Magic Potion"],
  ["🕯️", "شمع عشق", "Love Candle"], ["🐸", "قورباغه بوسیده", "Kissed Frog"], ["🧿", "چشم شیطان", "Evil Eye"],
  ["🍷", "شراب ادویه‌دار", "Spiced Wine"], ["🃏", "کلاه دلقک", "Jester Hat"], ["🐍", "جعبه مار", "Snake Box"],
  ["🥚", "تخم‌مرغ عید", "Easter Egg"], ["🕯️", "شمع تولد", "B-Day Candle"], ["🍭", "آبنبات چوبی", "Lol Pop"],
  ["🍪", "کوکی قلبی", "Cookie Heart"], ["🐰", "خرگوش ژله‌ای", "Jelly Bunny"], ["⚔️", "شمشیر نوری", "Light Sword"],
  ["🗓️", "تقویم رومیزی", "Desk Calendar"], ["☃️", "گوی برفی", "Snow Globe"], ["❤️", "قلب به‌دام‌افتاده", "Trapped Heart"],
  ["👜", "کیسه شیک", "Swag Bag"], ["🎤", "اسنوپ داگ", "Snoop Dogg"], ["🧦", "جوراب کریسمس", "Xmas Stocking"],
  ["🍬", "عصای شکلاتی", "Candy Cane"], ["🔔", "زنگوله", "Jingle Bells"], ["⭐", "ستاره آویز", "Hanging Star"],
];


const $ = (s, el = document) => el.querySelector(s);
const faNum = (n) => Number(n).toLocaleString("fa-IR");

document.querySelectorAll(".tg-link").forEach((a) => (a.href = TG_LINK));


const grid = $("#grid");

PRODUCTS.forEach((p) => {
  const card = document.createElement("article");
  card.className = "card";

  const pic = p.img
    ? `<img src="${p.img}" alt="${p.name}" loading="lazy">`
    : `<span>${p.icon}</span>`;

  const price =
    p.price !== null && p.price !== undefined && p.price !== ""
      ? `<div class="price">${faNum(p.price)} تومان</div>`
      : `<div class="price ask">قیمت: در تلگرام بپرسید</div>`;

  card.innerHTML = `
    <div class="pic">${pic}</div>
    <div class="info">
      <h3>${p.name}</h3>
      <p>${p.desc}</p>
      ${price}
      <a class="btn buy" href="${TG_LINK}">خرید</a>
    </div>`;

  const btn = $(".buy", card);
  if (p.type === "countries" || p.type === "gifts") {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      p.type === "countries" ? openCountries() : openGifts();
    });
  }
  grid.appendChild(card);
});


const overlay = $("#overlay");
const overlayTitle = $("#overlayTitle");
const overlayMsg = $("#overlayMsg");
const overlayBody = $("#overlayBody");

function showOverlay(title, msg, html) {
  overlayTitle.textContent = title;
  overlayMsg.textContent = msg;
  overlayBody.innerHTML = html;
  overlay.hidden = false;
  overlay.scrollTop = 0;
  document.body.classList.add("lock");
  history.pushState({ overlay: true }, "");
}
function hideOverlay() {
  overlay.hidden = true;
  document.body.classList.remove("lock");
}
function closeOverlay() {
  if (history.state && history.state.overlay) history.back();
  else hideOverlay();
}
$("#overlayBack").addEventListener("click", closeOverlay);
window.addEventListener("popstate", hideOverlay);

function openCountries() {
  const items = COUNTRIES.map(
    ([flag, name]) =>
      `<a class="opt" href="${TG_LINK}"><span class="em">${flag}</span><span>${name}</span></a>`
  ).join("");
  showOverlay(
    "شماره مجازی",
    "شماره‌ای که از هر کشور می‌خواهید را انتخاب کنید 👇",
    `<div class="opt-grid">${items}</div>`
  );
}

function openGifts() {
  const make = (list) =>
    list
      .map(
        ([em, fa, en]) =>
          `<a class="opt" href="${TG_LINK}"><span class="em">${em}</span><span>${fa}<small>${en}</small></span></a>`
      )
      .join("");
  showOverlay(
    "🎁 گیفت‌های تلگرام",
    "گیفت مورد نظرتان را انتخاب کنید 👇",
    `<h3 class="sub-title">گیفت‌های معمولی</h3>
     <div class="opt-grid">${make(GIFTS_REGULAR)}</div>
     <h3 class="sub-title">گیفت‌های NFT</h3>
     <div class="opt-grid">${make(GIFTS_NFT)}</div>`
  );
}


const menuBtn = $("#menuBtn");
const menu = $("#menu");

function toggleMenu(force) {
  const open = force !== undefined ? force : menu.hidden;
  menu.hidden = !open;
  menuBtn.setAttribute("aria-expanded", String(open));
}
menuBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  toggleMenu();
});
menu.addEventListener("click", (e) => {
  if (e.target.tagName === "A") toggleMenu(false);
});
document.addEventListener("click", (e) => {
  if (!menu.hidden && !menu.contains(e.target)) toggleMenu(false);
});


const bootLines = [
  "ERROR Shop | فروشگاه خدمات مجازی",
  "✔ تمام خدمات مجازی ✔",
];
(function typeBoot() {
  const el = $("#boot");
  let line = 0, ch = 0;
  function tick() {
    const text = bootLines[line];
    el.textContent = text.slice(0, ch++);
    if (ch <= text.length) return setTimeout(tick, 45);
    ch = 0;
    line = (line + 1) % bootLines.length;
    setTimeout(tick, 1400);
  }
  tick();
})();


(function rain() {
  const c = $("#rain");
  const ctx = c.getContext("2d");
  const chars = "01ERROR#%$<>/\\";
  const size = 14;
  let cols, drops;

  function resize() {
    c.width = window.innerWidth;
    c.height = window.innerHeight;
    cols = Math.floor(c.width / size);
    drops = Array.from({ length: cols }, () => Math.random() * -50);
  }
  resize();
  window.addEventListener("resize", resize);

  let last = 0;
  function draw(t) {
    requestAnimationFrame(draw);
    if (document.hidden || t - last < 70) return;
    last = t;
    ctx.fillStyle = "rgba(3, 3, 3, 0.12)";
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.fillStyle = "#43fa32";
    ctx.font = size + "px monospace";
    for (let i = 0; i < cols; i++) {
      const ch = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillText(ch, i * size, drops[i] * size);
      if (drops[i] * size > c.height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
  }
  requestAnimationFrame(draw);
})();


function countUp(el) {
  const target = Number(el.dataset.count);
  const start = performance.now();
  const dur = 1400;
  (function step(now) {
    const p = Math.min((now - start) / dur, 1);
    el.textContent = "+" + faNum(Math.round(target * p));
    if (p < 1) requestAnimationFrame(step);
  })(start);
}

const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("show");
      if (en.target.classList.contains("stats")) countUp($("#clients"));
      io.unobserve(en.target);
    });
  },
  { threshold: 0.12 }
);
document
  .querySelectorAll(".stats, #products .card, #why .box, #guide .box, #faq .box, .footer")
  .forEach((el) => {
    el.classList.add("reveal");
    io.observe(el);
  });