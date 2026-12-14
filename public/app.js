const CONTACT_PHONE = ""; // Add the agency phone number in international format, e.g. +923001234567.
const $ = (selector) => document.querySelector(selector);
const menu = $("#main-nav");
const menuToggle = $("#menu-toggle");
menuToggle.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.textContent = open ? "×" : "☰";
});
menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  menu.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}));
$("#year").textContent = new Date().getFullYear();

function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
  const area = document.createElement("textarea");
  area.value = text;
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();
  const copied = document.execCommand("copy");
  area.remove();
  return copied ? Promise.resolve() : Promise.reject(new Error("Copy unavailable"));
}
$("#project-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const brief = [
    "SALESKIT STUDIO — PROJECT ENQUIRY",
    "Business: " + data.get("business"),
    "Business type: " + data.get("businessType"),
    "Required material: " + data.get("deliverable"),
    "Products: " + data.get("products"),
    "Additional details: " + (data.get("details") || "Not provided")
  ].join("\n");
  const status = $("#form-status");
  try {
    await copyText(brief);
    status.textContent = CONTACT_PHONE
      ? "Your project brief is copied. You can now call us to discuss it."
      : "Your project brief is copied. This demo form does not send submissions yet; add the agency phone number to enable a call button.";
    if (CONTACT_PHONE) {
      const call = document.createElement("a");
      call.className = "call-inline";
      call.href = "tel:" + CONTACT_PHONE;
      call.textContent = "Call SalesKit Studio";
      call.style.cssText = "display:inline-flex;margin-top:10px;color:#385d27;font-size:11px;font-weight:800";
      status.appendChild(document.createElement("br"));
      status.appendChild(call);
    }
  } catch {
    status.textContent = "Copy was unavailable in this browser. Please try again or contact us by phone.";
  }
});