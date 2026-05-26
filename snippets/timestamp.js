// Templater user script — `<% tp.user.timestamp() %>`
function timestamp() {
  const d = new Date();
  return d.toISOString().replace(/T/, " ").slice(0, 16);
}
module.exports = timestamp;
