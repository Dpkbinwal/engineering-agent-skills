// Outbound webhooks to partner integrations (marketplaces, ERP connectors).
// Partners register a URL; we POST the order on every status change.
const { toResponse } = require('./serialize');

const subscriptions = [
  { partner: 'marketplace-eu', url: 'https://hooks.marketplace-eu.example/orders' },
  { partner: 'acme-erp', url: 'https://erp.acme.example/inbound/shop' },
];
const outbox = [];

function notifyPartners(eventType, order) {
  for (const s of subscriptions) {
    outbox.push({ partner: s.partner, url: s.url, body: { event: eventType, order: toResponse(order) } });
  }
}

module.exports = { notifyPartners, outbox, subscriptions };
