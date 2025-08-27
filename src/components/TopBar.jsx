const TopBar = ({ selectedRange, onRangeChange }) => {
  const ranges = ['7d', '14d', '30d'];

  return (
    <div className="flex items-center justify-between p-4 bg-white shadow">
      <h1 className="text-2xl font-bold">SupplySight</h1>
      <div className="flex space-x-2">
        {ranges.map(range => (
          <button
            key={range}
            onClick={() => onRangeChange(range)}
            className={`px-3 py-1 rounded ${selectedRange === range ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
          >
            {range}
          </button>
        ))}
      </div>
    </div>
  );
};

export default TopBar;
