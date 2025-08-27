// Sample data
let products = [
  { id: "P-1001", name: "12mm Hex Bolt", sku: "HEX-12-100", warehouse: "BLR-A", stock: 180, demand: 120 },
  { id: "P-1002", name: "Steel Washer", sku: "WSR-08-500", warehouse: "BLR-A", stock: 50, demand: 80 },
  { id: "P-1003", name: "M8 Nut", sku: "NUT-08-200", warehouse: "PNQ-C", stock: 80, demand: 80 },
  { id: "P-1004", name: "Bearing 608ZZ", sku: "BRG-608-50", warehouse: "DEL-B", stock: 24, demand: 120 }
];

const warehouses = [
  { code: "BLR-A", name: "Bangalore Warehouse A", city: "Bangalore", country: "India" },
  { code: "PNQ-C", name: "Pune Warehouse C", city: "Pune", country: "India" },
  { code: "DEL-B", name: "Delhi Warehouse B", city: "Delhi", country: "India" }
];

// Helper to compute status
const getStatus = (stock, demand) => {
  if (stock > demand) return 'Healthy';
  if (stock === demand) return 'Low';
  return 'Critical';
};

// Generate mock KPI data
const generateKPIs = (range) => {
  const days = range === '7d' ? 7 : range === '14d' ? 14 : 30;
  const kpis = [];
  const today = new Date();
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    kpis.push({
      date: date.toISOString().split('T')[0],
      stock: Math.floor(Math.random() * 500) + 100,
      demand: Math.floor(Math.random() * 400) + 50
    });
  }
  return kpis;
};

const resolvers = {
  Query: {
    products: (_, { search, status, warehouse }) => {
      let filtered = products.map(p => ({ ...p, status: getStatus(p.stock, p.demand) }));
      if (search) {
        const lowerSearch = search.toLowerCase();
        filtered = filtered.filter(p =>
          p.name.toLowerCase().includes(lowerSearch) ||
          p.sku.toLowerCase().includes(lowerSearch) ||
          p.id.toLowerCase().includes(lowerSearch)
        );
      }
      if (status && status !== 'All') {
        filtered = filtered.filter(p => p.status === status);
      }
      if (warehouse) {
        filtered = filtered.filter(p => p.warehouse === warehouse);
      }
      return filtered;
    },
    warehouses: () => warehouses,
    kpis: (_, { range }) => generateKPIs(range)
  },
  Mutation: {
    updateDemand: (_, { id, demand }) => {
      const product = products.find(p => p.id === id);
      if (!product) throw new Error('Product not found');
      product.demand = demand;
      return { ...product, status: getStatus(product.stock, product.demand) };
    },
    transferStock: (_, { id, from, to, qty }) => {
      const product = products.find(p => p.id === id && p.warehouse === from);
      if (!product) throw new Error('Product not found in source warehouse');
      if (product.stock < qty) throw new Error('Insufficient stock');
      product.stock -= qty;
      // Find or create product in destination
      let destProduct = products.find(p => p.id === id && p.warehouse === to);
      if (destProduct) {
        destProduct.stock += qty;
      } else {
        products.push({ ...product, warehouse: to, stock: qty });
      }
      return { ...product, status: getStatus(product.stock, product.demand) };
    }
  }
};

export default resolvers;
