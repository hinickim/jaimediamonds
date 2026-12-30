const q = new URLSearchParams(location.search);
const pick = { step: 1, shape: SHAPES[q.get("shape")] ? q.get("shape") : "round", depth: DEPTHS[q.get("depth")] ? q.get("depth") : "vivid", carat: "1", ring: ringById(q.get("ring"))?.kind === "engagement" ? q.get("ring") : null, metal: "Platinum", size: SIZES[0] };
const mm = ct => 6.5 * Math.cbrt(ct); // a well-cut round
const cap = s => s[0].toUpperCase() + s.slice(1);

function steps() {
  const r = ringById(pick.ring), chosen = pick.ring !== null;
  const s = [["Choose your diamond", `${Number(pick.carat).toFixed(2)} ct ${DEPTHS[pick.depth][0]} ${SHAPES[pick.shape]}`], ["Choose a setting", pick.ring === "loose" ? "Loose stone" : r ? r.name : "Ten designs"], [pick.ring === "loose" ? "Review" : "Complete the ring", pick.ring === "loose" ? "Your stone" : "Metal and size"]];
  $("steps").innerHTML = s.map(([a, b], i) => `<li><button type="button" data-step="${i + 1}"${pick.step === i + 1 ? ' aria-current="step"' : ""}${i === 2 && !chosen ? " disabled" : ""}><span class="n">${i + 1}</span><span class="d"><span>${a}</span><span class="small muted">${b}</span></span></button></li>`).join("");
}
function one() {
  $("stage").innerHTML = `<div class="builder">
    <figure class="art"><img id="big" src="" alt=""><figcaption><strong id="cap"></strong><span class="muted" id="cap2"></span></figcaption></figure>
    <form class="panel" id="stone-form">
      <fieldset class="opt"><legend>Shape</legend><div class="icons">${Object.entries(SHAPES).map(([k, v]) => `<label><input type="radio" name="shape" value="${k}"${k === pick.shape ? " checked" : ""}>${sketchSVG(k)}${v}</label>`).join("")}</div></fieldset>
      <fieldset class="opt"><legend>Depth of blue</legend><div class="swatches" id="sw"></div><p class="muted" id="dtext"></p></fieldset>
      <div class="opt"><div class="t"><label for="carat">Carat</label><output id="ct" for="carat"></output></div><input type="range" id="carat" min="0.3" max="3" step="0.1" value="${pick.carat}"><div class="ends small muted"><span>0.30</span><span>3.00</span></div></div>
      <button class="btn wide">Choose a setting</button>
    </form></div>`;
  const paint = () => {
    $("big").src = stoneImg(pick.shape, pick.depth); $("big").alt = cap(stoneName(pick.shape, pick.depth, pick.carat));
    $("cap").textContent = cap(stoneName(pick.shape, pick.depth, pick.carat));
    $("cap2").textContent = pick.shape === "round" ? `About ${mm(+pick.carat).toFixed(1)} mm across` : "Price on request";
    $("ct").textContent = `${Number(pick.carat).toFixed(2)} ct`; $("dtext").textContent = DEPTHS[pick.depth][1];
    document.querySelectorAll("#sw img").forEach(i => { i.src = stoneImg(pick.shape, i.dataset.k, 1); });
    steps();
  };
  $("sw").innerHTML = Object.entries(DEPTHS).map(([k, d]) => `<label><input type="radio" name="depth" value="${k}"${k === pick.depth ? " checked" : ""}><img data-k="${k}" src="" alt="">${d[0]}</label>`).join("");
  const f = $("stone-form");
  f.addEventListener("input", () => { pick.shape = f.elements.shape.value; pick.depth = f.elements.depth.value; pick.carat = $("carat").value; paint(); });
  f.addEventListener("submit", e => { e.preventDefault(); go(2); });
  paint();
}
function two() {
  const list = RINGS.filter(r => r.kind === "engagement").sort((a, b) => (b.shape === pick.shape) - (a.shape === pick.shape));
  $("stage").innerHTML = `<div class="filters"><p>For your ${stoneName(pick.shape, pick.depth, pick.carat)}</p><button type="button" class="link" id="loose">Keep the stone loose</button></div>
    <div class="cards">${list.map(r => ringCard(r, "button")).join("")}</div>`;
  $("stage").querySelector(".cards").addEventListener("click", e => { const b = e.target.closest("[data-ring]"); if (b) { pick.ring = b.dataset.ring; go(3); } });
  $("loose").addEventListener("click", () => { pick.ring = "loose"; go(3); });
}
function three() {
  const loose = pick.ring === "loose", r = ringById(pick.ring), sel = (l, v) => l.map(x => `<option${x === v ? " selected" : ""}>${x}</option>`).join("");
  $("stage").innerHTML = `<div class="final">
    <div class="pair"${loose ? ' style="grid-template-columns:minmax(0,1fr)"' : ""}><figure><img src="${stoneImg(pick.shape, pick.depth)}" alt="${cap(stoneName(pick.shape, pick.depth))}"></figure>${loose ? "" : `<figure class="pad"><img src="img/rings/${r.id}.jpg" alt="${r.name} setting"></figure>`}</div>
    <form class="buy" id="finish">
      <div class="stack" style="gap:.6rem"><h2>${loose ? cap(SHAPES[pick.shape].toLowerCase()) + ", unset" : r.name + ", in " + DEPTHS[pick.depth][0].toLowerCase() + " blue"}</h2><p class="price">Price on request</p>
      ${loose || r.shape === pick.shape ? "" : `<p class="muted">${r.name} is pictured with a ${r.shape} stone. We confirm the fit for ${SHAPES[pick.shape].toLowerCase()} with your quote.</p>`}</div>
      <dl class="facts"><dt>Stone</dt><dd>${cap(stoneName(pick.shape, pick.depth, pick.carat))}</dd>${loose ? "" : `<dt>Setting</dt><dd>${r.name}</dd>`}</dl>
      ${loose ? "" : `<div class="field"><label for="metal">Metal you prefer</label><select id="metal">${sel(METALS, pick.metal)}</select></div>
      <div class="field"><label for="size">Ring size</label><select id="size">${sel(SIZES, pick.size)}</select></div>`}
      <button class="btn wide">Add to bag</button><p class="done" id="done" role="status" hidden></p>
      <p class="small muted">Stone pictures are computer drawings of the cut and shade. Your quote describes the actual stone.</p>
    </form></div>`;
  $("finish").addEventListener("input", () => { pick.metal = $("metal")?.value || pick.metal; pick.size = $("size")?.value || pick.size; });
  $("finish").addEventListener("submit", e => {
    e.preventDefault();
    Bag.add({ ring: loose ? null : r.id, shape: pick.shape, depth: pick.depth, carat: pick.carat, metal: loose ? null : pick.metal, size: loose ? null : pick.size });
    $("done").innerHTML = `Added to your bag. <a href="bag.html">View bag</a>`; $("done").hidden = false;
  });
}
function go(n, quiet) {
  pick.step = n; steps(); [one, two, three][n - 1]();
  if (!quiet) { $("steps").scrollIntoView({ block: "center" }); $("steps").querySelector("[aria-current]").focus({ preventScroll: true }); }
}
$("steps").addEventListener("click", e => { const b = e.target.closest("button"); if (b) go(+b.dataset.step); });
go(1, true);
