import { Link } from 'react-router-dom';
import { useCartStore } from '../stores/useCartStore';

const Header = () => {
  const totalItems = useCartStore((state) => state.totalItems());

  return (
    <header className="bg-primary text-white p-4 shadow-md">
      <nav className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold hover:text-gray-200 transition-colors">
          E-Commerce App
        </Link>

        <div className="flex gap-6">
          <Link 
            to="/products" 
            className="hover:text-gray-200 transition-colors"
          >
            Products
          </Link>
          
          <Link 
            to="/cart" 
            className="relative hover:text-gray-200 transition-colors"
          >
            Cart {totalItems > 0 && `(${totalItems})`}
          </Link>
          <Link to="/orders" className="hover:text-gray-200 transition-colors">
            My Orders
          </Link>
          <Link to="/profile" className="hover:text-gray-200 transition-colors">
            Profile
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;