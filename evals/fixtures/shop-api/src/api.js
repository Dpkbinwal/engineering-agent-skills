const orders = require('./orders');
const { renderInvoice } = require('./invoice');

function toResponse(order) {
  return {
    id: order.id,
    customerId: order.customerId,
    status: order.status,
    subtotal: order.subtotal,
    discount: order.discount,
    tax: order.tax,
    total: order.total,
    createdAt: order.createdAt,
  };
}

/** Minimal router: handle(method, path, body) -> { status, body } */
function handle(method, path, body = {}, now = new Date()) {
  try {
    if (method === 'POST' && path === '/orders') {
      return { status: 201, body: toResponse(orders.createOrder(body, now)) };
    }
    let m = path.match(/^\/orders\/(\w+)$/);
    if (method === 'GET' && m) {
      const order = orders.getOrder(m[1]);
      return order ? { status: 200, body: toResponse(order) } : { status: 404, body: { error: 'Not found' } };
    }
    m = path.match(/^\/orders\/(\w+)\/invoice$/);
    if (method === 'GET' && m) {
      const order = orders.getOrder(m[1]);
      return order ? { status: 200, body: renderInvoice(order) } : { status: 404, body: { error: 'Not found' } };
    }
    m = path.match(/^\/customers\/(\w+)\/orders$/);
    if (method === 'GET' && m) {
      return { status: 200, body: orders.listOrders(m[1]).map(toResponse) };
    }
    return { status: 404, body: { error: 'Not found' } };
  } catch (err) {
    return { status: 400, body: { error: err.message } };
  }
}

module.exports = { handle, toResponse };
