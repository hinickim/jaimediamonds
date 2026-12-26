const $ = id => document.getElementById(id);

/* ---------- Shapes ---------- */
const SHAPES = {
  round: ["Round brilliant", "The benchmark for sparkle. Its 57 or 58 facets were worked out to return as much light as possible, and it is the only shape with a widely used overall cut grade.", "1.00", "Brilliant", "Hides inclusions and colour well", "More rough is lost in cutting, so it often costs more per carat than other shapes."],
  oval: ["Oval", "Round-style sparkle in a longer outline that covers more of the finger for its weight.", "1.35 to 1.50", "Brilliant", "Hides inclusions well; colour can gather at the ends", "Check for a bow-tie, a dark patch across the middle."],
  cushion: ["Cushion", "A square or rectangle with soft corners and curved sides, descended from the old mine cut.", "1.00 to 1.20", "Brilliant", "Hides inclusions well; holds colour", "Facet patterns vary a lot, so compare videos and not only certificates."],
  princess: ["Princess", "A square brilliant with sharp corners. It keeps more of the rough crystal than a round does.", "1.00 to 1.05", "Brilliant", "Hides inclusions well; colour can show in corners", "Corners can chip. Choose a setting with prongs that cover them."],
  emerald: ["Emerald", "Long parallel steps give broad flashes, like a hall of mirrors, instead of fine sparkle.", "1.30 to 1.50", "Step", "Shows inclusions and colour easily", "Prioritise clarity. VS1 or better is a sensible starting point."],
  asscher: ["Asscher", "A square step cut with deep, cropped corners and a windmill pattern in the centre.", "1.00 to 1.05", "Step", "Shows inclusions and colour easily", "Look for a centred, symmetrical windmill."],
  radiant: ["Radiant", "The cropped-corner outline of an emerald cut with the lively facets of a brilliant.", "1.00 to 1.35", "Brilliant", "Hides inclusions well; holds colour", "A favourite for fancy colours because it deepens them."],
  pear: ["Pear", "Rounded at one end and pointed at the other. Usually worn with the point towards the fingertip.", "1.45 to 1.65", "Brilliant", "Hides inclusions well; colour can gather at the point", "Protect the point with a V-prong and check for a bow-tie."],
  marquise: ["Marquise", "The largest-looking shape for its weight, with two points and a slim body.", "1.85 to 2.10", "Brilliant", "Hides inclusions well; colour can gather at the points", "Both points need protection. Symmetry matters more than in other shapes."],
  heart: ["Heart", "A pear with a cleft. It needs size and skilled cutting for the outline to read.", "0.90 to 1.10", "Brilliant", "Hides inclusions well", "Best at about 1 ct and above, where the cleft stays visible."]
};
$("picker").innerHTML = Object.entries(SHAPES).map(([k, s]) => `<button type="button" id="shape-${k}" data-shape="${k}">${gemSVG(k, .035)}<span>${s[0].split(" ")[0]}</span></button>`).join("");
function pick(k) {
  const [name, text, ratio, family, tolerance, tip] = SHAPES[k];
  $("stage").innerHTML = gemSVG(k);
  $("shape-info").innerHTML = `<h3>${name}</h3><p>${text}</p><dl class="facts"><dt>Facet style</dt><dd>${family} cut</dd><dt>Length to width</dt><dd>${ratio}</dd><dt>Clarity and colour</dt><dd>${tolerance}</dd><dt>When buying</dt><dd>${tip}</dd></dl>`;
  document.querySelectorAll("#picker button").forEach(b => b.setAttribute("aria-pressed", b.dataset.shape === k));
}
$("picker").addEventListener("click", e => { const b = e.target.closest("button"); if (b) pick(b.dataset.shape); });
pick("round");

