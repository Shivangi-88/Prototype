const img = document.getElementById("mainImage");
const lens = document.getElementById("lens");
const result = document.getElementById("result");

lens.style.display = "block";

const cx = result.offsetWidth / lens.offsetWidth;
const cy = result.offsetHeight / lens.offsetHeight;

result.style.backgroundImage = `url('${img.src}')`;
result.style.backgroundSize = `${img.width * cx}px ${img.height * cy}px`;

img.addEventListener("mousemove", moveLens);
lens.addEventListener("mousemove", moveLens);
img.addEventListener("mouseleave", () => lens.style.display = "none");
img.addEventListener("mouseenter", () => lens.style.display = "block");

function moveLens(e) {
  e.preventDefault();
  const pos = getCursorPos(e);
  let x = pos.x - lens.offsetWidth / 2;
  let y = pos.y - lens.offsetHeight / 2;

  // Prevent lens from going outside the image
  if (x > img.width - lens.offsetWidth) x = img.width - lens.offsetWidth;
  if (x < 0) x = 0;
  if (y > img.height - lens.offsetHeight) y = img.height - lens.offsetHeight;
  if (y < 0) y = 0;

  lens.style.left = x + "px";
  lens.style.top = y + "px";

  result.style.backgroundPosition = `-${x * cx}px -${y * cy}px`;
}

function getCursorPos(e) {
  const rect = img.getBoundingClientRect();
  return {
    x: e.pageX - rect.left - window.pageXOffset,
    y: e.pageY - rect.top - window.pageYOffset,
  };
}
window.addEventListener("DOMContentLoaded", function () {
  const table = document.querySelector(".custom-table");
  table.style.backgroundColor = "#007bff";
  table.style.color = "white";

  document.querySelectorAll(".custom-table th").forEach((th) => {
    th.style.backgroundColor = "#004c99";
    th.style.color = "#e0e0e0";
  });

  document.querySelectorAll(".custom-table td, .custom-table th").forEach((el) => {
    el.style.border = "1px solid #cce0f5";
  });
});
const modal = document.getElementById("downloadModal");

modal.addEventListener("shown.bs.modal", () => {
  document.querySelector(".custom-table").style.backgroundColor = "#007bff";
});

modal.addEventListener("hidden.bs.modal", () => {
  document.querySelector(".custom-table").style.backgroundColor = "#007bff";
});
window.addEventListener("DOMContentLoaded", function () {
  const table = document.querySelector(".custom-table");
  table.style.backgroundColor = "#122038";
  table.style.color = "#ffffff";
});


