// import PropTypes from "prop-types";
// import { Line, Bar } from "react-chartjs-2";

// import {
//   Chart as ChartJS,
//   LineElement,
//   PointElement,
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   Filler,
//   Tooltip,
// } from "chart.js";

// import MDBox from "components/MDBox";
// import MDTypography from "components/MDTypography";

// ChartJS.register(
//   LineElement,
//   PointElement,
//   CategoryScale,
//   LinearScale,
//   BarElement,
//   Filler,
//   Tooltip
// );

// function TemporalChart({ title, data, timestamps }) {
//   // COLORS for each chart
//   const COLORS = {
//     Health: "#5BC154",
//     Chlorosis: "#F4C542",
//     Vigor: "#4CA9FF",
//     Chlorophyll: "#4CAF50",
//   };

//   const color = COLORS[title] || "#4CAF50";

//   // Decide chart type
//   const isBarChart = title === "Chlorophyll";
//   const isAreaChart = title === "Chlorosis";

//   // MAIN DATASET (IMPORTANT — previously missing)
//   const dataset = isBarChart
//     ? {
//         label: title,
//         data,
//         backgroundColor: `${color}AA`,
//         borderRadius: 16,
//         barThickness: 32,
//       }
//     : {
//         label: title,
//         data,
//         borderColor: color,
//         backgroundColor: isAreaChart ? `${color}33` : `${color}00`,
//         fill: isAreaChart,
//         borderWidth: 3,
//         pointRadius: 5,
//         pointBackgroundColor: color,
//         tension: 0.4,
//       };

//   const chartData = {
//     labels: timestamps,
//     datasets: [dataset], // <-- This was missing earlier
//   };

//   const options = {
//     responsive: true,
//     maintainAspectRatio: false,

//     scales: {
//       y: {
//         beginAtZero: true,
//         ticks: {
//           color: "#666",
//           font: { size: 12 },
//         },
//         grid: { color: "rgba(0,0,0,0.05)" },
//       },
//       x: {
//         ticks: {
//           color: "#888",
//           font: { size: 11 },
//         },
//         grid: { display: false },
//       },
//     },

//     plugins: {
//       legend: { display: false },
//       tooltip: {
//         backgroundColor: "#ffffff",
//         borderColor: "#ddd",
//         borderWidth: 1,
//         titleColor: "#000",
//         bodyColor: "#333",
//         displayColors: false,
//       },
//     },
//   };

//   return (
//     <MDBox height={260}>
//       <MDTypography variant="h6" gutterBottom>
//         {title}
//       </MDTypography>

//       {isBarChart ? (
//         <Bar data={chartData} options={options} />
//       ) : (
//         <Line data={chartData} options={options} />
//       )}
//     </MDBox>
//   );
// }

// TemporalChart.propTypes = {
//   title: PropTypes.string.isRequired,
//   data: PropTypes.arrayOf(PropTypes.number).isRequired,
//   timestamps: PropTypes.arrayOf(PropTypes.string).isRequired,
// };

// export default TemporalChart;

// src/layouts/cameraAnalytics/temporal/components/TemporalChart.js
import PropTypes from "prop-types";
import { Line, Bar } from "react-chartjs-2";

import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  BarElement,
  Filler,
  Tooltip,
} from "chart.js";

import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";

ChartJS.register(
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  BarElement,
  Filler,
  Tooltip
);

function TemporalChart({ title, data, timestamps, range }) {
  // COLORS for each chart
  const COLORS = {
    Health: "#5BC154",
    Chlorosis: "#F4C542",
    Vigor: "#4CA9FF",
    Chlorophyll: "#4CAF50",
  };

  const color = COLORS[title] || "#4CAF50";

  // Decide chart type based on selected range
  // 7 days  -> line (area)
  // 30 days -> bar
  // 90 days -> line (you can change if you want bars too)
  const isBarChart = range === 30;
  const isAreaChart = !isBarChart; // fill under line when not bar

  const dataset = isBarChart
    ? {
        label: title,
        data,
        backgroundColor: `${color}AA`,
        borderRadius: 16,
        barThickness: 32,
      }
    : {
        label: title,
        data,
        borderColor: color,
        backgroundColor: isAreaChart ? `${color}33` : `${color}00`,
        fill: isAreaChart,
        borderWidth: 3,
        pointRadius: 5,
        pointBackgroundColor: color,
        tension: 0.4,
      };

  const chartData = {
    labels: timestamps,
    datasets: [dataset],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          color: "#666",
          font: { size: 12 },
        },
        grid: { color: "rgba(0,0,0,0.05)" },
      },
      x: {
        ticks: {
          color: "#888",
          font: { size: 11 },
          display: range !== 30,
        },
        grid: { display: false },
      },
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#ffffff",
        borderColor: "#ddd",
        borderWidth: 1,
        titleColor: "#000",
        bodyColor: "#333",
        displayColors: false,
      },
    },
  };

  return (
    <MDBox height={260}>
      <MDTypography variant="h6" gutterBottom>
        {title}
      </MDTypography>

      {isBarChart ? (
        <Bar data={chartData} options={options} />
      ) : (
        <Line data={chartData} options={options} />
      )}
    </MDBox>
  );
}

TemporalChart.propTypes = {
  title: PropTypes.string.isRequired,
  data: PropTypes.arrayOf(PropTypes.number).isRequired,
  timestamps: PropTypes.arrayOf(PropTypes.string).isRequired,
  range: PropTypes.number.isRequired, // 👈 new prop
};

export default TemporalChart;
