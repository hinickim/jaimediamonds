const title = i => i.ring ? ringById(i.ring).name : "Loose stone";
const lines = i => [i.depth ? stoneName(i.shape, i.depth, i.carat) : null, i.metal ? `Metal: ${i.metal}` : null, i.size ? `Size: ${i.size}${i.size2 && i.size2 !== i.size ? `, second band ${i.size2.toLowerCase().replace("us", "US")}` : ""}` : null].filter(Boolean).map(s => s[0].toUpperCase() + s.slice(1));
const valid = i => i && (!i.ring || ringById(i.ring)) && (!i.depth || DEPTHS[i.depth]) && (!i.shape || i.shape === "heart" || SHAPES[i.shape]);
const letter = items => `Hello J’Aime Diamonds,\n\nI would like a quote for:\n\n${items.map((i, n) => `${n + 1}. ${title(i)}\n${lines(i).map(l => `   ${l}`).join("\n")}`).join("\n\n")}${$("note")?.value.trim() ? `\n\n${$("note").value.trim()}` : ""}\n`;

function render() {
  const items = Bag.get().filter(valid);
  if (!items.length) {
    $("bag").innerHTML = `<div class="empty"><p class="lede">Your bag is empty. Choose a ring, or start with the stone.</p><div class="btns"><a class="btn" href="rings.html">See the rings</a><a class="btn line" href="design.html">Design your ring</a></div></div>`; return;
  }
  const priced = items.every(i => ringById(i.ring)?.price), total = items.reduce((s, i) => s + (ringById(i.ring)?.price || 0), 0);
  const reach = CONTACT.whatsapp || CONTACT.email;
  $("bag").innerHTML = `<div class="bag"><div>${items.map((i, n) => `<article class="item">
      <div class="pic"><img src="${i.ring ? `img/rings/${i.ring}.jpg` : stoneImg(i.shape, i.depth, 1)}" alt=""></div>
      <div class="stack" style="gap:.25rem;align-content:start"><h3>${title(i)}</h3>${lines(i).map(l => `<span class="muted">${esc(l)}</span>`).join("")}<button type="button" class="link" data-remove="${n}" aria-label="Remove ${title(i)}">Remove</button></div>
      <span>${priceText(ringById(i.ring))}</span></article>`).join("")}</div>
    <aside class="summary"><h2>Your enquiry</h2>
      <div class="line-item"><span>Pieces</span><span>${items.length}</span></div>
      <div class="line-item"><span>Total</span><span>${priced ? "HK$ " + total.toLocaleString("en-HK") : "On request"}</span></div>
      <div class="field"><label for="note">Anything we should know? (optional)</label><textarea id="note" placeholder="A date, a budget, an engraving"></textarea></div>
      ${CONTACT.whatsapp ? `<button type="button" class="btn wide" id="wa">Ask on WhatsApp</button>` : ""}
      ${CONTACT.email ? `<button type="button" class="btn ${CONTACT.whatsapp ? "line " : ""}wide" id="mail">Ask by email</button>` : ""}
      <button type="button" class="btn ${reach ? "line " : ""}wide" id="copy">Copy enquiry</button>
      <p class="small muted" id="said" role="status">${reach ? "Nothing is charged here. We reply with a quote first." : "Online enquiries open soon. Your bag stays saved in this browser."}</p></aside></div>`;
  $("wa")?.addEventListener("click", () => window.open(`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(letter(items))}`, "_blank", "noopener"));
  $("mail")?.addEventListener("click", () => { location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent("Ring enquiry")}&body=${encodeURIComponent(letter(items))}`; });
  $("copy").addEventListener("click", async () => { try { await navigator.clipboard.writeText(letter(items)); $("said").textContent = "Enquiry copied."; } catch { $("said").textContent = "Your browser blocked copying. Please select the text by hand."; } });
}
$("bag").addEventListener("click", e => { const b = e.target.closest("[data-remove]"); if (b) { Bag.set(Bag.get().filter(valid).filter((_, n) => n !== +b.dataset.remove)); render(); } });
render();
