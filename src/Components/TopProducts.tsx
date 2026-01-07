const products = [
  {
    id: "01",
    name: "Home Decor Range",
    value: 45,
    color: "blue",
  },
  {
    id: "02",
    name: "Disney Princess Pink Bag 18'",
    value: 29,
    color: "green",
  },
  {
    id: "03",
    name: "Bathroom Essentials",
    value: 18,
    color: "purple",
  },
  {
    id: "04",
    name: "Apple Smartwatches",
    value: 25,
    color: "orange",
  },
];

const colorMap = {
  blue: "bg-[#F0F9FF] text-[#0095FF] border-[#0095FF]",
  green: "bg-[#F0FDF4] text-emerald-500 border-emerald-500",
  purple: "bg-[#FBF1FF] text-violet-500 border-violet-500",
  orange: "bg-[#FEF6E6] text-orange-500 border-orange-500",
};
const colorMap_2 = {
  blue: "bg-[#0095FF] ",
  green: "bg-[#00E096] ",
  purple: "bg-[#884DFF] ",
  orange: "bg-[#FF8F0D] ",
};
const colorMap_3 = {
  blue: "bg-[#F0F9FF] ",
  green: "bg-[#F0FDF4] ",
  purple: "bg-[#FBF1FF] ",
  orange: "bg-[#FEF6E6] ",
};

export default function TopProducts() {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-slate-900 mb-6">
        Top Products
      </h2>

      {/* Header */}
      <div className="grid grid-cols-[40px_2fr_2fr_80px] text-sm text-slate-400 mb-3">
        <span>#</span>
        <span>Name</span>
        <span>Popularity</span>
        <span className="text-right">Sales</span>
      </div>

      {/* Rows */}
      <div className="space-y-5">
        {products.map((item) => (
          <div
            key={item.id}
            className="grid grid-cols-[40px_2fr_2fr_80px] items-center"
          >
            <span className="text-slate-500">{item.id}</span>

            <span className="text-slate-700 font-medium">{item.name}</span>

            {/* Progress Bar */}
            <div className={`w-[full] h-2 ${colorMap_3[item.color]} rounded-full overflow-hidden`}>
              <div
                className={`h-full rounded-full ${colorMap_2[item.color]}`}
                style={{ width: `${item.value}%`, }}
              />
            </div>

            {/* Percentage */}
            <span
              className={`ml-auto text-sm px-3 py-1 rounded-full border 
              ${colorMap[item.color]}`}
            >
              {item.value}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
