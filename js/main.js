(() => {
  const C = window.INVITE, $ = (s, r = document) => r.querySelector(s);
  const html = document.documentElement, body = document.body;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const get = (o, p) => p.split(".").reduce((a, k) => a && a[k], o);

  /* ----- bind config text ----- */
  document.querySelectorAll("[data-t]").forEach(el => { const v = get(C, el.dataset.t); if (v) el.textContent = v; });

  /* ----- families (groom first) ----- */
  const fam = (f, tag) => `<article class="fam" data-reveal><p class="label tag">${tag}</p><h3>${f.name}</h3>${
    f.blocks.map(b => `<div class="blk${b.label === "Residing at" ? " addr" : ""}"><span class="label">${b.label}</span>${b.lines.map(l => `<p>${l}</p>`).join("")}</div>`).join("")}</article>`;
  $("#famGrid").innerHTML = fam(C.families.groom, "The Groom") + '<div class="vline"></div>' + fam(C.families.bride, "The Bride");

  /* ----- optional details ----- */
  const R = C.reception, N = C.nikah;
  const t12 = t => { const [h, m] = t.split(":").map(Number); return `${(h % 12) || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`; };
  if (R.time) { const e = $("#rTime"); e.textContent = t12(R.time); e.hidden = false; }
  if (R.mapsUrl) { const a = $("#dirBtn"); a.href = R.mapsUrl; a.hidden = false; }
  if (N.date || N.time) { const e = $("#nWhen"); e.textContent = [N.date, N.time && t12(N.time)].filter(Boolean).join(" · "); e.hidden = false; }
  const M = C.assets.memories || {};
  if (M.proposal) { $("#memProposal img").src = M.proposal; $("#memProposal").hidden = false; }
  if (M.portrait || M.polaroid) {
    $("#memPortrait").hidden = !M.portrait; if (M.portrait) $("#memPortrait img").src = M.portrait;
    $("#memPolaroid").hidden = !M.polaroid; if (M.polaroid) $("#memPolaroid img").src = M.polaroid;
    $("#memories").hidden = false;
  }

  /* ----- opening sequence ----- */
  const vid = $("#vid"), openBtn = $("#openBtn"), skipBtn = $("#skipBtn");
  html.classList.add("locked");
  let done = false, started = false;
  const finish = () => {
    if (done) return; done = true;
    body.classList.add("opened"); html.classList.remove("locked");
    window.scrollTo(0, 0); initReveal();
    setTimeout(() => vid.pause(), 1000);
  };
  const start = () => {
    if (started) return; started = true;
    body.classList.add("playing"); startMusic();
    const p = vid.play();
    if (p && p.catch) p.catch(finish);
    vid.addEventListener("ended", finish, { once: true });
    vid.addEventListener("error", finish, { once: true });
    setTimeout(finish, ((vid.duration || 8) + 4) * 1000);   // safety net
  };
  openBtn.addEventListener("click", start);
  skipBtn.addEventListener("click", () => { started = true; startMusic(); finish(); });
  vid.addEventListener("error", () => { if (started) finish(); });

  /* ----- scroll reveal + gentle parallax ----- */
  function initReveal() {
    const els = document.querySelectorAll("[data-reveal],[data-reveal-slow]");
    if (!("IntersectionObserver" in window)) return els.forEach(e => e.classList.add("in"));
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .15, rootMargin: "0px 0px -6% 0px" });
    els.forEach(e => io.observe(e));
    if (reduce) return;
    const px = [...document.querySelectorAll("[data-parallax]")]; let tick = false;
    const run = () => { tick = false; const h = innerHeight;
      px.forEach(e => { const r = e.getBoundingClientRect(); if (r.bottom < 0 || r.top > h) return;
        e.style.translate = `0 ${((r.top + r.height / 2 - h / 2) * -0.045).toFixed(1)}px`; }); };
    addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(run); } }, { passive: true });
  }

  /* ----- countdown (Asia/Kolkata, +05:30) ----- */
  const target = new Date(`${R.isoDate}T${R.time || "00:00"}:00+05:30`).getTime();
  const pad = n => String(n).padStart(2, "0"), cd = $(".countdown");
  const tickCd = () => {
    const d = target - Date.now();
    if (d <= 0) { cd.classList.add("done"); $("#cdDone").hidden = false; return clearInterval(iv); }
    $("#cdD").textContent = pad(Math.floor(d / 864e5)); $("#cdH").textContent = pad(Math.floor(d / 36e5) % 24);
    $("#cdM").textContent = pad(Math.floor(d / 6e4) % 60); $("#cdS").textContent = pad(Math.floor(d / 1e3) % 60);
  };
  const iv = setInterval(tickCd, 1000); tickCd();

  /* ----- add to calendar (Google link + .ics) ----- */
  const ymd = R.isoDate.replace(/-/g, "");
  const nextDay = new Date(Date.parse(R.isoDate + "T00:00:00Z") + 864e5).toISOString().slice(0, 10).replace(/-/g, "");
  const title = "Wedding Reception of Abidh & Farzeena", loc = `${R.venue.name}, ${R.venue.place}`;
  const when = R.time ? { s: `${ymd}T${R.time.replace(":", "")}00`, e: `${ymd}T${pad((+R.time.slice(0, 2) + 3) % 24)}${R.time.slice(3)}00`, tz: ";TZID=Asia/Kolkata" } : { s: ymd, e: nextDay, tz: ";VALUE=DATE" };
  $("#calBtn").addEventListener("click", () => {
    const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Abidh & Farzeena//EN", "BEGIN:VEVENT", `UID:reception-${ymd}@abidh-farzeena`,
      `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, "")}`, `DTSTART${when.tz}:${when.s}`, `DTEND${when.tz}:${when.e}`,
      `SUMMARY:${title}`, `LOCATION:${loc}`, "DESCRIPTION:Together with our families we warmly invite you.", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" })); a.download = "abidh-farzeena-reception.ics";
    document.body.appendChild(a); a.click(); a.remove();
  });

  /* ----- share ----- */
  const toast = msg => { const t = $("#toast"); t.textContent = msg; t.classList.add("on"); setTimeout(() => t.classList.remove("on"), 2400); };
  $("#shareBtn").addEventListener("click", async () => {
    const data = { title: document.title, text: "You are warmly invited to the wedding reception of Abidh & Farzeena — 17 January 2027.", url: location.href };
    try { if (navigator.share) return await navigator.share(data); } catch (e) { if (e.name === "AbortError") return; }
    try { await navigator.clipboard.writeText(location.href); toast("Link copied"); } catch { toast(location.href); }
  });

  /* ----- background music (only if a licensed file is configured) ----- */
  let audio, musicOn = true;
  const mBtn = $("#musicBtn");
  function startMusic() {
    if (!C.assets.music || audio) return;
    audio = new Audio(C.assets.music); audio.loop = true; audio.volume = 0; mBtn.hidden = false;
    audio.play().then(() => fade(C.music.volume)).catch(() => { musicOn = false; mBtn.classList.add("muted"); });
  }
  function fade(to) {
    const from = audio.volume, t0 = performance.now(), ms = C.music.fadeMs;
    (function step(n) { const k = Math.min(1, (n - t0) / ms); audio.volume = from + (to - from) * k; if (k < 1) requestAnimationFrame(step); })(t0);
  }
  mBtn.addEventListener("click", () => {
    if (!audio) return; musicOn = !musicOn;
    mBtn.classList.toggle("muted", !musicOn); mBtn.setAttribute("aria-pressed", musicOn); mBtn.setAttribute("aria-label", musicOn ? "Mute music" : "Unmute music");
    if (musicOn) { audio.play(); fade(C.music.volume); } else { audio.pause(); }
  });
  document.addEventListener("visibilitychange", () => { if (audio && musicOn) document.hidden ? audio.pause() : audio.play().catch(() => {}); });
})();
