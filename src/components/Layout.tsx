import { Outlet } from 'react-router-dom';
import Header from './Header';

const Layout = () => {
	return (
		<div className="min-h-screen bg-slate-50 text-slate-900">
			<Header />
			<main className="container mx-auto p-4">
				<Outlet />
			</main>
		</div>
	);
};

export default Layout;
