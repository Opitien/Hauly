export type Place = { id: string; name: string; area: string; x: number; y: number };
export type VehicleId = 'bike' | 'van' | 'pickup' | 'truck';
export type Vehicle = { id: VehicleId; name: string; capacity: string; base: number; perKm: number; maxSize: number };
export type Driver = { id: string; name: string; rating: number; trips: number; vehicle: VehicleId; plate: string };
export type Size = 'Small' | 'Medium' | 'Large';
export type PastDelivery = { id: string; date: string; from: string; to: string; vehicle: VehicleId; price: number; driver: string };

// x and y are rough positions in km, used only to work out a sample distance.
export const places: Place[] = [
  { id: 'ikeja', name: 'Computer Village', area: 'Ikeja', x: 4, y: 22 },
  { id: 'yaba', name: 'Tejuosho Market', area: 'Yaba', x: 8, y: 12 },
  { id: 'lekki', name: 'Admiralty Way', area: 'Lekki Phase 1', x: 20, y: 4 },
  { id: 'surulere', name: 'Adeniran Ogunsanya', area: 'Surulere', x: 5, y: 10 },
  { id: 'apapa', name: 'Wharf Road', area: 'Apapa', x: 2, y: 3 },
  { id: 'vi', name: 'Adeola Odeku', area: 'Victoria Island', x: 14, y: 3 },
];

export const vehicles: Vehicle[] = [
  { id: 'bike', name: 'Bike', capacity: 'Up to 20 kg', base: 1500, perKm: 150, maxSize: 0 },
  { id: 'van', name: 'Van', capacity: 'Up to 800 kg', base: 6000, perKm: 450, maxSize: 1 },
  { id: 'pickup', name: 'Pickup', capacity: 'Up to 1.5 tonnes', base: 9000, perKm: 600, maxSize: 2 },
  { id: 'truck', name: 'Truck', capacity: 'Up to 10 tonnes', base: 25000, perKm: 1200, maxSize: 2 },
];

export const sizes: Size[] = ['Small', 'Medium', 'Large'];
export const categories = ['Furniture', 'Appliances', 'Boxes', 'Building materials', 'Documents', 'Other'];

export const drivers: Driver[] = [
  { id: 'd1', name: 'Tunde Bakare', rating: 4.9, trips: 1240, vehicle: 'van', plate: 'LSD 482 KJ' },
  { id: 'd2', name: 'Chinedu Okeke', rating: 4.8, trips: 860, vehicle: 'pickup', plate: 'KTU 219 AA' },
  { id: 'd3', name: 'Musa Ibrahim', rating: 4.7, trips: 2105, vehicle: 'truck', plate: 'APP 730 XB' },
  { id: 'd4', name: 'Seyi Adebayo', rating: 4.9, trips: 512, vehicle: 'bike', plate: 'EPE 064 QM' },
  { id: 'd5', name: 'Emeka Nwosu', rating: 4.6, trips: 377, vehicle: 'van', plate: 'IKD 905 FG' },
  { id: 'd6', name: 'Kola Fashola', rating: 4.8, trips: 1483, vehicle: 'pickup', plate: 'AGL 151 RT' },
];

export const past: PastDelivery[] = [
  { id: 'p1', date: '9 Dec', from: 'Yaba', to: 'Lekki Phase 1', vehicle: 'van', price: 14500, driver: 'Tunde Bakare' },
  { id: 'p2', date: '2 Dec', from: 'Ikeja', to: 'Surulere', vehicle: 'pickup', price: 17000, driver: 'Kola Fashola' },
  { id: 'p3', date: '24 Nov', from: 'Apapa', to: 'Ikeja', vehicle: 'truck', price: 52000, driver: 'Musa Ibrahim' },
  { id: 'p4', date: '15 Nov', from: 'Victoria Island', to: 'Yaba', vehicle: 'bike', price: 3200, driver: 'Seyi Adebayo' },
  { id: 'p5', date: '3 Nov', from: 'Surulere', to: 'Victoria Island', vehicle: 'van', price: 11500, driver: 'Emeka Nwosu' },
];

export const profile = { name: 'Ada Okafor', phone: '+234 801 555 0142' };
