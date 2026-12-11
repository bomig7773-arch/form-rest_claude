/* ===== main.js : 데이터 렌더링 + Swiper + 인터랙션 =====
   상품을 추가/수정하려면 아래 배열만 고치면 됩니다. [이미지, 이름, 원가, 할인율] */
const specials = [
  ["pillow", "화이트 베개 쿠션\n침실 인테리어", 40000, 30],
  ["plant", "그린 인테리어 식물\n브라운 화분", 50000, 20],
  ["dresser", "화이트 거울 화장대\n핑크 체어 세트", 500000, 30],
  ["bedding", "크림 컬러 침구\n이불·베개 세트", 160000, 25],
  ["drawer", "핑크 3단 서랍장\n골드 포인트", 300000, 20],
  ["dining", "타원형 다이닝 테이블\n체어 세트", 1200000, 25],
];
const warm = [
  ["warm1", "버건디 테이블웨어\n접시·볼 세트", 120000, 25],
  ["warm2", "우드 다이닝 테이블\n체어 세트", 1200000, 25],
  ["warm3", "그릴드 스테이크\n구운 채소 플레이터", 50000, 20],
  ["warm4", "버건디 필러 캔들\n3종 세트", 30000, 20],
  ["warm5", "클래식 실버 커트러리\n포크·나이프 세트", 60000, 25],
  ["warm6", "크리스마스 테이블 러너\n버건디 리본 포인트", 80000, 25],
  ["warm7", "클래식 패턴 식기\n접시·볼 세트", 100000, 30],
  ["warm8", "플라워 패턴 찻잔\n컵·소서 세트", 50000, 20],
];
const party = [
  ["party1", "레드 리본 글라스\n캔들 홀더", 28000, 30],
  ["party2", "크리스마스 홀리\n머그컵", 24000, 20],
  ["party3", "레드 베리\n크리스마스 가랜드", 48000, 25],
  ["party4", "윈터 우드\n세라믹 화병", 35000, 20],
  ["party5", "홀리데이 패턴\n디너 플레이트", 32000, 25],
  ["party6", "눈꽃 LED\n커튼 조명", 36000, 30],
  ["party7", "내추럴 그린\n도어 가랜드", 42000, 20],
  ["party8", "홈파티 글라스\n유리컵", 38000, 20],
];
const cats = [
  ["sofa", "쇼파"],
  ["1_dining", "다이닝"],
  ["light", "조명"],
  ["storage", "수납"],
  ["tv", "가전"],
  ["bed", "침대"],
];
const tagNames = [
  "#FORM & REST",
  "# 가구",
  "# 패브릭",
  "# 주방",
  "# 생활/가전",
  "# 조명/홈데코",
];
const bests = ["best1", "best2", "best3", "best4", "best5", "best6"];

const won = (n) => n.toLocaleString("ko-KR");
/* 상품 카드 HTML 만들기 (할인가 = 원가 × (1-할인율)) */
const card = ([
  img,
  name,
  price,
  rate,
]) => `<div class="swiper-slide"><article class="card">
 <div class="thumb"><img src="images/${img}.jpg" alt=""></div>
 <p class="name">${name.replace("\n", "<br>")}</p><p class="origin">${won(price)}</p>
 <p class="price"><span class="rate">${rate}%</span>${won((price * (100 - rate)) / 100)}원<button class="heart" aria-label="찜하기">♡</button></p></article></div>`;
const fill = (id, html) => (document.getElementById(id).innerHTML = html);
fill("specialList", specials.map(card).join(""));
fill("warmList", warm.map(card).join(""));
fill("partyList", party.map(card).join(""));
fill(
  "catList",
  cats
    .map(([i, t]) => `<li><img src="images/cat-${i}.jpg" alt="">${t}</li>`)
    .join(""),
);
fill(
  "tags",
  tagNames
    .map((t, i) => `<button class="${i ? "" : "active"}">${t}</button>`)
    .join(""),
);
fill(
  "bestList",
  bests
    .map(
      (b) =>
        `<div class="swiper-slide"><img src="images/${b}.jpg" alt=""></div>`,
    )
    .join(""),
);

/* --- Swiper --- */
const hero = new Swiper("#heroSwiper", {
  loop: true,
  autoplay: { delay: 3000, disableOnInteraction: false },
  pagination: { el: ".hero-bar .swiper-pagination", type: "progressbar" },
  slidesPerView: 1,
  breakpoints: { 601: { slidesPerView: 1 } },
}); // PC/태블릿 3장, 모바일 1장
const prod = {
  scrollbar: { el: null, draggable: true },
  spaceBetween: 16,
  grabCursor: true,
};
const mk = (sel, bp) =>
  new Swiper(sel, {
    ...prod,
    scrollbar: { el: sel + " .swiper-scrollbar", draggable: true },
    slidesPerView: 2.2,
    breakpoints: bp,
  });
/* 금주의 특가: PC 에서만 슬라이드, 태블릿/모바일은 그리드(CSS) */
new Swiper("#specialSwiper", {
  ...prod,
  scrollbar: { el: "#specialSwiper .swiper-scrollbar", draggable: true },
  enabled: false,
  slidesPerView: 6,
  breakpoints: {
    0: { enabled: false },
    1025: { enabled: true, slidesPerView: 6 },
  },
});
mk("#warmSwiper", {
  601: { slidesPerView: 4.2 },
  1025: { slidesPerView: 6.5 },
});
mk("#partySwiper", {
  601: { slidesPerView: 4.2 },
  1025: { slidesPerView: 6.5 },
});
new Swiper("#bestSwiper", {
  slidesPerView: 3.3,
  spaceBetween: 16,
  breakpoints: { 1025: { slidesPerView: 6 } },
});

/* --- 인터랙션 --- */
// 배너 일시정지/재생
const tg = document.getElementById("heroToggle");
let playing = true;
tg.onclick = () => {
  playing ? hero.autoplay.stop() : hero.autoplay.start();
  playing = !playing;
  tg.textContent = playing ? "⏸" : "▶";
};
// 모바일 햄버거 메뉴
const mb = document.getElementById("menuBtn"),
  gnb = document.getElementById("gnb");
mb.onclick = () => {
  const o = gnb.classList.toggle("open");
  mb.setAttribute("aria-expanded", o);
};
// 찜하기 하트
document.addEventListener("click", (e) => {
  const h = e.target.closest(".heart");
  if (!h) return;
  e.preventDefault();
  h.classList.toggle("on");
  h.textContent = h.classList.contains("on") ? "♥" : "♡";
});
// 해시태그 탭
document.getElementById("tags").onclick = (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  document
    .querySelectorAll("#tags button")
    .forEach((x) => x.classList.toggle("active", x === b));
};
// SHOP THE ROOM 탭 (이미지 교체)
const rooms = ["living", "dining", "bed"];
document.querySelectorAll("#roomTabs button").forEach(
  (b, i) =>
    (b.onclick = () => {
      document
        .querySelectorAll("#roomTabs button")
        .forEach((x) => x.classList.toggle("active", x === b));
      document.getElementById("roomImg").src = `images/room-${rooms[i]}.jpg`;
    }),
);
