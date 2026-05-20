// // src/layouts/cameraAnalytics/temporal/index.js

// import { useEffect, useState } from "react";
// import axios from "axios";

// import Grid from "@mui/material/Grid";
// import Card from "@mui/material/Card";

// import MDBox from "components/MDBox";
// import MDTypography from "components/MDTypography";

// import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
// import DashboardNavbar from "examples/Navbars/DashboardNavbar";
// import Footer from "examples/Footer";

// import API_BASE from "config";

// import TimeRangeSelector from "./components/TimeRangeSelector";
// import TemporalChart from "./components/TemporalChart";

// function TemporalAnalysis() {
//   const [range, setRange] = useState(7);
//   const [loading, setLoading] = useState(true);

//   const [data, setData] = useState({
//     health: [],
//     chlorosis: [],
//     vigor: [],
//     chlorophyll: [],
//     timestamps: [],
//   });

//   useEffect(() => {
//     async function fetchTemporal() {
//       try {
//         const res = await axios.get(`${API_BASE}/plant/2/temporal/?days=${range}`);
//         const d = res.data;

//         setData({
//           health: d.health ?? [],
//           chlorosis: d.chlorosis ?? [],
//           vigor: d.vigor ?? [],
//           chlorophyll: d.chlorophyll ?? [],
//           timestamps: d.timestamps ?? [],
//         });

//         setLoading(false);
//       } catch (e) {
//         setLoading(false);
//       }
//     }

//     fetchTemporal();
//   }, [range]);

//   return (
//     <DashboardLayout>
//       <DashboardNavbar />

//       <MDBox py={3}>
//         <TimeRangeSelector selected={range} onChange={setRange} />

//         {loading ? (
//           <MDTypography variant="h6" mt={3}>
//             Loading temporal data…
//           </MDTypography>
//         ) : (
//           <Grid container spacing={2} mt={1}>
//             <Grid item xs={12} md={6}>
//               <Card>
//                 <MDBox p={2}>
//                   <TemporalChart title="Health" data={data.health} timestamps={data.timestamps} />
//                 </MDBox>
//               </Card>
//             </Grid>

//             <Grid item xs={12} md={6}>
//               <Card>
//                 <MDBox p={2}>
//                   <TemporalChart
//                     title="Chlorosis"
//                     data={data.chlorosis}
//                     timestamps={data.timestamps}
//                   />
//                 </MDBox>
//               </Card>
//             </Grid>

//             <Grid item xs={12} md={6}>
//               <Card>
//                 <MDBox p={2}>
//                   <TemporalChart title="Vigor" data={data.vigor} timestamps={data.timestamps} />
//                 </MDBox>
//               </Card>
//             </Grid>

//             <Grid item xs={12} md={6}>
//               <Card>
//                 <MDBox p={2}>
//                   <TemporalChart
//                     title="Chlorophyll"
//                     data={data.chlorophyll}
//                     timestamps={data.timestamps}
//                   />
//                 </MDBox>
//               </Card>
//             </Grid>
//           </Grid>
//         )}
//       </MDBox>

//       <Footer />
//     </DashboardLayout>
//   );
// }

// export default TemporalAnalysis;

// src/layouts/cameraAnalytics/temporal/index.js

// import { useEffect, useState } from "react";
// import axios from "axios";

// import Grid from "@mui/material/Grid";
// import Card from "@mui/material/Card";

// import MDBox from "components/MDBox";
// import MDTypography from "components/MDTypography";

// import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
// import DashboardNavbar from "examples/Navbars/DashboardNavbar";
// import Footer from "examples/Footer";

// import API_BASE from "config";

// import TimeRangeSelector from "./components/TimeRangeSelector";
// import TemporalChart from "./components/TemporalChart";

// function TemporalAnalysis() {
//   const [range, setRange] = useState(7);
//   const [loading, setLoading] = useState(true);

//   const [data, setData] = useState({
//     health: [],
//     chlorosis: [],
//     vigor: [],
//     chlorophyll: [],
//     timestamps: [],
//   });

//   useEffect(() => {
//     async function fetchTemporal() {
//       try {
//         const res = await axios.get(`${API_BASE}/plant/2/temporal/?days=${range}`);
//         const d = res.data;

//         setData({
//           health: d.health ?? [],
//           chlorosis: d.chlorosis ?? [],
//           vigor: d.vigor ?? [],
//           chlorophyll: d.chlorophyll ?? [],
//           timestamps: d.timestamps ?? [],
//         });

//         setLoading(false);
//       } catch (e) {
//         setLoading(false);
//       }
//     }

//     fetchTemporal();
//   }, [range]);

//   return (
//     <DashboardLayout>
//       <DashboardNavbar />

//       <MDBox py={3}>
//         <TimeRangeSelector selected={range} onChange={setRange} />

//         {loading ? (
//           <MDTypography variant="h6" mt={3}>
//             Loading temporal data…
//           </MDTypography>
//         ) : (
//           <Grid container spacing={2} mt={1}>
//             <Grid item xs={12} md={6}>
//               <Card>
//                 <MDBox p={2}>
//                   <TemporalChart
//                     title="Health"
//                     data={data.health}
//                     timestamps={data.timestamps}
//                     range={range}
//                   />
//                 </MDBox>
//               </Card>
//             </Grid>

