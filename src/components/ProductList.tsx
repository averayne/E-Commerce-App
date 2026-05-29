import { useQuery } from '@tanstack/react-query';
import { fetchProducts } from '../api/products';
import { useCartStore } from '../stores/useCartStore';
import ProductCard from './ProductCard';

const ProductList = () => {
	const addItem = useCartStore((state) => state.addItem);
	const { data: products = [], isLoading, isError } = useQuery({
		queryKey: ['products'],
		queryFn: fetchProducts,
	});

	if (isLoading) {
		return <p>Loading producs</p>;
	}

	if (isError) {
		return <p>Failed to load products.</p>;
	}

	return (
		<section>
			<h2 className="mb-4 text-2xl font-semibold">Products</h2>
			<div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
				{products.map((product) => (
					<ProductCard key={product.id} product={product} onAddToCart={addItem} />
				))}
			</div>
		</section>
	);
};

export default ProductList;
