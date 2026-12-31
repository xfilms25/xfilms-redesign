// X Films — Watch page: countdown to the premiere.
(() => {
  const box = document.getElementById("countdown");
  if (!box) return;
  const date = new Date(box.dataset.date);
  const film = box.dataset.film;
  const when = box.querySelector(".when");
  const btn = document.getElementById("main-play");
  let timer;

  const writeDate = () => {
    const es = window.XF && XF.lang === "es";
    const d = date.toLocaleString(es ? "es-VE" : "en-US", { dateStyle: "long", timeStyle: "short" });
    when.textContent = es ? "Estreno: " + d + " (tu hora)" : "Premieres " + d + " (your time)";
  };

  const tick = () => {
    const left = date - Date.now();
    if (left <= 0) {
      clearInterval(timer);
      box.hidden = true;
      if (film) { btn.dataset.trailer = film; btn.querySelector("span").textContent = "Watch the film"; }
      return;
    }
    const t = Math.floor(left / 1000);
    const v = { d: Math.floor(t / 86400), h: Math.floor(t / 3600) % 24, m: Math.floor(t / 60) % 60, s: t % 60 };
    for (const k in v) box.querySelector('[data-u="' + k + '"]').textContent = String(v[k]).padStart(2, "0");
  };

  writeDate();
  document.addEventListener("xf:lang", writeDate);
  timer = setInterval(tick, 1000);
  tick();
})();
