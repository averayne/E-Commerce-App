import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { fetchProducts } from '../api/products';
import ProductCard from '../components/ProductCard';
import { useCartStore } from '../stores/useCartStore';

const Home = () => {
	const { data: products } = useQuery({ queryKey: ['products'], queryFn: fetchProducts });
	const featured = products?.slice(0, 3) ?? [];
	const addItem = useCartStore((state) => state.addItem);

	return (
		<section className="space-y-8">
			<div className="space-y-4">
				<h1 className="text-3xl font-bold">Welcome to the E-Commerce App</h1>
				<p className="text-slate-500">Discover featured products and add them to your cart.</p>
				<Link to="/products" className="inline-block rounded bg-primary px-4 py-2 text-white hover:bg-secondary">
					Browse Products
				</Link>
			</div>

			{featured.length > 0 && (
				<div className="space-y-4">
					<h2 className="text-xl font-semibold">Featured Products</h2>
					<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
						{featured.map((product) => (
							<ProductCard key={product.id} product={product} onAddToCart={addItem} />
						))}
					</div>
				</div>
			)}
		</section>
	);
};

export default Home;
