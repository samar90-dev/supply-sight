import { useState } from 'react';
import { useMutation } from '@apollo/client';
import { UPDATE_DEMAND, TRANSFER_STOCK } from '../graphql/mutations';

const ProductDrawer = ({ product, isOpen, onClose, refetch }) => {
  const [demand, setDemand] = useState(product?.demand || 0);
  const [transferQty, setTransferQty] = useState(0);
  const [toWarehouse, setToWarehouse] = useState('');

  const [updateDemand] = useMutation(UPDATE_DEMAND);
  const [transferStock] = useMutation(TRANSFER_STOCK);

  const handleUpdateDemand = async () => {
    try {
      await updateDemand({ variables: { id: product.id, demand: parseInt(demand) } });
      refetch();
      onClose();
    } catch (error) {
      console.error(error);
    }
  };

  const handleTransferStock = async () => {
    try {
      await transferStock({
        variables: {
          id: product.id,
          from: product.warehouse,
          to: toWarehouse,
          qty: parseInt(transferQty)
        }
      });
      refetch();
      onClose();
    } catch (error) {
      console.error(error);
    }
  };

  if (!isOpen || !product) return null;

  return (
    <div className="fixed inset-y-0 right-0 w-96 bg-white shadow-lg transform transition-transform z-50">
      <div className="p-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Product Details</h2>
          <button onClick={onClose} className="text-gray-500">×</button>
        </div>
        <div className="mb-4">
          <p><strong>Name:</strong> {product.name}</p>
          <p><strong>SKU:</strong> {product.sku}</p>
          <p><strong>Warehouse:</strong> {product.warehouse}</p>
          <p><strong>Stock:</strong> {product.stock}</p>
          <p><strong>Demand:</strong> {product.demand}</p>
          <p><strong>Status:</strong> {product.status}</p>
        </div>
        <div className="mb-4">
          <h3 className="font-semibold mb-2">Update Demand</h3>
          <input
            type="number"
            value={demand}
            onChange={(e) => setDemand(e.target.value)}
            className="w-full px-3 py-2 border rounded mb-2"
          />
          <button onClick={handleUpdateDemand} className="w-full bg-blue-500 text-white py-2 rounded">
            Update Demand
          </button>
        </div>
        <div>
          <h3 className="font-semibold mb-2">Transfer Stock</h3>
          <input
            type="text"
            placeholder="To Warehouse"
            value={toWarehouse}
            onChange={(e) => setToWarehouse(e.target.value)}
            className="w-full px-3 py-2 border rounded mb-2"
          />
          <input
            type="number"
            placeholder="Quantity"
            value={transferQty}
            onChange={(e) => setTransferQty(e.target.value)}
            className="w-full px-3 py-2 border rounded mb-2"
          />
          <button onClick={handleTransferStock} className="w-full bg-green-500 text-white py-2 rounded">
            Transfer Stock
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDrawer;
