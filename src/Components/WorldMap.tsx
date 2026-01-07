import Highcharts from "highcharts/highmaps";
import HighchartsReact from "highcharts-react-official";
import mapDataWorld from "@highcharts/map-collection/custom/world.geo.json";

const WorldMap = () => {
  const options = {
    chart: {
      map: mapDataWorld,
      height:335,
      backgroundColor: "#ffffff",
      borderRadius: 16,

    },

    title: {
      text: "Sales Mapping by Country",
      align: "left",
      style: {
        fontSize: "16px",
        fontWeight: "600",
      },
    },

    mapNavigation: {
      enabled: false,
    },

    legend: {
      enabled: false,
    },

    colorAxis: {
      dataClasses: [
        { from: 0, to: 60, color: "#EC407A" }, // Brazil
        { from: 61, to: 70, color: "#26A69A" }, // Russia
        { from: 71, to: 80, color: "#FFA726" }, // USA
        { from: 81, to: 90, color: "#7E57C2" }, // China
        { from: 91, to: 110, color: "#42A5F5" }, // India
      ],
    },

    series: [
      {
        name: "Sales",
        mapData: mapDataWorld,
        joinBy: "hc-key",
        data: [
          ["in", 100],
          ["us", 80],
          ["cn", 90],
          ["ru", 70],
          ["br", 60],
        ],

        borderWidth: 0.6,
        borderColor: "#ffffff",
        nullColor: "#f2f2f2", // inactive countries

        states: {
          hover: {
            color: "#000000",
          },
        },

        tooltip: {
          pointFormat: "{point.name}: <b>{point.value}</b>",
        },

        dataLabels: {
          enabled: false,
        },
      },
    ],
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm p-4">
      <HighchartsReact
        highcharts={Highcharts}
        constructorType="mapChart"
        options={options}
      />
    </div>
  );
};

export default WorldMap;
