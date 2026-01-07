import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

const options = {
  chart: {
    type: "column",
    height: 350,
  },

  title: {
    text: "Volume vs Service Level",
  },

  xAxis: {
    categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    lineWidth: 0,
    tickLength: 0,
    title: { text: null },
    visible: null,
  },

  yAxis: {
    min: 0,
    title: { text: null },
    gridLineWidth: 0,
    visible: null,
  },

  legend: {
    align: "center",
    verticalAlign: "bottom",
  },

  plotOptions: {
    column: {
      stacking: "normal",
      borderRadius: 6,
      pointWidth: 15,
    },
  },

  series: [
    {
      name: "Volume",
      data: [400, 500, 450, 420, 350, 380],
      color: "#1E90FF",
      
    },
    {
      name: "Services",
      data: [300, 320, 200, 180, 150, 280],
      color: "#2ED47A",
    },
  ],
};

export default function Chart_Stacked() {
  return <HighchartsReact highcharts={Highcharts} options={options} />;
}
