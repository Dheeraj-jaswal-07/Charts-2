import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

const Chart = ({
  type = "spline",
  title = "",
  categories = [],
  series = [],
  height = "",
  xAxis = {},
  yAxis = {},
  legend = {},
  labels = {},
  tooltipShared = {},
  plotOptionsMarker = false,
}) => {
  const options = {
    chart: {
      type,
      height,
      backgroundColor: "#fff",
    },

    title: {
      text: title,
      align: "left",
      style: { fontWeight: "600" },
    },

    xAxis: {
      categories,
      tickLength: 0,
      lineColor: "transparent",
      ...xAxis,
    },

    yAxis: {
      min: 0,
      ...yAxis,
    },

    tooltip: {
      ...tooltipShared,
    },

    legend: {
      ...legend,
    },

    plotOptions: {
      series: {
        lineWidth: 3,
        marker: {
          enabled: plotOptionsMarker,
        },
      },
    },

    labels: {
      rotation: 0,
      style: {
        fontSize: "10px",
        fontWeight: "400",
        color: "#64748b",
      },
      ...labels,
    },

    series,
  };

  return (
    <div>
      <div style={{ margin: "auto" }}>
        <HighchartsReact highcharts={Highcharts} options={options} />
      </div>
    </div>
  );
};

export default Chart;
