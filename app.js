const arr = [
  { id: 1, name: "Вася" },
  { id: 2, name: "Петя" },
  { id: 1, name: "Вася" },
];

const set = new Set();
const ids = arr.map((obj) => obj.id);
const uniqueIds = new Set(ids);
for (const id of uniqueIds) {
  set.add(arr.find((obj) => obj.id === id));
}

console.log(set);
