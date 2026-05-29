import { FormEvent, ChangeEvent, useState } from 'react';
import { useUserStore } from '../stores/useUserStore';
import type { Address } from '../types';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Badge } from '../components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';

const statusVariant: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
	pending: 'outline',
	shipped: 'secondary',
	delivered: 'default',
};

const Profile = () => {
	const user = useUserStore((state) => state.user);
	const login = useUserStore((state) => state.login);
	const logout = useUserStore((state) => state.logout);
	const updateProfile = useUserStore((state) => state.updateProfile);
	const addresses = useUserStore((state) => state.addresses);
	const addAddress = useUserStore((state) => state.addAddress);
	const orders = useUserStore((state) => state.orders);

	const [name, setName] = useState(user?.name ?? '');
	const [email, setEmail] = useState(user?.email ?? '');

	const [street, setStreet] = useState('');
	const [city, setCity] = useState('');
	const [addrState, setAddrState] = useState('');
	const [zip, setZip] = useState('');
	const [showAddressForm, setShowAddressForm] = useState(false);

	const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		if (!name.trim() || !email.trim()) return;
		if (user) {
			updateProfile({ name: name.trim(), email: email.trim() });
		} else {
			login({ name: name.trim(), email: email.trim() });
		}
	};

	const handleAddAddress = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		if (!street.trim() || !city.trim() || !addrState.trim() || !zip.trim()) return;
		const newAddress: Address = {
			id: crypto.randomUUID(),
			street: street.trim(),
			city: city.trim(),
			state: addrState.trim(),
			zip: zip.trim(),
		};
		addAddress(newAddress);
		setStreet('');
		setCity('');
		setAddrState('');
		setZip('');
		setShowAddressForm(false);
	};

	return (
		<section className="max-w-2xl space-y-6">
			<h2 className="text-2xl font-semibold">Profile</h2>

			<Card>
				<CardHeader>
					<CardTitle className="text-base">Account Details</CardTitle>
				</CardHeader>
				<CardContent>
					<form onSubmit={handleSubmit} className="space-y-3">
						<div className="space-y-1">
							<Label htmlFor="name">Name</Label>
							<Input id="name" type="text" placeholder="Name" value={name} onChange={(e: ChangeEvent<HTMLInputElement>) => setName(e.target.value)} />
						</div>
						<div className="space-y-1">
							<Label htmlFor="email">Email</Label>
							<Input id="email" type="email" placeholder="Email" value={email} onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)} />
						</div>
						<div className="flex gap-2">
							<Button type="submit">{user ? 'Update Profile' : 'Save Profile'}</Button>
							{user && (
								<Button type="button" variant="outline" onClick={logout}>
									Log out
								</Button>
							)}
						</div>
					</form>
				</CardContent>
			</Card>

			<Card>
				<CardHeader className="flex flex-row items-center justify-between">
					<CardTitle className="text-base">Addresses</CardTitle>
					<Button size="sm" variant="outline" onClick={() => setShowAddressForm((v) => !v)}>
						{showAddressForm ? 'Cancel' : 'Add Address'}
					</Button>
				</CardHeader>
				<CardContent className="space-y-3">
					{showAddressForm && (
						<form onSubmit={handleAddAddress} className="space-y-2 rounded border p-3">
							<Input placeholder="Street" value={street} onChange={(e: ChangeEvent<HTMLInputElement>) => setStreet(e.target.value)} />
							<div className="grid grid-cols-3 gap-2">
							<Input placeholder="City" value={city} onChange={(e: ChangeEvent<HTMLInputElement>) => setCity(e.target.value)} />
							<Input placeholder="State" value={addrState} onChange={(e: ChangeEvent<HTMLInputElement>) => setAddrState(e.target.value)} />
							<Input placeholder="ZIP" value={zip} onChange={(e: ChangeEvent<HTMLInputElement>) => setZip(e.target.value)} />
							</div>
							<Button type="submit" size="sm">Save Address</Button>
						</form>
					)}

					{addresses.length === 0 ? (
						<p className="text-sm text-gray-500">No addresses saved.</p>
					) : (
						<ul className="space-y-2">
							{addresses.map((addr) => (
								<li key={addr.id} className="rounded border px-3 py-2 text-sm">
									{addr.street}, {addr.city}, {addr.state} {addr.zip}
								</li>
							))}
						</ul>
					)}
				</CardContent>
			</Card>

			<Card>
				<CardHeader>
					<CardTitle className="text-base">Order History</CardTitle>
				</CardHeader>
				<CardContent className="space-y-3">
					{orders.length === 0 ? (
						<p className="text-sm text-gray-500">No orders yet.</p>
					) : (
						<ul className="space-y-3">
							{orders.map((order) => (
								<li key={order.id} className="rounded border p-3 text-sm space-y-1">
									<div className="flex justify-between">
										<span className="font-medium">Order #{order.id}</span>
										<Badge variant={statusVariant[order.status]}>{order.status}</Badge>
									</div>
									<p className="text-gray-500">{order.date}</p>
									<p className="font-semibold">Total: ${order.total.toFixed(2)}</p>
								</li>
							))}
						</ul>
					)}
				</CardContent>
			</Card>
		</section>
	);
};

export default Profile;
