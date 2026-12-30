/* Hero: the pencil drawing is traced, then the stone appears exactly behind it and starts to turn */
(() => {
  const box = $("hero-stone"), film = $("hero-film"), still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  box.insertAdjacentHTML("beforeend", sketchSVG("hero"));
  const light = () => { box.classList.add("lit"); if (!still) film.play().catch(() => {}); };
  still ? light() : setTimeout(light, 2100);
})();

/* Shapes */
$("shape-rail").innerHTML = Object.entries(SHAPES).map(([k, v], i) =>
  `<a href="design.html?shape=${k}" style="--i:${i}"><span class="shape-art">${sketchSVG(k)}<img src="${stoneImg(k, "vivid", 1)}" alt="" loading="lazy"></span>${v}</a>`).join("");
const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("seen"); seen.unobserve(e.target); } }), { threshold: .3 });
seen.observe($("shape-rail"));

$("picks").innerHTML = ["promesse", "ruban", "aurore", "murmure"].map(id => ringCard(ringById(id))).join("");

/* Colour depth */
$("depth-art").innerHTML = Object.entries(DEPTHS).map(([k, d]) => `<img src="${stoneImg("oval", k)}" alt="${d[0]} blue oval lab-grown diamond" data-k="${k}" loading="lazy">`).join("");
$("depth-pick").insertAdjacentHTML("beforeend", Object.entries(DEPTHS).map(([k, d]) =>
  `<label><input type="radio" name="depth" value="${k}"${k === "vivid" ? " checked" : ""}><img src="${stoneImg("oval", k, 1)}" alt="">${d[0]}</label>`).join(""));
const depth = () => {
  const k = document.querySelector("[name=depth]:checked").value;
  document.querySelectorAll("#depth-art img").forEach(i => { i.classList.toggle("on", i.dataset.k === k); i.setAttribute("aria-hidden", i.dataset.k !== k); });
  $("depth-text").textContent = DEPTHS[k][1]; $("depth-link").href = `design.html?shape=oval&depth=${k}`;
};
$("depth-pick").addEventListener("change", depth); depth();
