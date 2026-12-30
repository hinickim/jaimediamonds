/*
  The J'Aime collection. Edit this file to change names, words or prices.

  price  the price a customer pays, in HK$, for the ring as shown. null shows "Price on request".
         Final prices only: this file is public.
  shape  the stone the ring is pictured with
  kind   "engagement" | "wedding"
  tinted true when the centre stone in the photograph has been coloured blue to show the idea
*/
const RINGS = [
  { id: "promesse", name: "Promesse", kind: "engagement", shape: "round", price: null, tinted: true, line: "Two small blue stones beside the centre",
    text: "A small blue stone sits on either side of the centre, and a row of fine white stones runs along each shoulder. In profile the band opens into a pair of slender arches.",
    details: ["Six-prong setting", "Two blue side stones", "Stone-set shoulders"], scene: true },
  { id: "dentelle", name: "Dentelle", kind: "engagement", shape: "round", price: null, tinted: true, line: "Scalloped inside, like the edge of lace",
    text: "Quiet from above. Turn it to the side and the inner band is cut in scallops, like the hem of a veil, with small stones tucked into the curves.",
    details: ["Six-prong setting", "Blue side stones", "Scalloped inner band"], scene: true },
  { id: "minuit", name: "Minuit", kind: "engagement", shape: "cushion", price: null, tinted: true, line: "A cushion cut on a slim, plain band",
    text: "One generous cushion-cut stone, four round prongs and a polished band that tapers towards it. Nothing competes with the blue.",
    details: ["Four-prong setting", "Plain polished band"] },
  { id: "reflet", name: "Reflet", kind: "engagement", shape: "radiant", price: null, tinted: true, line: "A long radiant cut over a bright band",
    text: "A tall radiant-cut stone, held at its four corners above a band of round stones. The long outline follows the line of the finger.",
    details: ["Four-prong setting", "Stone-set band"] },
  { id: "coeur", name: "Cœur", kind: "engagement", shape: "heart", price: null, tinted: true, line: "A heart, held at three points",
    text: "A heart-shaped stone needs very little help. Three prongs hold it at the lobes and the point, and a line of fine stones follows each shoulder.",
    details: ["Three-prong setting", "Stone-set shoulders"] },
  { id: "aurore", name: "Aurore", kind: "engagement", shape: "round", price: null, tinted: true, line: "Shoulders that narrow to the stone",
    text: "The band draws in to a fine point on each side, so the eye goes straight to the centre. Small stones light the way there.",
    details: ["Four-prong setting", "Tapered, stone-set shoulders"] },
  { id: "ruban", name: "Ruban", kind: "engagement", shape: "round", price: null, tinted: true, line: "A plain ribbon crossing a bright one",
    text: "Two ribbons cross beneath the stone. One is polished smooth, the other is set from end to end.",
    details: ["Six-prong setting", "Crossover band, half stone-set"] },
  { id: "valse", name: "Valse", kind: "engagement", shape: "round", price: null, tinted: true, line: "A band that turns around the stone",
    text: "Fine ridges sweep past the stone from opposite sides, like two people turning on a dance floor.",
    details: ["Six-prong setting", "Swept, ridged band"] },
  { id: "duo", name: "Duo", kind: "engagement", shape: "round", price: null, tinted: true, line: "Half rose, half white",
    text: "One shoulder is polished rose-coloured metal. The other is white and channel-set with small stones. They meet under the blue.",
    details: ["Four-prong setting", "Two-tone band"] },
  { id: "murmure", name: "Murmure", kind: "engagement", shape: "round", price: null, tinted: true, line: "Six prongs, one stone",
    text: "The classic solitaire, kept light. A plain band rises gently to six small prongs and stops there.",
    details: ["Six-prong setting", "Plain polished band"] },
  { id: "vague", name: "Vague", kind: "wedding", shape: null, price: null, line: "A pair with one rising curve",
    text: "Two bands shaped by the same wave. One is left plain, and the other carries a crest of small stones.",
    details: ["Pictured as a pair", "One plain, one stone-set"] },
  { id: "maree", name: "Marée", kind: "wedding", shape: null, price: null, line: "Diagonal folds, worn as a pair",
    text: "Soft diagonal folds run across both bands, like sand after the tide. The slimmer one is set with small stones.",
    details: ["Pictured as a pair", "One plain, one stone-set"] }
];

const SHAPES = { round: "Round", oval: "Oval", cushion: "Cushion", emerald: "Emerald", radiant: "Radiant", pear: "Pear", marquise: "Marquise", asscher: "Asscher" };
const DEPTHS = {
  light: ["Light", "A cool tint, clearest at the edges. Easily mistaken for a white diamond until the two sit side by side."],
  intense: ["Intense", "Clear, bright blue, like sky after rain. Every facet still reads."],
  vivid: ["Vivid", "Saturated and lively. The shade most people picture when they hear blue diamond."],
  deep: ["Deep", "Darker and more formal. It reads as sapphire in the evening and flashes blue in the sun."]
};
const METALS = ["Platinum", "18K white gold", "18K rose gold", "18K yellow gold", "Not sure yet"];
const SIZES = ["Not sure yet", ...Array.from({ length: 15 }, (_, i) => "US " + (3 + i / 2))];
const ringById = id => RINGS.find(r => r.id === id);
const priceText = r => r && r.price ? "HK$ " + r.price.toLocaleString("en-HK") : "Price on request";
const stoneImg = (shape, depth, small) => `img/diamonds/${small ? "sm/" : ""}${shape}-${depth}.jpg`;
const stoneName = (shape, depth, carat) => `${carat ? Number(carat).toFixed(2) + " ct " : ""}${DEPTHS[depth][0].toLowerCase()} blue ${shape === "heart" ? "heart" : SHAPES[shape].toLowerCase()} lab-grown diamond`;
const ringCard = (r, tag = "a") => `<${tag} class="card" ${tag === "a" ? `href="ring.html?id=${r.id}"` : `type="button" data-ring="${r.id}"`}>
  <span class="pic"><img src="img/rings/${r.id}.jpg" alt="${r.name} ${r.kind === "wedding" ? "wedding bands" : "ring with a blue " + r.shape + " stone"}" loading="lazy"></span>
  <h3>${r.name}</h3><span class="muted">${r.line}</span><span>${priceText(r)}</span></${tag}>`;
