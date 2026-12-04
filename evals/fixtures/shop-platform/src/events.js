// In-process event bus. In production these are forwarded to Kafka topic "orders".
const published = [];

function publish(type, payload) {
  const event = { type, payload, publishedAt: new Date().toISOString() };
  published.push(event);
  return event;
}

module.exports = { publish, published };