//             <Grid item xs={12} md={6}>
//               <Card>
//                 <MDBox p={2}>
//                   <TemporalChart
//                     title="Chlorosis"
//                     data={data.chlorosis}
//                     timestamps={data.timestamps}
//                     range={range}
//                   />
//                 </MDBox>
//               </Card>
//             </Grid>

//             <Grid item xs={12} md={6}>
//               <Card>
//                 <MDBox p={2}>
//                   <TemporalChart
//                     title="Vigor"
//                     data={data.vigor}
//                     timestamps={data.timestamps}
//                     range={range}
//                   />
//                 </MDBox>
//               </Card>
//             </Grid>

//             <Grid item xs={12} md={6}>
//               <Card>
//                 <MDBox p={2}>
//                   <TemporalChart
//                     title="Chlorophyll"
//                     data={data.chlorophyll}
//                     timestamps={data.timestamps}
//                     range={range}
//                   />
//                 </MDBox>
//               </Card>
//             </Grid>
//           </Grid>
//         )}
//       </MDBox>

//       <Footer />
//     </DashboardLayout>
//   );
// }

// export default TemporalAnalysis;

import { useEffect, useState } from "react";
import axios from "axios";

import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";

import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import MDButton from "components/MDButton";

import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import Footer from "examples/Footer";

import API_BASE from "config";

import TimeRangeSelector from "./components/TimeRangeSelector";
import TemporalChart from "./components/TemporalChart";

function TemporalAnalysis() {
  const [range, setRange] = useState(7);
  const [camera, setCamera] = useState("CAM1");
  const [loading, setLoading] = useState(true);

  const [data, setData] = useState({
    health: [],
    chlorosis: [],
    vigor: [],
    chlorophyll: [],
    timestamps: [],
  });

  useEffect(() => {
    async function fetchTemporal() {
      setLoading(true);
      try {
        // ✅ plant_id is 1 in your DB, cameras are CAM1/CAM2/CAM3
        const res = await axios.get(
          `${API_BASE}/traits/temporal/?plant_id=1&days=${range}&camera=${camera}`
        );

        const d = res.data;

        setData({
          health: d.health ?? [],
          chlorosis: d.chlorosis ?? [],
          vigor: d.vigor ?? [],
          chlorophyll: d.chlorophyll ?? [],
          timestamps: d.timestamps ?? [],
        });

        setLoading(false);
      } catch (e) {
        // eslint-friendly: no console.log
        setData({
          health: [],
          chlorosis: [],
          vigor: [],
          chlorophyll: [],
          timestamps: [],
        });
      } finally {
        setLoading(false);
      }
    }

    fetchTemporal();
  }, [range, camera]);

  return (
    <DashboardLayout>
      <DashboardNavbar />

      <MDBox py={3}>
        {/* Top controls */}
        <MDBox
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          flexWrap="wrap"
          gap={2}
        >
          <TimeRangeSelector selected={range} onChange={setRange} />

          <MDBox display="flex" gap={1}>
            <MDButton
              variant={camera === "CAM1" ? "contained" : "outlined"}
              onClick={() => setCamera("CAM1")}
            >
              CAM1
            </MDButton>
            <MDButton
              variant={camera === "CAM2" ? "contained" : "outlined"}
              onClick={() => setCamera("CAM2")}
            >
              CAM2
            </MDButton>
            <MDButton
              variant={camera === "CAM3" ? "contained" : "outlined"}
              onClick={() => setCamera("CAM3")}
            >
              CAM3
            </MDButton>
          </MDBox>
        </MDBox>

        {loading ? (
          <MDTypography variant="h6" mt={3}>
            Loading temporal data…
          </MDTypography>
        ) : (
          <Grid container spacing={2} mt={1}>
            <Grid item xs={12} md={6}>
              <Card>
                <MDBox p={2}>
                  <TemporalChart
                    title="Health"
                    data={data.health}
                    timestamps={data.timestamps}
                    range={range}
                  />
                </MDBox>
              </Card>
            </Grid>

            <Grid item xs={12} md={6}>
              <Card>
                <MDBox p={2}>
                  <TemporalChart
                    title="Chlorosis"
                    data={data.chlorosis}
                    timestamps={data.timestamps}
                    range={range}
                  />
                </MDBox>
              </Card>
            </Grid>

            <Grid item xs={12} md={6}>
              <Card>
                <MDBox p={2}>
                  <TemporalChart
                    title="Vigor"
                    data={data.vigor}
                    timestamps={data.timestamps}
                    range={range}
                  />
                </MDBox>
              </Card>
            </Grid>

            <Grid item xs={12} md={6}>
              <Card>
                <MDBox p={2}>
                  <TemporalChart
                    title="Chlorophyll"
                    data={data.chlorophyll}
                    timestamps={data.timestamps}
                    range={range}
                  />
                </MDBox>
              </Card>
            </Grid>
          </Grid>
        )}
      </MDBox>

      <Footer />
    </DashboardLayout>
  );
}

export default TemporalAnalysis;
