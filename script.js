document.getElementById("year")?.replaceChildren(String(new Date().getFullYear()));
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
toggle?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
  toggle.textContent = open ? "✕" : "☰";
});
document.getElementById("contactForm")?.addEventListener("submit", (event) => {
  event.preventDefault();
  // IMPORTANT: Replace with Wafflzor's real public contact email before launch.
  const recipient = "hello@wafflzor.com";
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent("Wafflzor website enquiry — " + data.get("topic"));
  const body = encodeURIComponent(
    "Name: " + data.get("name") + "\nEmail: " + data.get("email") +
    "\nTopic: " + data.get("topic") + "\n\n" + data.get("message")
  );
  window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
});