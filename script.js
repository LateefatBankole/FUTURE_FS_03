// Phoenix Couture: WhatsApp number in international format, without + or spaces
const WHATSAPP_NUMBER = "2349056563947";

// Mobile menu
const menu = document.getElementById("menu");
const menuBtn = document.getElementById("menuBtn");
menuBtn.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});
menu.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    menu.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  })
);

// Build the style dropdown from the price list, so prices are only written once in the HTML
const styles = { Adult: [], Child: [] };
document.querySelectorAll(".ledger ul").forEach((list) => {
  const group = list.dataset.group;
  list.querySelectorAll("li").forEach((li) => {
    styles[group].push({
      name: li.querySelector("span").textContent.trim(),
      price: li.querySelector("b").textContent.trim(),
    });
  });
});

const groupSelect = document.getElementById("group");
const styleSelect = document.getElementById("style");

function fillStyles() {
  styleSelect.innerHTML = "";
  styles[groupSelect.value].forEach((item) => {
    const option = document.createElement("option");
    option.value = item.name;
    option.textContent = `${item.name} (${item.price})`;
    styleSelect.appendChild(option);
  });
  const other = document.createElement("option");
  other.value = "Other style (I will explain below)";
  other.textContent = "Other style (explain below)";
  styleSelect.appendChild(other);
}
groupSelect.addEventListener("change", fillStyles);
fillStyles();

// Order form: open WhatsApp with the message already written
document.getElementById("orderForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.target);
  const who = data.get("group") === "Child" ? "a child" : "an adult";
  const lines = [
    "Hello Phoenix Couture,",
    `My name is ${data.get("name")}. I would like to order: ${data.get("style")}, for ${who}.`,
  ];
  if (data.get("date")) lines.push(`I need it by ${data.get("date")}.`);
  if (String(data.get("notes")).trim()) lines.push(`Details: ${String(data.get("notes")).trim()}`);
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
});

document.getElementById("year").textContent = new Date().getFullYear();
