const KPICards = ({ kpis }) => {
  const totalStock = kpis.reduce((sum, kpi) => sum + kpi.stock, 0);
  const totalDemand = kpis.reduce((sum, kpi) => sum + kpi.demand, 0);
  const fillRate = totalDemand > 0 ? ((kpis.reduce((sum, kpi) => sum + Math.min(kpi.stock, kpi.demand), 0) / totalDemand) * 100).toFixed(2) : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
      <div className="bg-white p-4 rounded shadow">
        <h3 className="text-lg font-semibold">Total Stock</h3>
        <p className="text-2xl">{totalStock}</p>
      </div>
      <div className="bg-white p-4 rounded shadow">
        <h3 className="text-lg font-semibold">Total Demand</h3>
        <p className="text-2xl">{totalDemand}</p>
      </div>
      <div className="bg-white p-4 rounded shadow">
        <h3 className="text-lg font-semibold">Fill Rate</h3>
        <p className="text-2xl">{fillRate}%</p>
      </div>
    </div>
  );
};

export default KPICards;
