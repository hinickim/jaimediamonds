const ring = ringById(new URLSearchParams(location.search).get("id"));
const options = (list, pick) => list.map(v => `<option${v === pick ? " selected" : ""}>${v}</option>`).join("");
if (!ring) {
  $("ring").innerHTML = `<div class="empty"><h1>We could not find that ring</h1><p>It may have been renamed. The full collection is one click away.</p><a class="btn" href="rings.html">See all rings</a></div>`;
} else {
  const r = ring, engaged = r.kind === "engagement", stock = !!SHAPES[r.shape]; // no loose-stone picture for hearts
  document.title = `${r.name} | J’Aime Diamonds`;
  $("ring").innerHTML = `
  <nav class="crumbs small" aria-label="Breadcrumb"><a href="index.html">Home</a><span aria-hidden="true">/</span><a href="rings.html${engaged ? "?kind=engagement" : "?kind=wedding"}">${engaged ? "Engagement rings" : "Wedding bands"}</a><span aria-hidden="true">/</span><span>${r.name}</span></nav>
  <div class="product">
    <div class="gallery">
      <figure class="main"><img src="img/rings/${r.id}.jpg" alt="${r.name}: ${r.line.toLowerCase()}"></figure>
      ${engaged && stock ? `<figure class="half"><img id="stone" src="${stoneImg(r.shape, "vivid")}" alt=""><figcaption id="stone-cap"></figcaption></figure>` : ""}
      ${r.scene ? `<figure class="half"><img src="img/rings/scene-rose.jpg" alt="The Promesse and Dentelle rings beside a blue rose" style="object-position:35% 88%"></figure>` : ""}
    </div>
    <form class="buy" id="buy">
      <div class="stack" style="gap:.6rem"><h1>${r.name}</h1><p class="price">${priceText(r)}</p><p>${r.text}</p></div>
      ${engaged ? `
      <fieldset class="opt"><legend>Depth of blue</legend><div class="swatches">${Object.entries(DEPTHS).map(([k, d]) => `<label><input type="radio" name="depth" value="${k}"${k === "vivid" ? " checked" : ""}><img src="${stoneImg(stock ? r.shape : "round", k, 1)}" alt="">${d[0]}</label>`).join("")}</div></fieldset>
      <div class="opt"><div class="t"><label for="carat">Centre stone</label><output id="ct" for="carat"></output></div><input type="range" id="carat" min="0.3" max="3" step="0.1" value="1"></div>` : ""}
      <div class="field"><label for="metal">Metal you prefer</label><select id="metal">${options(METALS, "Platinum")}</select></div>
      <div class="field"><label for="size">Ring size${engaged ? "" : ", or the first of the pair"}</label><select id="size">${options(SIZES)}</select></div>
      ${engaged ? "" : `<div class="field"><label for="size2">Second ring size</label><select id="size2">${options(["Just one band", ...SIZES], "Not sure yet")}</select></div>`}
      <div class="stack" style="gap:.7rem"><button class="btn wide">Add to bag</button>
      ${engaged ? `<a class="btn line wide" href="design.html?ring=${r.id}${stock ? "&shape=" + r.shape : ""}">Choose another stone</a>` : ""}</div>
      <p class="done" id="done" role="status" hidden></p>
      <div class="more">
        <details open><summary>The ring</summary><div><ul style="padding-left:1.1rem">${r.details.map(d => `<li>${d}</li>`).join("")}</ul></div></details>
        ${engaged ? `<details><summary>The stone</summary><div><p>A lab-grown blue diamond. It is crystallised carbon with the hardness of a mined diamond, and it was grown in a laboratory, not found in the ground.</p><p><a href="learn.html#blue">Where the blue comes from</a></p></div></details>` : ""}
        <details><summary>About these pictures</summary><div><p>${r.tinted ? "The centre stone has been coloured in this photograph to show the ring in blue. The loose stone is a computer drawing of the cut and shade." : "The photograph shows the pair together."} Colour, size and finish of the finished ring are confirmed with your quote.</p></div></details>
      </div>
    </form>
  </div>`;
  const val = id => $(id)?.value, dep = () => document.querySelector("[name=depth]:checked")?.value;
  const show = () => {
    if (!engaged) return;
    $("ct").textContent = `${Number(val("carat")).toFixed(2)} ct`;
    if (stock) { $("stone").src = stoneImg(r.shape, dep()); $("stone").alt = $("stone-cap").textContent = `${DEPTHS[dep()][0]} blue, ${SHAPES[r.shape].toLowerCase()} cut`; }
  };
  $("buy").addEventListener("input", show); show();
  $("buy").addEventListener("submit", e => {
    e.preventDefault();
    Bag.add({ ring: r.id, shape: engaged ? r.shape : null, depth: dep() || null, carat: val("carat") || null, metal: val("metal"), size: val("size"), size2: val("size2") || null });
    $("done").innerHTML = `${r.name} is in your bag. <a href="bag.html">View bag</a>`; $("done").hidden = false;
  });
}