/* ---------- Carat size: a well-cut 1 ct round is about 6.5 mm across; diameter grows with the cube root of weight ---------- */
function size() {
  const ct = +$("carat").value, mm = 6.5 * Math.cbrt(ct), r = mm / 2;
  $("carat-out").textContent = `${ct.toFixed(2)} ct`;
  $("mm-out").textContent = `About ${mm.toFixed(1)} mm across. The Hong Kong $1 coin beside it is 25.5 mm.`;
  $("size-art").innerHTML = `<svg viewBox="0 0 48 27" role="img" aria-label="Diamond of ${mm.toFixed(1)} millimetres beside a 25.5 millimetre coin"><circle cx="13.5" cy="13.5" r="12.75" fill="var(--facet)" stroke="var(--ink)" stroke-width=".25"/><text x="13.5" y="15" text-anchor="middle" font-size="4" font-weight="700" fill="var(--ink)">HK$1</text><svg x="${37 - r * 1.08}" y="${13.5 - r * 1.08}" width="${mm * 1.08}" height="${mm * 1.08}" viewBox="-1.08 -1.08 2.16 2.16">${gemSVG("round", .02).replace(/^<svg[^>]*>|<\/svg>$/g, "")}</svg></svg>`;
}
$("carat").addEventListener("input", size); size();

/* ---------- Timeline ---------- */
const S = {
  gia04: "https://www.gia.edu/dam/migrated-assets/docs/doc1/Spring-2004-Gems-Gemology-Identification-Synthetic-Diamond-CVD.pdf",
  igs: "https://www.gemsociety.org/article/brief-history-of-lab-grown-diamonds/",
  ftc: "https://www.federalregister.gov/documents/2018/08/16/2018-17454/guides-for-the-jewelry-precious-metals-and-pewter-industries",
  box: "https://rapaport.com/news/de-beers-to-close-lightbox-lab-grown-diamond-brand/",
  pan: "https://www.pandoragroup.com/media/press-releases/pandora-launches-lab-created-diamond-collection",
  idex: "https://www.idexonline.com/FullArticle?Id=51079",
  knot: "https://www.theknotww.com/press-releases/the-knot-worldwide-unveils-2026-real-weddings-study",
  gia25: "https://www.diamondworld.net/news/gia-to-replace-4cs-with-two-tier-grading-system-for-lab-grown-diamonds-from-october"
};
const TIME = [
  ["Laboratory years"],
  ["1952", "First diamond from gas", "William Eversole at Union Carbide deposits new diamond onto existing diamond using carbon-bearing gas at low pressure. This is the ancestor of today's CVD process.", S.gia04, "GIA"],
  ["1953", "Sweden succeeds in secret", "ASEA in Stockholm makes diamond under high pressure in February but does not announce it at the time.", S.gia04, "GIA"],
  ["1954", "General Electric's breakthrough", "Tracy Hall's press produces diamond on 16 December. GE goes public in 1955 and industrial diamond becomes a business.", S.igs, "International Gem Society", 1],
  ["1970", "Gem quality is possible", "GE grows crystals good enough to cut as gems and shows them the following year. They cost far too much to sell as jewellery.", "https://www.gia.edu/doc/Identifying-Gem-Quality-Synthetic-Diamonds-An-Update.pdf", "GIA"],
  ["Into jewellery"],
  ["1996", "Gemesis is founded", "The US company commercialises HPHT growth, starting with yellow stones.", S.igs, "International Gem Society"],
  ["2003", "Colourless CVD gems", "Apollo Diamond brings gem-quality CVD stones towards the jewellery market. GIA publishes a detailed study of them in 2004.", S.gia04, "GIA"],
  ["2007", "Certificates arrive", "GIA begins issuing reports for lab-grown stones, which gives buyers independent paperwork.", "https://gemfindbeta.com/bopies/when-did-lab-grown-diamonds-start-2/", "GemFind"],
  ["Into the mainstream"],
  ["Jul 2018", "A diamond is a diamond in US guidance", "The US Federal Trade Commission drops the word \"natural\" from its definition of diamond. Sellers must still state a lab-grown stone's origin.", S.ftc, "Federal Register", 1],
  ["Sep 2018", "De Beers joins in", "The largest name in mined diamonds launches Lightbox, with lab-grown stones at a flat US$800 a carat.", S.box, "Rapaport"],
  ["2019-20", "Hong Kong specialists open", "The Future Rocks starts its marketplace in 2019. Diabond, a lab-grown jewellery retailer, is founded in 2020.", "https://en.wikipedia.org/wiki/The_Future_Rocks", "Wikipedia"],
  ["May 2021", "Pandora stops using mined diamonds", "The world's largest jewellery brand launches a lab-created collection and says it will no longer use mined stones.", S.pan, "Pandora", 1],
  ["2024", "Past the halfway mark", "52% of US couples in The Knot's survey have a lab-grown centre stone, up from 12% in 2019.", S.idex, "IDEX", 1],
  ["May 2025", "De Beers walks away", "De Beers announces it will close Lightbox. It says wholesale prices for lab-grown jewellery stones have fallen 90% since launch.", S.box, "Rapaport"],
  ["Oct 2025", "GIA changes its reports", "GIA replaces full colour and clarity grades for colourless lab-grown stones with two classes, Premium and Standard. IGI keeps full grading.", S.gia25, "Diamond World"],
  ["Feb 2026", "Six in ten US rings", "The Knot reports that 61% of engagement rings from 2025 weddings have a lab-grown centre stone.", S.knot, "The Knot Worldwide", 1]
];
let html = "", open = false;
for (const t of TIME) {
  if (t.length === 1) { html += `${open ? "</ol>" : ""}<h3 class="era">${t[0]}</h3><ol class="time">`; open = true; continue; }
  html += `<li${t[5] ? ' class="key"' : ""}><span class="yr">${t[0]}</span><div class="stack"><h3>${t[1]}</h3><p>${t[2]}</p><a class="small" href="${t[3]}" target="_blank" rel="noopener">Source: ${t[4]}</a></div></li>`;
}
$("timeline").innerHTML = html + "</ol>";

