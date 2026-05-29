import { useUserStore } from '../stores/useUserStore';
import { Badge } from '../components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';

const statusVariant: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  pending: 'outline',
  shipped: 'secondary',
  delivered: 'default',
};

const Orders = () => {
  const orders = useUserStore((state) => state.orders);
  const removeOrder = useUserStore((state) => state.removeOrder);

  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-semibold">My Orders</h2>

      {orders.length === 0 ? (
        <p className="text-gray-500">You have no orders yet.</p>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <Card key={order.id}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-base font-medium">Order #{order.id}</CardTitle>
                <div className="flex items-center gap-2">
                  <Badge variant={statusVariant[order.status]}>{order.status}</Badge>
                  <button
                    type="button"
                    onClick={() => removeOrder(order.id)}
                    className="rounded bg-slate-100 px-2 py-1 text-xs hover:bg-red-100 hover:text-red-600"
                  >
                    Remove
                  </button>
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="text-sm text-gray-500">Date: {order.date}</p>
                <ul className="space-y-1">
                  {order.items.map((item) => (
                    <li key={item.id} className="flex justify-between text-sm">
                      <span>
                        {item.name} x {item.quantity}
                      </span>
                      <span>${(item.price * item.quantity).toFixed(2)}</span>
                    </li>
                  ))}
                </ul>
                <div className="border-t pt-2 text-sm font-semibold">
                  Total: ${order.total.toFixed(2)}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
};

export default Orders;
