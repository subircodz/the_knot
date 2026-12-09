const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    }
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();


// Hide the floating WhatsApp shortcut while the footer is on screen.
// This prevents it from covering the copyright and ownership details on phones.
const floatingWhatsApp = document.querySelector(".whatsapp-float");
const siteFooter = document.querySelector(".site-footer");

if (floatingWhatsApp && siteFooter && "IntersectionObserver" in window) {
  const footerObserver = new IntersectionObserver(
    ([entry]) => {
      floatingWhatsApp.classList.toggle("is-footer-visible", entry.isIntersecting);
    },
    { threshold: 0.08 }
  );
  footerObserver.observe(siteFooter);
}


// WhatsApp order-request checkout. Prices and payment are confirmed by the shop.
const orderForm = document.querySelector("#online-order-form");
if (orderForm) {
  orderForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!orderForm.reportValidity()) return;
    const data = new FormData(orderForm);
    const value = (key) => String(data.get(key) || "").trim();
    const lines = [
      "Hi The Cozy Knot & Co.! I'd like to place an order request.",
      "",
      "PRODUCT DETAILS",
      "Category: " + value("category"),
      "Product / design: " + value("item"),
      "Quantity: " + value("quantity"),
      "Needed by: " + (value("neededBy") || "Flexible"),
      "Personalisation: " + (value("custom") || "Not specified"),
      "",
      "CUSTOMER DETAILS",
      "Name: " + value("customer"),
      "WhatsApp: " + value("phone"),
      "Delivery address: " + value("address"),
      "PIN code: " + value("pincode"),
      "",
      "Please confirm availability, final price, delivery charges and payment options. Thank you!"
    ];
    const url = "https://wa.me/916001995451?text=" + encodeURIComponent(lines.join("\n"));
    const opened = window.open(url, "_blank");
    if (opened) opened.opener = null;
    const feedback = document.querySelector("#order-feedback");
    if (feedback) feedback.textContent = opened ? "Your order request is ready in WhatsApp. Review it and tap Send." : "WhatsApp could not open automatically. Please allow pop-ups or use the WhatsApp button to contact us.";
  });
}


// Contact enquiry: send the customer's details to the business WhatsApp.
// The visitor reviews and sends the pre-filled message in WhatsApp.
const contactQueryForm = document.querySelector("#contact-query-form");
if (contactQueryForm) {
  contactQueryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactQueryForm.reportValidity()) return;
    const data = new FormData(contactQueryForm);
    const value = (key) => String(data.get(key) || "").trim();
    const message = [
      "Hi The Cozy Knot & Co.! I have an enquiry.",
      "",
      "CUSTOMER ENQUIRY",
      "Name: " + value("name"),
      "Customer WhatsApp: " + value("phone"),
      "Interested in: " + value("topic"),
      "Message: " + (value("message") || "No extra details"),
      "",
      "Please contact me when convenient. Thank you!"
    ].join("\n");
    window.location.href = "https://wa.me/916001995451?text=" + encodeURIComponent(message);
  });
}
