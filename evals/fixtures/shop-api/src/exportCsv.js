// Nightly export consumed by the finance data warehouse (see docs/EVENTS.md).
const COLUMNS = ['id', 'customerId', 'subtotal', 'discount', 'tax', 'total', 'status', 'createdAt'];

function toCsv(orders) {
  const rows = orders.map((o) => COLUMNS.map((c) => String(o[c] ?? '')).join(','));
  return [COLUMNS.join(','), ...rows].join('\n');
}

module.exports = { toCsv, COLUMNS };
