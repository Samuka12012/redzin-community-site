import "./styles.css";

const preview = document.querySelector(".preview");
const shell = document.querySelector(".shell");

preview?.addEventListener("pointermove", (event) => {
  const rect = preview.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width - 0.5) * 8;
  const y = ((event.clientY - rect.top) / rect.height - 0.5) * 8;
  preview.style.transform = `translateY(-4px) rotateX(${-y}deg) rotateY(${x}deg)`;
});

preview?.addEventListener("pointerleave", () => {
  preview.style.transform = "";
});

const link = document.querySelector('a[href="#members"]');
link?.addEventListener("click", (event) => {
  event.preventDefault();
  document.querySelector("#members")?.scrollIntoView({ behavior: "smooth" });
});
