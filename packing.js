const KEY = "adventure-packing";
let saved = {};
try {
  saved = JSON.parse(localStorage.getItem(KEY)) ?? {};
} catch {
  // the lists start empty when the saved data cannot be read
}

const save = () => localStorage.setItem(KEY, JSON.stringify(saved));

for (const list of document.querySelectorAll(".packing")) {
  const { trip } = list.dataset;
  const state = readList(saved[trip]);
  saved[trip] = state;
  const nameOf = (box) => box.parentElement.textContent.trim();
  const boxes = () => [...list.querySelectorAll("input[type=checkbox]")];

  const show = () => {
    list.nextElementSibling.textContent = progress(boxes().map(nameOf), state.packed);
  };

  const addRow = (name) => {
    const row = document.createElement("li");
    const label = document.createElement("label");
    const box = document.createElement("input");
    box.type = "checkbox";
    label.append(box, ` ${name}`);
    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "Remove";
    remove.setAttribute("aria-label", `Remove ${name}`);
    remove.addEventListener("click", () => {
      state.own = state.own.filter((other) => other !== name);
      state.packed = state.packed.filter((other) => other !== name);
      row.remove();
      save();
      show();
    });
    row.append(label, remove);
    list.append(row);
  };
  state.own.forEach(addRow);

  const form = document.createElement("form");
  form.className = "own";
  const field = document.createElement("input");
  field.maxLength = MAX_LENGTH;
  field.placeholder = "Add something else";
  field.setAttribute("aria-label", `Add something for ${trip}`);
  const add = document.createElement("button");
  add.textContent = "Add";
  const again = document.createElement("button");
  again.type = "button";
  again.textContent = "Start again";
  again.addEventListener("click", () => {
    state.packed = [];
    boxes().forEach((box) => (box.checked = false));
    save();
    show();
  });
  form.append(field, add, again);

  const when = document.createElement("label");
  when.className = "when";
  const date = document.createElement("input");
  date.type = "date";
  date.value = state.date;
  const left = document.createElement("span");
  left.textContent = countdown(state.date);
  date.addEventListener("change", () => {
    state.date = date.value;
    left.textContent = countdown(state.date);
    save();
  });
  when.append("Date of the trip ", date, " ", left);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = field.value.replace(/\s+/g, " ").trim();
    const problem = addOwn(state, name, boxes().map(nameOf));
    if (problem) {
      list.nextElementSibling.textContent = problem;
      return;
    }
    addRow(name);
    field.value = "";
    save();
    show();
  });
  list.nextElementSibling.after(form, when);

  boxes().forEach((box) => (box.checked = state.packed.includes(nameOf(box))));
  list.addEventListener("change", () => {
    state.packed = boxes().filter((box) => box.checked).map(nameOf);
    save();
    show();
  });
  show();
}
