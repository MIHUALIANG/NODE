function generateId() {
  const now = new Date();
  const dateStr = now.toISOString().slice(0, 10).replace(/-/g, '');
  const timeStr = now.toTimeString().slice(0, 8).replace(/:/g, '');
  const randomStr = Math.random().toString(36).substring(2, 5);
  return `${dateStr}-${timeStr}-${randomStr}`;
}

function generateSimpleId(date) {
  const dateStr = date.replace(/-/g, '');
  const counter = Math.floor(Math.random() * 999).toString().padStart(3, '0');
  return `${dateStr}-${counter}`;
}

module.exports = {
  generateId,
  generateSimpleId
};
