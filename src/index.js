function parseJsonl(text) {
  return String(text || "")
    .split(/\r?\n/)
    .filter(Boolean)
    .map((line) => JSON.parse(line));
}

function countBy(items, key) {
  return items.reduce((acc, item) => {
    const k = item && item[key] != null ? String(item[key]) : "undefined";
    acc[k] = (acc[k] || 0) + 1;
    return acc;
  }, {});
}

module.exports = { parseJsonl, countBy };
