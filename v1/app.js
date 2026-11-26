const $ = (s, el = document) => el.querySelector(s);

/* ---------- Profile gate ---------- */
document.querySelectorAll(".profile").forEach((p) =>
  p.addEventListener("click", () => {
    $("#avatar").textContent = p.dataset.name;
    $("#gate").classList.add("hide");
    $("#heroVideo").play().catch(() => {});
  })
);

/* ---------- Nav background on scroll ---------- */
addEventListener("scroll", () => $("#nav").classList.toggle("solid", scrollY > 60));

/* ---------- Hero ---------- */
const metaHTML = (t) =>
  `<span class="match">${t.match}% Match</span><span>${t.year}</span><span class="pill">${t.rating}</span><span>${t.length}</span><span class="pill">HD</span>`;

function setHero(t) {
  const v = $("#heroVideo");
  v.src = t.video;
  v.poster = t.img;
  $("#heroTitle").textContent = t.title;
  $("#heroDesc").textContent = t.desc;
  $("#heroMeta").innerHTML = metaHTML(t);
  $("#heroAge").textContent = t.rating;
  $("#heroPlay").onclick = () => openModal(t, true);
  $("#heroInfo").onclick = () => openModal(t);
}
setHero(HERO);
$("#mute").onclick = () => {
  const v = $("#heroVideo");
  v.muted = !v.muted;
  $("#mute").textContent = v.muted ? "🔇" : "🔊";
};

/* ---------- Rows ---------- */
function cardHTML(t, i, row) {
  if (row.top10)
    return `<div class="card" data-id="${t.id}"><div class="num">${i + 1}</div><div class="poster"><img loading="lazy" src="${t.img}" alt="${t.title}"></div></div>`;
  const isOrig = t.id.startsWith("f-");
  return `<div class="card ${row.tall ? "tall" : ""}" data-id="${t.id}">
    <img loading="lazy" src="${row.tall ? t.img.replace("/600/340", "/400/600") : t.img}" alt="${t.title}">
    ${row.tall ? "" : `<video muted loop playsinline preload="none" data-src="${t.video}"></video>`}
    ${isOrig ? `<div class="orig">NOCTURO ORIGINAL</div>` : ""}
    <div class="label">${t.title}</div>
    <div class="info">
      <div class="mini"><span>▶</span><span>＋</span><span>👍</span></div>
      <div><span class="m">${t.match}% Match</span> · ${t.rating} · ${t.length}</div>
      <div class="g">${t.genres.join(" • ")}</div>
    </div>
  </div>`;
}

function renderRows(rows) {
  $("#rows").innerHTML = rows
    .map(
      (row, r) => `<section class="row ${row.top10 ? "top10" : ""}">
        <h2>${row.name} <small>Explore all ›</small></h2>
        <div class="track-wrap">
          <button class="arrow l" data-r="${r}" data-d="-1">‹</button>
          <div class="track" id="track-${r}">${row.items.map((t, i) => cardHTML(t, i, row)).join("")}</div>
          <button class="arrow r" data-r="${r}" data-d="1">›</button>
        </div>
      </section>`
    )
    .join("");
  bindCards();
}

function bindCards() {
  document.querySelectorAll(".arrow").forEach((a) =>
    a.addEventListener("click", () => {
      const tr = $("#track-" + a.dataset.r);
      tr.scrollBy({ left: a.dataset.d * tr.clientWidth * 0.8 });
    })
  );
  document.querySelectorAll(".card").forEach((c) => {
    let timer;
    const v = $("video", c);
    c.addEventListener("click", () => openModal(byId[c.dataset.id]));
    if (!v) return;
    c.addEventListener("mouseenter", () => {
      timer = setTimeout(() => {
        if (!v.src) v.src = v.dataset.src;
        v.currentTime = 4;
        v.play().then(() => c.classList.add("playing")).catch(() => {});
      }, 600);
    });
    c.addEventListener("mouseleave", () => {
      clearTimeout(timer);
      c.classList.remove("playing");
      v.pause();
    });
  });
}
renderRows(ROWS);

/* ---------- Search ---------- */
$("#search").addEventListener("input", (e) => {
  const q = e.target.value.trim().toLowerCase();
  if (!q) return renderRows(ROWS);
  const hits = ALL.filter((t) => (t.title + " " + t.genres.join(" ") + " " + t.desc).toLowerCase().includes(q));
  renderRows([{ name: hits.length ? `Results for “${e.target.value}”` : `No results for “${e.target.value}”`, items: hits }]);
  scrollTo({ top: innerHeight * 0.6 });
});

/* ---------- Modal ---------- */
const modal = $("#modal");
function openModal(t, fromStart = false) {
  const v = $("#modalVideo");
  v.src = t.video;
  v.poster = t.img;
  v.muted = !fromStart;
  if (!fromStart) v.currentTime = 0;
  v.play().catch(() => {});
  $("#heroVideo").pause();
  $("#mTitle").textContent = t.title;
  $("#mMeta").innerHTML = metaHTML(t);
  $("#mDesc").textContent = t.desc;
  $("#mSide").innerHTML = `<div><b>Genres:</b> ${t.genres.join(", ")}</div><div><b>This title is:</b> Atmospheric, Gripping</div><div><b>Audio:</b> English, Arabic, French</div><div><b>Subtitles:</b> English, Arabic</div>`;
  $("#mPlay").onclick = () => { v.muted = false; v.currentTime = 0; v.play(); };
  $("#mList").onclick = (e) => (e.target.textContent = "✓ In Watchlist");
  $("#mList").textContent = "＋ Watchlist";
  const similar = ALL.filter((x) => x.id !== t.id && x.genres.some((g) => t.genres.includes(g)))
    .concat(ALL.filter((x) => x.id !== t.id))
    .filter((x, i, a) => a.indexOf(x) === i)
    .slice(0, 6);
  $("#mGrid").innerHTML = similar
    .map((s) => `<div class="g-card" data-id="${s.id}"><img loading="lazy" src="${s.img}" alt=""><div><b>${s.title}</b><span style="color:var(--mint)">${s.match}% Match</span> · ${s.year}</div></div>`)
    .join("");
  document.querySelectorAll(".g-card").forEach((g) => (g.onclick = () => { modal.scrollTo({ top: 0 }); openModal(byId[g.dataset.id]); }));
  modal.classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeModal() {
  modal.classList.remove("open");
  $("#modalVideo").pause();
  document.body.style.overflow = "";
  $("#heroVideo").play().catch(() => {});
}
$("#close").onclick = closeModal;
modal.addEventListener("click", (e) => e.target === modal && closeModal());
addEventListener("keydown", (e) => e.key === "Escape" && closeModal());
