// CSV format for the nightly export job (jobs/nightly-export.js).
const COLUMNS = ['id', 'customerId', 'subtotal', 'discount', 'tax', 'total', 'status', 'createdAt'];

function toCsv(orders) {
  const rows = orders.map((o) => COLUMNS.map((c) => String(o[c] ?? '')).join(','));
  return [COLUMNS.join(','), ...rows].join('\n');
}

module.exports = { toCsv, COLUMNS };
