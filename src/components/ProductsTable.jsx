import { useState } from 'react';

const ProductsTable = ({ products, onRowClick }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const totalPages = Math.ceil(products.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = products.slice(startIndex, startIndex + itemsPerPage);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Healthy': return 'bg-green-100 text-green-800';
      case 'Low': return 'bg-yellow-100 text-yellow-800';
      case 'Critical': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getRowClass = (status) => {
    return status === 'Critical' ? 'bg-red-50' : '';
  };

  return (
    <div className="p-4">
      <table className="w-full bg-white shadow rounded">
        <thead>
          <tr className="bg-gray-50">
            <th className="p-2 text-left">Product</th>
            <th className="p-2 text-left">SKU</th>
            <th className="p-2 text-left">Warehouse</th>
            <th className="p-2 text-left">Stock</th>
            <th className="p-2 text-left">Demand</th>
            <th className="p-2 text-left">Status</th>
          </tr>
        </thead>
        <tbody>
          {paginatedProducts.map(product => (
            <tr
              key={product.id}
              className={`cursor-pointer hover:bg-gray-100 ${getRowClass(product.status)}`}
              onClick={() => onRowClick(product)}
            >
              <td className="p-2">{product.name}</td>
              <td className="p-2">{product.sku}</td>
              <td className="p-2">{product.warehouse}</td>
              <td className="p-2">{product.stock}</td>
              <td className="p-2">{product.demand}</td>
              <td className="p-2">
                <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(product.status)}`}>
                  {product.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex justify-between items-center mt-4">
        <button
          onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
        >
          Previous
        </button>
        <span>Page {currentPage} of {totalPages}</span>
        <button
          onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage === totalPages}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default ProductsTable;
