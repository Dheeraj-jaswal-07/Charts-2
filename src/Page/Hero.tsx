import { useOutletContext } from "react-router-dom";
import Chart from "../Components/Chart";
import Chart_Stacked from "../Components/Chart_Stacked";
import Navbar from "../Components/Navbar";
import TopProducts from "../Components/TopProducts";
import WorldMap from "../Components/WorldMap";
import { Export, Sale_1, Sale_2, Sale_3, Sale_4 } from "../assets/Icons/Icons";

const Hero = () => {
  const salesData:any = [
    {
      icon: Sale_1,
      amount: "$1k",
      title: "Total Sales",
      change: "+8% from yesterday",
      bg: "#FFE2E5",
      changeColor: "#4079ED",
    },
    {
      icon: Sale_2,
      amount: "300",
      title: "Total Order",
      change: "+5% from yesterday",
      bg: "#FFF4DE",
      changeColor: "#4079ED",
    },
    {
      icon: Sale_3,
      amount: "5",
      title: "Product Sold",
      change: "+1,2% from yesterday",
      bg: "#DCFCE7",
      changeColor: "#4079ED",
    },
    {
      icon: Sale_4,
      amount: "8",
      title: "New Customers",
      change: "0,5% from yesterday",
      bg: "#F3E8FF",
      changeColor: "#4079ED",
    },
  ];

  const categories:any = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const series:any = [
    {
      name: "Loyal Customers",

      color: "#7C3AED",
      data: [320, 280, 230, 200, 240, 290, 320, 300, 260, 210, 160, 140],
    },
    {
      name: "New Customers",
      color: "#EF4444",
      data: [260, 210, 160, 140, 220, 310, 360, 340, 290, 230, 180, 150],
    },
    {
      name: "Unique Customers",
      color: "#22C55E",
      data: [300, 340, 360, 320, 260, 240, 280, 320, 300, 260, 220, 200],
    },
  ];

  const categories_Revenue:any = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  const onlineSales:any = [14000, 17000, 6000, 16000, 12000, 17000, 21000];

  const offlineSales:any = [13000, 12000, 23000, 6000, 11000, 13500, 11000];

  const series_Revenue:any = [
    {
      name: "Online Sales",
      color: "#2563EB",
      data: onlineSales,
    },
    {
      name: "Offline Sales",
      color: "#22C55E",
      data: offlineSales,
    },
  ];

  const series_Target:any = [
    {
      name: "Reality Sales",
      color: "#4AB58E",
      data: onlineSales,
    },
    {
      name: "Target Sales",
      color: "#FFCF00",
      data: offlineSales,
    },
  ];

  const legendVisitor:any = [
    {
      legend: {
        visible: null,
        symbolRadius: 6,
        symbolHeight: 10,
        symbolWidth: 10,
      },
    },
  ];

  const toolTip_Customer:any = [
    {
      toolTip: {
        shared: false,
        valuePrefix: "$",
      },
    },
  ];

  const seriesCustomer:any = [
    {
      name: "Last Month",
      color: "#2563EB",
      data: [40, 55, 30, 30, 38, 36, 52],
      fillColor: {
        linearGradient: [0, 0, 0, 200],
        stops: [
          [0, "rgba(37, 99, 235, 0.3)"],
          [1, "rgba(37, 99, 235, 0)"],
        ],
      },
    },
    {
      name: "This Month",
      label: 5000,
      color: "#22C55E",
      data: [60, 52, 58, 48, 60, 45, 70],
      fillColor: {
        linearGradient: [0, 0, 0, 200],
        stops: [
          [0, "rgba(34, 197, 94, 0.3)"],
          [1, "rgba(34, 197, 94, 0)"],
        ],
      },
    },
  ];
  const { setIsSidebarOpen } = useOutletContext<any>();
  return (
    <div className="w-full">
      <div className="mb-10">
        <Navbar  setIsSidebarOpen={setIsSidebarOpen} />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 w-container-hero mx-auto">
          {/* Today Sales */}
          <div className="lg:col-span-7 today-sales shadow-2xl rounded-2xl p-4 flex flex-col justify-center">
            {/* Header */}
            <div className="flex justify-between items-center">
              <div className="flex flex-col">
                <p className="text-xl text-primary font-semibold">
                  Today Sales
                </p>
                <p className="text-blue-grey-700 text-base">Sales Summary</p>
              </div>

              <div className="flex items-center border border-[#C3D3E2] py-2 gap-2 px-4 rounded-lg cursor-pointer">
                {Export}
                <p className="text-[#0F3659]">Export</p>
              </div>
            </div>

            {/* Sales Cards */}
            <div className="grid grid-cols-1  sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
              {salesData.map((item:any, index:any) => (
                <div
                  key={index}
                  className="rounded-2xl px-2 py-4 grid gap-2"
                  style={{ backgroundColor: item.bg }}
                >
                  {item.icon}
                  <p className="font-semibold text-2xl pt-2">{item.amount}</p>
                  <p className="text-[#425166] text-base font-medium">
                    {item.title}
                  </p>
                  <p
                    className="text-xs font-medium"
                    style={{ color: item.changeColor }}
                  >
                    {item.change}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Visitor Insights */}
          <div className="visitor-insights shadow-2xl lg:col-span-5 rounded-2xl p-4">
            {/* Fixed height for Highcharts */}
            <div>
              <Chart
                title="Visitor Insights"
                type="spline"
                categories={categories}
                series={series}
                plotOptionsMarker={false}
                height="300px"
                tooltipShared={false}
                legend={legendVisitor}
                yAxis={{ max: 400, tickInterval: 100, title: { text: null } }}
              />
            </div>
          </div>
          
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr_1fr] gap-3 w-container-hero mx-auto mt-6">
          {/* Total Revenue */}
          <div className="total-revenue rounded-2xl p-5 shadow-2xl">
            <div className=" ">
              <Chart
                title="Total Revenue"
                type="column"
                height="320px"
                categories={categories_Revenue}
                series={series_Revenue}
                legend={legendVisitor}
                tooltipShared={false}
                yAxis={{
                  max: 25000,
                  tickInterval: 5000,
                  title: { text: null },
                }}
              />
            </div>
          </div>

          {/* Customer Satisfaction */}
          <div className="bg-white rounded-2xl py-5 shadow-2xl">
            <div className="h-[320px]">
              <Chart
                title="Customer Satsifaction"
                type="areaspline"
                height="320px"
                categories={categories_Revenue}
                series={seriesCustomer}
                plotOptionsMarker={true}
                tooltipShared={toolTip_Customer}
                xAxis={{
                  visible: false,
                }}
                yAxis={{
                  visible: false,
                }}
              />
            </div>
          </div>

          {/* Target vs Reality */}
          <div className="bg-white rounded-2xl p-5 shadow-2xl">
            <div className="h-[320px]">
              <Chart
                title="Target vs Reality"
                type="column"
                height="320px"
                categories={categories}
                series={series_Target}
                plotOptionsMarker={true}
                tooltipShared={toolTip_Customer}
                xAxis={{
                  visible: true,
                }}
                yAxis={{
                  visible: false,
                }}
              />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr_1fr] gap-3 w-container-hero mx-auto mt-6">
          {/* Total Products */}
          <div className="bg-white  rounded-2xl p-5 shadow-2xl">
            <div>
              <TopProducts />
            </div>
          </div>

          {/* Sales Mapping By Country */}
          <div className="bg-white rounded-2xl py-5 shadow-2xl f">
            <div className="h-[350px]">
              <WorldMap />
            </div>
          </div>

          {/* Volume vs Service Level */}
          <div className="bg-white rounded-2xl p-5 shadow-2xl">
            <div className="h-[350px]">
              <Chart_Stacked />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
