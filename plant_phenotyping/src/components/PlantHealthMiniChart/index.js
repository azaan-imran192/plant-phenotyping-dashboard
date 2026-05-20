// /* eslint-disable react/prop-types */
// import MDBox from "components/MDBox";
// import MDTypography from "components/MDTypography";

// function PlantHealthMiniChart({ data }) {
//   const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

//   // Original layout spacing
//   const chartWidth = 500;
//   const chartHeight = 120;
//   const xOffset = 40;
//   const spacing = chartWidth / (data.length - 1);

//   // Original simple Y scaling (no axis)
//   const scaleY = (value) => 95 - (value / 100) * 40;

//   // Build polyline points
//   const polyPoints = data
//     .map((value, i) => {
//       const x = xOffset + i * spacing;
//       const y = scaleY(value);
//       return `${x},${y}`;
//     })
//     .join(" ");

//   return (
//     <MDBox p={2}>
//       <MDTypography variant="h6" fontWeight="bold">
//         PLANT HEALTH
//       </MDTypography>

//       <svg
//         width="100%"
//         height="140"
//         viewBox={`0 0 ${chartWidth + 60} ${chartHeight}`}
//         preserveAspectRatio="none"
//         style={{ marginTop: "12px" }}
//       >
//         {/* Faint mid-line */}
//         <line x1="40" y1="95" x2={chartWidth + 40} y2="95" stroke="#E5E8EB" strokeWidth="1" />

//         {/* Straight line polyline */}
//         <polyline
//           points={polyPoints}
//           fill="none"
//           stroke="#4CAF50"
//           strokeWidth="3"
//           strokeLinecap="round"
//           strokeLinejoin="round"
//         />

//         {/* Dots on the line */}
//         {data.map((value, i) => {
//           const x = xOffset + i * spacing;
//           const y = scaleY(value);
//           return (
//             <circle
//               key={days[i]}
//               cx={x}
//               cy={y}
//               r="5"
//               fill="#4CAF50"
//               stroke="#FFFFFF"
//               strokeWidth="2"
//             />
//           );
//         })}
//       </svg>

//       {/* Day Labels */}
//       <MDBox display="flex" justifyContent="space-between" px={1}>
//         {days.map((d) => (
//           <MDTypography
//             key={d}
//             variant="caption"
//             fontWeight="medium"
//             sx={{ width: 45, textAlign: "center", mt: 1 }}
//           >
//             {d}
//           </MDTypography>
//         ))}
//       </MDBox>

//       {/* Values */}
//       <MDBox display="flex" justifyContent="space-between" px={1}>
//         {data.map((v, i) => (
//           <MDTypography
//             key={`${days[i]}-v`}
//             variant="body2"
//             fontWeight="bold"
//             sx={{ width: 45, textAlign: "center" }}
//           >
//             {v}
//           </MDTypography>
//         ))}
//       </MDBox>

//       {/* Last updated */}
//       <MDTypography
//         variant="caption"
//         color="text"
//         mt={1}
//         sx={{ display: "block", textAlign: "right" }}
//       >
//         Last updated | 1 hour ago
//       </MDTypography>
//     </MDBox>
//   );
// }

// export default PlantHealthMiniChart;
