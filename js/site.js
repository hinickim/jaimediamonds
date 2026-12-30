/*
  Where customer enquiries go. Fill in at least one before you launch.
  whatsapp  country code and number, digits only, e.g. "85291234567"
  email     e.g. "hello@jaimediamonds.com"
*/
const CONTACT = { whatsapp: "", email: "" };

const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* The bag lives in this browser only */
const Bag = {
  key: "jaime-bag",
  get() { try { const b = JSON.parse(localStorage.getItem(this.key)); return Array.isArray(b) ? b : []; } catch { return []; } },
  set(items) { try { localStorage.setItem(this.key, JSON.stringify(items)); } catch { /* private window */ } this.count(); },
  add(item) { this.set([...this.get(), item]); },
  remove(i) { this.set(this.get().filter((_, n) => n !== i)); },
  count() { const n = this.get().length, el = $("bag-count"); if (el) el.textContent = n ? `Bag (${n})` : "Bag"; }
};
Bag.count();

const contactLinks = $("contact-links");
if (contactLinks) {
  const l = [];
  if (CONTACT.whatsapp) l.push(`<li><a href="https://wa.me/${CONTACT.whatsapp}" rel="noopener">WhatsApp</a></li>`);
  if (CONTACT.email) l.push(`<li><a href="mailto:${esc(CONTACT.email)}">${esc(CONTACT.email)}</a></li>`);
  contactLinks.insertAdjacentHTML("beforeend", l.join(""));
}
