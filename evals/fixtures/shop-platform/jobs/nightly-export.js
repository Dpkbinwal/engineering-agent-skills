// Cron: 02:00 UTC. Uploads all orders from the previous day as CSV.
// Destination bucket is read by the finance team's warehouse loader; the
// loader maps CSV columns by header name.
const { toCsv } = require('../src/exportCsv');

const DESTINATION = 's3://finance-landing/orders/daily/';

async function run(listOrdersForDay, upload, day) {
  const csv = toCsv(await listOrdersForDay(day));
  await upload(`${DESTINATION}${day}.csv`, csv);
}

module.exports = { run, DESTINATION };
