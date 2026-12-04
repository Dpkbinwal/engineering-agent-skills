// AUTO-GENERATED from openapi.json by openapi-typescript-codegen. DO NOT EDIT.
// Shipped inside the iOS/Android apps (React Native). Published as @shop/mobile-sdk.

export interface Order {
  id: string;
  customerId: string;
  status: 'pending' | 'paid' | 'shipped';
  subtotal: number;
  /** Discount applied by coupon, in cents. Shown on the order summary screen. */
  discount: number;
  tax: number;
  total: number;
  createdAt: string;
}

export async function getOrder(baseUrl: string, id: string): Promise<Order> {
  const res = await fetch(`${baseUrl}/orders/${id}`);
  return (await res.json()) as Order;
}

export async function listCustomerOrders(baseUrl: string, customerId: string): Promise<Order[]> {
  const res = await fetch(`${baseUrl}/customers/${customerId}/orders`);
  return (await res.json()) as Order[];
}
