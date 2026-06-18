const KEY = "adventure-packing";
let packed = {};
try {
  packed = JSON.parse(localStorage.getItem(KEY)) ?? {};
} catch {
  // the lists start empty when the saved data cannot be read
}

for (const list of document.querySelectorAll(".packing")) {
  const { trip } = list.dataset;
  const boxes = [...list.querySelectorAll("input")];
  const names = boxes.map((box) => box.parentElement.textContent.trim());
  const saved = Array.isArray(packed[trip]) ? packed[trip] : [];
  boxes.forEach((box, i) => (box.checked = saved.includes(names[i])));

  const show = () => {
    const done = boxes.filter((box) => box.checked).length;
    list.nextElementSibling.textContent = done === boxes.length ? "All packed. Have a good trip!" : `${done} of ${boxes.length} packed`;
  };
  list.addEventListener("change", () => {
    packed[trip] = names.filter((_, i) => boxes[i].checked);
    localStorage.setItem(KEY, JSON.stringify(packed));
    show();
  });
  show();
}
