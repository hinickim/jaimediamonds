const KINDS = { all: "All rings", engagement: "Engagement", wedding: "Wedding bands" };
const HEADS = {
  all: ["Rings", "Settings chosen for one job: to hold a blue diamond well."],
  engagement: ["Engagement rings", "Ten settings, each pictured with a blue stone."],
  wedding: ["Wedding bands", "Pairs shaped by the same curve, to wear beside the blue."]
};
let kind = new URLSearchParams(location.search).get("kind"); if (!KINDS[kind]) kind = "all";
function render() {
  const list = RINGS.filter(r => kind === "all" || r.kind === kind);
  $("kinds").innerHTML = Object.entries(KINDS).map(([k, v]) => `<button type="button" data-k="${k}" aria-pressed="${k === kind}">${v}</button>`).join("");
  $("title").textContent = HEADS[kind][0]; $("sub").textContent = HEADS[kind][1];
  document.title = `${HEADS[kind][0]} | J’Aime Diamonds`;
  $("n").textContent = `${list.length} designs`;
  $("grid").innerHTML = list.map(r => ringCard(r)).join("");
  document.querySelectorAll(".top nav a").forEach(a => { const on = a.getAttribute("href") === (kind === "wedding" ? "rings.html?kind=wedding" : "rings.html"); on ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"); });
}
$("kinds").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  kind = b.dataset.k; history.replaceState(null, "", kind === "all" ? "rings.html" : `rings.html?kind=${kind}`);
  render(); document.querySelector(`#kinds [data-k=${kind}]`).focus();
});
render();
