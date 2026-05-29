import { useNavigate } from 'react-router-dom';
import { useCartStore } from '../stores/useCartStore';
import { useUserStore } from '../stores/useUserStore';
import type { Order } from '../types';

const Cart = () => {
	const items = useCartStore((state) => state.items);
	const removeItem = useCartStore((state) => state.removeItem);
	const clearCart = useCartStore((state) => state.clearCart);
	const totalPrice = useCartStore((state) => state.totalPrice());
	const placeOrder = useUserStore((state) => state.placeOrder);
	const navigate = useNavigate();

	const handlePlaceOrder = () => {
		const order: Order = {
			id: crypto.randomUUID(),
			date: new Date().toLocaleDateString(),
			total: totalPrice,
			status: 'pending',
			items: items.map((item) => ({
				id: item.id,
				name: item.name,
				quantity: item.quantity,
				price: item.price,
			})),
		};
		placeOrder(order);
		clearCart();
		navigate('/orders');
	};

	return (
		<section>
			<h2 className="mb-4 text-2xl font-semibold">Your Cart</h2>
			{items.length === 0 ? (
				<p>Your cart is empty.</p>
			) : (
				<>
					<ul className="space-y-3">
						{items.map((item) => (
							<li key={item.id} className="flex items-center justify-between rounded border border-slate-200 bg-white p-3">
								<div>
									<p className="font-medium">{item.name}</p>
									<p className="text-sm text-slate-600">
										Qty: {item.quantity} · ${item.price.toFixed(2)}
									</p>
								</div>
								<button
									type="button"
									onClick={() => removeItem(item.id)}
									className="rounded bg-slate-100 px-3 py-1 hover:bg-slate-200"
								>
									Remove
								</button>
							</li>
						))}
					</ul>
					<p className="mt-4 text-lg font-semibold">Total: ${totalPrice.toFixed(2)}</p>
					<div className="mt-3 flex gap-3">
						<button
							type="button"
							onClick={handlePlaceOrder}
							className="rounded bg-primary px-4 py-2 text-white hover:bg-secondary"
						>
							Place Order
						</button>
						<button type="button" onClick={clearCart} className="rounded bg-slate-100 px-4 py-2 hover:bg-slate-200">
							Clear Cart
						</button>
					</div>
				</>
			)}
		</section>
	);
};

export default Cart;