/* ---------- Adoption chart: years are placed to scale; only reported years get a point ---------- */
const DATA = [[2019, 12], [2023, 46], [2024, 52], [2025, 61]];
const X = y => 46 + (y - 2019) / 6 * 470, Y = v => 250 - v / 70 * 215;
$("chart").innerHTML =
  [0, 20, 40, 60].map(v => `<line class="grid" x1="46" x2="530" y1="${Y(v)}" y2="${Y(v)}"/><text class="axis" x="38" y="${Y(v) + 4}" text-anchor="end">${v}%</text>`).join("") +
  [2019, 2020, 2021, 2022, 2023, 2024, 2025].map(y => `<text class="axis" x="${X(y)}" y="274" text-anchor="middle">${y}</text>`).join("") +
  `<path class="ln" stroke-dasharray="5 5" d="M${X(2019)} ${Y(12)}L${X(2023)} ${Y(46)}"/><path class="ln" d="M${DATA.slice(1).map(([y, v]) => `${X(y)} ${Y(v)}`).join("L")}"/>` +
  DATA.map(([y, v]) => `<circle class="pt" cx="${X(y)}" cy="${Y(v)}" r="5.5"/>`).join("") +
  [DATA[0], DATA[3]].map(([y, v]) => `<text x="${X(y) + (y === 2019 ? 14 : 0)}" y="${Y(v) + (y === 2019 ? 16 : -14)}" text-anchor="${y === 2019 ? "start" : "middle"}" style="font-weight:700">${v}%</text>`).join("") +
  DATA.map(([y, v]) => `<circle class="hit" cx="${X(y)}" cy="${Y(v)}" r="24" tabindex="0" role="img" aria-label="${y}: ${v}%" data-y="${y}" data-v="${v}"/>`).join("");
const tip = $("tip"), show = e => {
  const h = e.target.closest(".hit"); if (!h) return;
  const b = h.getBoundingClientRect(), p = $("chart-box").getBoundingClientRect();
  tip.textContent = `${h.dataset.y}: ${h.dataset.v}% lab-grown`; tip.hidden = false;
  const half = tip.offsetWidth / 2 + 4;
  tip.style.left = Math.min(p.width - half, Math.max(half, b.left + b.width / 2 - p.left)) + "px";
  tip.style.top = b.top + b.height / 2 - p.top + "px";
}, hide = () => { tip.hidden = true; };
$("chart").addEventListener("pointerover", show); $("chart").addEventListener("focusin", show);
$("chart").addEventListener("pointerout", hide); $("chart").addEventListener("focusout", hide);

/* ---------- Knowledge base search ---------- */
$("kb-q").addEventListener("input", () => {
  const q = $("kb-q").value.trim().toLowerCase(); let n = 0;
  document.querySelectorAll("#kb details").forEach(d => { const hit = d.textContent.toLowerCase().includes(q); d.hidden = !hit; if (hit) n++; });
  $("kb-none").hidden = n > 0;
});
