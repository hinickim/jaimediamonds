const $ = id => document.getElementById(id);
const AREAS = ["Central", "Causeway Bay", "Tsim Sha Tsui", "Mong Kok", "Hung Hom", "New Territories", "Online"];
const TYPES = { all: "All", shop: "Shops", online: "Online", trade: "Trade" };
const RANGE = { lab: "Lab-grown specialist", both: "Natural and lab-grown" };
const CHECKED = { own: "Details from the seller's site", guide: "Details from a published guide", fair: "HKTDC exhibitor list, Feb 2026" };
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const state = { type: "all" };

$("hero-gem").innerHTML = gemSVG("round", .009);
$("area").innerHTML = `<option value="">All districts</option>` + AREAS.map(a => `<option>${a}</option>`).join("");

const matches = (s, type) => {
  const q = $("q").value.trim().toLowerCase(), area = $("area").value;
  return (type === "all" || s.type === type) && (!area || s.area === area) &&
    (!q || [s.name, s.zh, s.address, s.zhAddress, s.note, s.area, s.phone].join(" ").toLowerCase().includes(q));
};

function row(s) {
  const map = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(`${s.address}, Hong Kong`);
  const kind = s.type === "trade" ? "Trade supplier" : RANGE[s.range] || "Sells lab-grown";
  return `<article class="row">
    <div><h3>${esc(s.name)}${s.zh ? ` <span lang="zh-HK">${esc(s.zh)}</span>` : ""}</h3><span class="small">${kind}</span></div>
    <div>${s.address ? `<a href="${esc(map)}" target="_blank" rel="noopener">${esc(s.address)}</a>` : `<span>No public address found</span>`}
      ${s.zhAddress ? `<span class="small" lang="zh-HK">${esc(s.zhAddress)}</span>` : ""}
      ${s.hours ? `<span class="small">${esc(s.hours)}</span>` : ""}
      ${s.note ? `<span class="small muted">${esc(s.note)}</span>` : ""}</div>
    <div class="links">${s.phone ? `<a href="tel:+852${s.phone.replace(/\D/g, "")}">+852 ${esc(s.phone)}</a>` : ""}
      ${s.web ? `<a href="${esc(s.web)}" target="_blank" rel="noopener">Visit website</a>` : ""}
      <a class="tag ${s.checked}" href="${esc(s.src)}" target="_blank" rel="noopener">${CHECKED[s.checked]}</a></div>
  </article>`;
}

function render() {
  $("types").innerHTML = Object.entries(TYPES).map(([k, v]) =>
    `<button type="button" id="type-${k}" data-type="${k}" aria-pressed="${state.type === k}">${v} <span>${STORES.filter(s => matches(s, k)).length}</span></button>`).join("");
  const found = STORES.filter(s => matches(s, state.type));
  $("count").textContent = found.length === 1 ? "1 listing" : `${found.length} listings`;
  $("list").innerHTML = AREAS.map(a => {
    const here = found.filter(s => s.area === a);
    return here.length ? `<section class="area"><h2>${a} <span>${here.length}</span></h2>${here.map(row).join("")}</section>` : "";
  }).join("") || `<p class="empty">No listings match. Try a shorter search or choose all districts.</p>`;
}
$("types").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  state.type = b.dataset.type; render(); $("type-" + state.type).focus();
});
$("q").addEventListener("input", render);
$("area").addEventListener("change", render);
render();
