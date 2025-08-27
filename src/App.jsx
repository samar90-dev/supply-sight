import { useState } from 'react';
import { useQuery } from '@apollo/client';
import TopBar from './components/TopBar';
import KPICards from './components/KPICards';
import StockDemandChart from './components/StockDemandChart';
import Filters from './components/Filters';
import ProductsTable from './components/ProductsTable';
import ProductDrawer from './components/ProductDrawer';
import { GET_PRODUCTS, GET_WAREHOUSES, GET_KPIS } from './graphql/queries';

function App() {
  const [selectedRange, setSelectedRange] = useState('7d');
  const [search, setSearch] = useState('');
  const [warehouse, setWarehouse] = useState('');
  const [status, setStatus] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const { data: productsData, loading: productsLoading, error: productsError, refetch } = useQuery(GET_PRODUCTS, {
    variables: { search, warehouse, status }
  });
  const { data: warehousesData } = useQuery(GET_WAREHOUSES);
  const { data: kpisData, loading: kpisLoading, error: kpisError } = useQuery(GET_KPIS, {
    variables: { range: selectedRange }
  });

  const products = productsData?.products || [];
  const warehouses = warehousesData?.warehouses || [];
  const kpis = kpisData?.kpis || [];

  const handleRowClick = (product) => {
    setSelectedProduct(product);
    setDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setDrawerOpen(false);
    setSelectedProduct(null);
  };

  if (productsError || kpisError) {
    return <div className="p-4 text-red-500">Error loading data</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100" style={{ backgroundColor: '#f3f4f6', color: '#111827', minHeight: '100vh' }}>
      <TopBar selectedRange={selectedRange} onRangeChange={setSelectedRange} />
      {kpisLoading ? (
        <div className="p-4" style={{ padding: '1rem', color: '#111827' }}>Loading KPIs...</div>
      ) : (
        <KPICards kpis={kpis} />
      )}
      <div className="p-4" style={{ padding: '1rem' }}>
        {kpisLoading ? (
          <div style={{ color: '#111827' }}>Loading chart...</div>
        ) : (
          <StockDemandChart data={kpis} />
        )}
      </div>
      <Filters
        search={search}
        setSearch={setSearch}
        warehouse={warehouse}
        setWarehouse={setWarehouse}
        status={status}
        setStatus={setStatus}
        warehouses={warehouses}
      />
      {productsLoading ? (
        <div className="p-4" style={{ padding: '1rem', color: '#111827' }}>Loading products...</div>
      ) : (
        <ProductsTable products={products} onRowClick={handleRowClick} />
      )}
      <ProductDrawer
        product={selectedProduct}
        isOpen={drawerOpen}
        onClose={handleCloseDrawer}
        refetch={refetch}
      />
    </div>
  );
}

export default App;
