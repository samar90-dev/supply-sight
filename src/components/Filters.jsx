const Filters = ({ search, setSearch, warehouse, setWarehouse, status, setStatus, warehouses }) => {
  return (
    <div className="flex flex-wrap gap-4 p-4 bg-gray-50">
      <input
        type="text"
        placeholder="Search by name, SKU, ID"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="px-3 py-2 border rounded"
      />
      <select
        value={warehouse}
        onChange={(e) => setWarehouse(e.target.value)}
        className="px-3 py-2 border rounded"
      >
        <option value="">All Warehouses</option>
        {warehouses.map(w => (
          <option key={w.code} value={w.code}>{w.name}</option>
        ))}
      </select>
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="px-3 py-2 border rounded"
      >
        <option value="All">All Status</option>
        <option value="Healthy">Healthy</option>
        <option value="Low">Low</option>
        <option value="Critical">Critical</option>
      </select>
    </div>
  );
};

export default Filters;
