import type { Product } from '../types';

interface ProductCardProps {
	product: Product;
	onAddToCart: (product: Product) => void;
}

const ProductCard = ({ product, onAddToCart }: ProductCardProps) => {
	return (
		<article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
			<img src={product.image} alt={product.name} className="h-40 w-full rounded object-cover" />
			<h3 className="mt-3 text-lg font-semibold">{product.name}</h3>
			<p className="text-sm text-slate-600">{product.description ?? 'No description available.'}</p>
			<p className="mt-2 font-bold">${product.price.toFixed(2)}</p>
			<button
				type="button"
				className="mt-3 w-full rounded bg-primary px-3 py-2 text-white hover:bg-secondary"
				onClick={() => onAddToCart(product)}
			>
				Add to Cart
			</button>
		</article>
	);
};

export default ProductCard;
