// Rules for one packing list, with no DOM code: { packed: [names], own: [names], date: "" }
const MAX_OWN = 20;
const MAX_LENGTH = 40;

/** Reads a saved list. The first version of the page only saved the packed names. */
function readList(saved) {
  const texts = (value) => (Array.isArray(value) ? [...new Set(value.filter((item) => typeof item === "string"))] : []);
  if (Array.isArray(saved)) return { packed: texts(saved), own: [], date: "" };
  return {
    packed: texts(saved?.packed),
    own: texts(saved?.own).slice(0, MAX_OWN),
    date: /^\d{4}-\d{2}-\d{2}$/.test(saved?.date) ? saved.date : "",
  };
}

/** Returns an error text, or an empty text when the item was added. */
function addOwn(state, text, names) {
  const name = text.replace(/\s+/g, " ").trim().slice(0, MAX_LENGTH);
  if (!name) return "Type a name first.";
  if (names.some((other) => other.toLowerCase() === name.toLowerCase())) return `${name} is already on the list.`;
  if (state.own.length >= MAX_OWN) return `You can add up to ${MAX_OWN} things.`;
  state.own.push(name);
  return "";
}

function progress(names, packed) {
  const done = names.filter((name) => packed.includes(name)).length;
  return done === names.length ? "All packed. Have a good trip!" : `${done} of ${names.length} packed`;
}

if (typeof module !== "undefined") module.exports = { MAX_OWN, MAX_LENGTH, readList, addOwn, progress };
