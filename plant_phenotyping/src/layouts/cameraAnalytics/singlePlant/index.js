// import { useEffect, useState } from "react";
// import axios from "axios";

// import Grid from "@mui/material/Grid";
// import Card from "@mui/material/Card";
// import Icon from "@mui/material/Icon";

// import MDBox from "components/MDBox";
// import MDTypography from "components/MDTypography";
// import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
// import DashboardNavbar from "examples/Navbars/DashboardNavbar";
// import Footer from "examples/Footer";
// import DefaultLineChart from "examples/Charts/LineCharts/DefaultLineChart";
// import RecommendationWeatherCard from "components/RecommendationWeatherCard";

// import API_BASE from "config";

// import MDButton from "components/MDButton";

// // Load image list from manifest

// // ─────────────────────────────────────────
// // COMPONENT
// // ─────────────────────────────────────────

// // Load image list from manifest

// // Current slideshow index

// function SinglePlantAnalysis() {
//   // ─── STATE ─────────────────────────────
//   const [loading, setLoading] = useState(true);
//   const [traitMode, setTraitMode] = useState("plant"); // plant | leaf
//   const [plantTraits, setPlantTraits] = useState({});
//   const [leafTraits, setLeafTraits] = useState({});

//   const [imageList, setImageList] = useState([]);
//   const [currentImageIndex, setCurrentImageIndex] = useState(0);

//   const selectedImage = imageList[currentImageIndex];

//   // API_BASE: http://127.0.0.1:8000/api
//   const API_ORIGIN = API_BASE.replace(/\/api\/?$/, ""); // -> http://127.0.0.1:8000

//   const selectedImageUrl = selectedImage?.rel_path
//     ? `${API_ORIGIN}/media/${selectedImage.rel_path}`
//     : "";

//   // Load manifest.json from public/
//   useEffect(() => {
//     async function fetchImages() {
//       setLoading(true);
//       try {
//         const res = await axios.get(`${API_BASE}/images/?plant_id=1`);
//         setImageList(res.data);
//         setCurrentImageIndex(0);
//       } catch (err) {
//         console.error("Error loading images from backend:", err);
//       } finally {
//         setLoading(false);
//       }
//     }

//     fetchImages();
//   }, []);

//   const [plantInfo] = useState({
//     name: "",
//     species: "",
//     imageUrl: "",
//   });

//   // camelCase values to avoid ESLint errors
//   const [latest, setLatest] = useState({
//     healthScore: 0,
//     colorUniformity: 0,
//     chlorosis: 0,
//     vigor: 0,
//     leafCount: 0,
//     leafArea: 0,
//     aspectRatio: 0,
//     solidity: 0,
//     chlorophyll: 0,
//     textureEntropy: 0,
//   });

//   const [healthTrend] = useState({
//     labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
//     datasets: [{ label: "Plant Health", color: "success", data: [] }],
//   });

//   // const [weatherTemp, setWeatherTemp] = useState(24);
//   const [weatherTemp] = useState(24);

//   const [isFlipping, setIsFlipping] = useState(false);

//   useEffect(() => {
//     async function fetchTraitsForSelectedImage() {
//       if (!imageList.length) return;

//       const img = imageList[currentImageIndex];
//       if (!img?.id) return;

//       try {
//         const res = await axios.get(`${API_BASE}/images/${img.id}/traits/`);
//         const traitsRow = res.data;

//         const all = traitsRow.traits || {}; // { plant: {...}, leaf: {...} }
//         setPlantTraits(all.plant || {});
//         setLeafTraits(all.leaf || {});

//         // when you switch images, default back to plant view
//         setTraitMode("plant");

//         console.log("traitsRow:", traitsRow);
//         console.log("traitsRow.traits:", traitsRow.traits);
//       } catch (err) {
//         console.warn("Traits not found for image id:", img.id);

//         setPlantTraits({});
//         setLeafTraits({});
//         setTraitMode("plant");

//         // optional: you can also reset latest here, but the next effect will do it anyway
//       }
//     }

//     fetchTraitsForSelectedImage();
//   }, [imageList, currentImageIndex]);

//   useEffect(() => {
//     const t = traitMode === "leaf" ? leafTraits : plantTraits;

//     setLatest({
//       healthScore: Math.round(t.health_score ?? 0),
//       colorUniformity: Math.round(t.average_color_uniformity_pct ?? 0),
//       chlorosis: Math.round(t.chlorosis_pct ?? 0),
//       vigor: Math.round(t.vigor_pct ?? 0),

//       leafCount: t.leaf_count ?? 0,
//       leafArea: Math.round(t.leaf_area_px ?? 0),

//       aspectRatio: Number((t.aspect_ratio ?? 0).toFixed(2)),
//       solidity: Number((t.solidity ?? 0).toFixed(2)),
//       chlorophyll: Number((t.chlorophyll_level ?? 0).toFixed(2)),
//       textureEntropy: Number((t.texture_entropy ?? 0).toFixed(2)),
//     });
//   }, [traitMode, plantTraits, leafTraits]);

//   // ─── FETCH DATA ────────────────────────
//   // useEffect(() => {
//   //   async function fetchData() {
//   //     try {
//   //       const res = await axios.get(`${API_BASE}/plant/1/dashboard/`);
//   //       const { data } = res;

//   //       // Plant info
//   //       setPlantInfo({
//   //         name: data.plant?.name || "",
//   //         species: data.plant?.species || "",
//   //         imageUrl: data.plant?.image_url || "",
//   //       });

//   //       // Convert snake_case → camelCase
//   //       setLatest({
//   //         healthScore: data.latest?.health_score ?? 0,
//   //         colorUniformity: data.latest?.color_uniformity ?? 0,
//   //         chlorosis: data.latest?.chlorosis ?? 0,
//   //         vigor: data.latest?.vigor ?? 0,
//   //         leafCount: data.latest?.leaf_count ?? 0,
//   //         leafArea: data.latest?.leaf_area ?? 0,
//   //         aspectRatio: data.latest?.aspect_ratio ?? 0,
//   //         solidity: data.latest?.solidity ?? 0,
//   //         chlorophyll: data.latest?.chlorophyll ?? 0,
//   //         textureEntropy: data.latest?.texture_entropy ?? 0,
//   //       });

//   //       // Health trend
//   //       setHealthTrend({
//   //         labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
//   //         datasets: [
//   //           {
//   //             label: "Plant Health",
//   //             color: "success",
//   //             data: data.health_trend ?? [],
//   //           },
//   //         ],
//   //       });

//   //       // Weather
//   //       if (data.weather?.length > 0) {
//   //         setWeatherTemp(data.weather[0].temperature);
//   //       }

//   //       setLoading(false);
//   //     } catch (err) {
//   //       setLoading(false);
//   //     }
//   //   }

//   //   fetchData();
//   // }, []);

//   const handleTraitModeChange = (newMode) => {
//     if (newMode === traitMode || isFlipping) return;
//     setIsFlipping(true);
//     setTimeout(() => {
//       setTraitMode(newMode);
//     }, 220);
//     setTimeout(() => {
//       setIsFlipping(false);
//     }, 480);
//   };

//   const getFlipWrapperSx = (index = 0) => ({
//     perspective: "1200px",
//     height: "100%",
//     "& .flip-inner": {
//       height: "100%",
//       transition: "transform 0.48s ease, opacity 0.48s ease",
//       transitionDelay: `${index * 40}ms`,
//       transformStyle: "preserve-3d",
//       transform: isFlipping ? "rotateY(90deg) scale(0.98)" : "rotateY(0deg) scale(1)",
//       opacity: isFlipping ? 0.72 : 1,
//       willChange: "transform, opacity",
//     },
//   });

//   // Prevent rendering before data loads
//   if (loading) {
//     return (
//       <DashboardLayout>
//         <DashboardNavbar />
//         <MDBox p={3}>
//           <MDTypography variant="h5">Loading plant data…</MDTypography>
//         </MDBox>
//       </DashboardLayout>
//     );
//   }

//   if (imageList.length === 0) {
//     return (
//       <DashboardLayout>
//         <DashboardNavbar />
//         <MDBox p={3}>
//           <MDTypography variant="h6">Loading images…</MDTypography>
//         </MDBox>
//       </DashboardLayout>
//     );
//   }

//   // Convenience vars
//   const {
//     healthScore,
//     colorUniformity,
//     chlorosis,
//     vigor,
//     // leafCount,
//     leafArea,
//     aspectRatio,
//     solidity,
//     chlorophyll,
//     textureEntropy,
//   } = latest;

//   // For static SVG stress chart
//   const stressDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
//   const stressBars = [
//     { id: "mon", levels: [35, 30, 20] },
//     { id: "tue", levels: [40, 28, 18] },
//     { id: "wed", levels: [32, 25, 20] },
//     { id: "thu", levels: [38, 30, 22] },
//     { id: "fri", levels: [42, 32, 25] },
//     { id: "sat", levels: [34, 28, 22] },
//   ];

//   const textureBarValues = [0.1, 0.2, 0.3, 0.4, 0.55, 0.65, 0.75, 0.85, 0.95];

//   // ───────────────────────────────────────
//   // RENDER
//   // ───────────────────────────────────────
//   return (
//     <DashboardLayout>
//       <DashboardNavbar />
//       <MDBox py={3}>
//         <Grid container spacing={2}>
//           {/* ─────────────────────────────── */}
//           {/* ROW 1: Plant + Health + Color + Chlorosis */}
//           {/* ─────────────────────────────── */}
//           {/* 🌿 PLANT CARD */}
//           <Grid item xs={12} md={6} lg={3}>
//             <Card sx={{ height: "100%" }}>
//               <MDBox p={2} display="flex" flexDirection="column" height="100%">
//                 <MDTypography variant="button" color="text">
//                   Hello, Alex 👋
//                 </MDTypography>

//                 <MDTypography variant="h5" fontWeight="medium" mt={0.5}>
//                   Your plant is thriving today
//                 </MDTypography>

//                 <MDBox position="relative" mt={2}>
//                   {/* IMAGE */}
//                   <MDBox
//                     component="img"
//                     src={selectedImageUrl}
//                     alt="Plant"
//                     borderRadius="lg"
//                     width="100%"
//                     sx={{ objectFit: "cover", maxHeight: 220 }}
//                   />

//                   {/* BACK ARROW (⟵) */}
//                   <MDBox
//                     onClick={() =>
//                       setCurrentImageIndex(
//                         (currentImageIndex - 1 + imageList.length) % imageList.length
//                       )
//                     }
//                     sx={{
//                       position: "absolute",
//                       top: "50%",
//                       left: 10,
//                       backgroundColor: "white",
//                       borderRadius: "50%",
//                       width: 36,
//                       height: 36,
//                       display: "flex",
//                       justifyContent: "center",
//                       alignItems: "center",
//                       cursor: "pointer",
//                       boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
//                     }}
//                   >
//                     <Icon>arrow_back</Icon>
//                   </MDBox>

//                   {/* NEXT ARROW (⟶) */}
//                   <MDBox
//                     onClick={() => setCurrentImageIndex((currentImageIndex + 1) % imageList.length)}
//                     sx={{
//                       position: "absolute",
//                       top: "50%",
//                       right: 10,
//                       backgroundColor: "white",
//                       borderRadius: "50%",
//                       width: 36,
//                       height: 36,
//                       display: "flex",
//                       justifyContent: "center",
//                       alignItems: "center",
//                       cursor: "pointer",
//                       boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
//                     }}
//                   >
//                     <Icon>arrow_forward</Icon>
//                   </MDBox>
//                 </MDBox>

//                 <MDBox display="flex" gap={1} mt={2}>
//                   <MDButton
//                     size="small"
//                     variant={traitMode === "plant" ? "gradient" : "outlined"}
//                     color="success"
//                     // onClick={() => setTraitMode("plant")}
//                     onClick={() => handleTraitModeChange("plant")}
//                     disabled={isFlipping}
//                   >
//                     Plant
//                   </MDButton>

//                   <MDButton
//                     size="small"
//                     variant={traitMode === "leaf" ? "gradient" : "outlined"}
//                     color="success"
//                     // onClick={() => setTraitMode("leaf")}
//                     onClick={() => handleTraitModeChange("leaf")}
//                     disabled={isFlipping}
//                   >
//                     Leaf
//                   </MDButton>
//                 </MDBox>

//                 <MDTypography variant="subtitle2" color="text" mt={2}>
//                   {plantInfo.name}
//                 </MDTypography>
//                 <MDTypography variant="caption" color="text">
//                   {plantInfo.species}
//                 </MDTypography>
//               </MDBox>
//             </Card>
//           </Grid>

//           {/* 🟢 HEALTH GAUGE */}
//           <Grid item xs={12} md={6} lg={3}>
//             <Card sx={{ height: "100%" }}>
//               <MDBox p={2} textAlign="center">
//                 <MDTypography variant="subtitle2" color="text">
//                   Health
//                 </MDTypography>

//                 <MDBox display="flex" justifyContent="center" mt={1}>
//                   <svg width="160" height="90">
//                     <path
//                       d="M20 80 A60 60 0 0 1 140 80"
//                       fill="none"
//                       stroke="#e0e0e0"
//                       strokeWidth="12"
//                       strokeLinecap="round"
//                     />

//                     <path
//                       d="M20 80 A60 60 0 0 1 140 80"
//                       fill="none"
//                       stroke="#4caf50"
//                       strokeWidth="12"
//                       strokeLinecap="round"
//                       strokeDasharray="189"
//                       strokeDashoffset={189 - (healthScore / 100) * 189}
//                     />
//                   </svg>
//                 </MDBox>

//                 <MDTypography variant="h3" fontWeight="bold" mt={-1}>
//                   {healthScore}
//                 </MDTypography>

//                 <MDBox display="flex" justifyContent="space-between" px={3} mt={-1}>
//                   <MDTypography variant="caption">Low</MDTypography>
//                   <MDTypography variant="caption">High</MDTypography>
//                 </MDBox>
//               </MDBox>
//             </Card>
//           </Grid>

//           {/* 🎨 COLOR UNIFORMITY */}
//           <Grid item xs={12} md={6} lg={3}>
//             <Card sx={{ height: "100%" }}>
//               <MDBox p={2} textAlign="center">
//                 <MDTypography variant="subtitle2" color="text">
//                   Average Color Uniformity
//                 </MDTypography>

//                 <MDBox display="flex" justifyContent="center" mt={1}>
//                   <svg width="170" height="140" viewBox="0 0 170 140">
//                     <defs>
//                       <linearGradient id="colorUniformityGradient">
//                         <stop offset="0%" stopColor="#ff7043" />
//                         <stop offset="40%" stopColor="#ffb74d" />
//                         <stop offset="70%" stopColor="#66bb6a" />
//                         <stop offset="100%" stopColor="#26a69a" />
//                       </linearGradient>
//                     </defs>

//                     <circle cx="85" cy="70" r="50" fill="none" stroke="#e0e0e0" strokeWidth="12" />

//                     <circle
//                       cx="85"
//                       cy="70"
//                       r="50"
//                       fill="none"
//                       stroke="url(#colorUniformityGradient)"
//                       strokeWidth="12"
//                       strokeDasharray="314"
//                       strokeDashoffset={314 - (colorUniformity / 100) * 314}
//                       transform="rotate(-90 85 70)"
//                     />
//                   </svg>
//                 </MDBox>

//                 <MDTypography variant="h3" fontWeight="bold" mt={-2}>
//                   {colorUniformity}%
//                 </MDTypography>
//               </MDBox>
//             </Card>
//           </Grid>

//           {/* 🌼 CHLOROSIS (MOVED UP TO ROW 1, FAR RIGHT) */}
//           <Grid item xs={12} md={6} lg={3}>
//             <Card sx={{ height: "100%" }}>
//               <MDBox p={2} textAlign="center">
//                 <MDTypography variant="subtitle2">Chlorosis</MDTypography>
//                 <MDTypography variant="caption" color="text">
//                   Yellow-stressed leaf area
//                 </MDTypography>

//                 <MDBox display="flex" justifyContent="center" mt={1}>
//                   <svg width="170" height="110">
//                     <defs>
//                       <linearGradient id="chloroGrad">
//                         <stop offset="0%" stopColor="#fdd835" />
//                         <stop offset="100%" stopColor="#f9a825" />
//                       </linearGradient>
//                     </defs>

//                     <path
//                       d="M20 90 A65 65 0 0 1 150 90"
//                       fill="none"
//                       stroke="#eee"
//                       strokeWidth="14"
//                       strokeLinecap="round"
//                     />

//                     <path
//                       d="M20 90 A65 65 0 0 1 150 90"
//                       fill="none"
//                       stroke="url(#chloroGrad)"
//                       strokeWidth="14"
//                       strokeLinecap="round"
//                       strokeDasharray="204"
//                       strokeDashoffset={204 - (chlorosis / 100) * 204}
//                     />
//                   </svg>
//                 </MDBox>

//                 <MDTypography variant="h4" fontWeight="bold">
//                   {chlorosis}%
//                 </MDTypography>
//               </MDBox>
//             </Card>
//           </Grid>

//           {/* ─────────────────────────────── */}
//           {/* ROW 2: Stress + Leaf Count + Leaf Area + Vigor */}
//           {/* ─────────────────────────────── */}

//           {/* 📊 STRESS DISTRIBUTION (STATIC FOR NOW) */}
//           <Grid item xs={12} md={6} lg={4}>
//             <Card sx={{ height: "100%" }}>
//               <MDBox p={2} height="100%">
//                 <MDTypography variant="subtitle2">Stress Distribution</MDTypography>
//                 <MDTypography variant="caption" color="text">
//                   Trends
//                 </MDTypography>

//                 <MDBox display="flex" justifyContent="center" mt={1}>
//                   <svg width="260" height="140">
//                     {/* Day labels */}
//                     {stressDays.map((day, index) => (
//                       <text
//                         key={`day-${day}`}
//                         x={30 + index * 40}
//                         y={135}
//                         fontSize="10"
//                         fill="#666"
//                         textAnchor="middle"
//                       >
//                         {day}
//                       </text>
//                     ))}

//                     {/* Stacked bars */}
//                     {stressBars.map(({ id, levels }, idx) => {
//                       const x = 20 + idx * 40;
//                       const [l1, l2, l3] = levels;

//                       return (
//                         <g key={id}>
//                           <rect x={x} y={80 - l1} width={30} height={l1} fill="#d7ead5" rx={4} />
//                           <rect x={x} y={80 - l1 - l2} width={30} height={l2} fill="#b6dcb0" />
//                           <rect x={x} y={80 - l1 - l2 - l3} width={30} height={l3} fill="#6ab56a" />
//                         </g>
//                       );
//                     })}
//                   </svg>
//                 </MDBox>
//               </MDBox>
//             </Card>
//           </Grid>

//           {/* 🌱 LEAF COUNT
//           <Grid item xs={12} md={3} lg={2}>
//             <Card sx={{ height: "100%" }}>
//               <MDBox p={2} textAlign="center">
//                 <MDBox
//                   width={40}
//                   height={40}
//                   borderRadius="50%"
//                   bgcolor="success.main"
//                   display="flex"
//                   justifyContent="center"
//                   alignItems="center"
//                   mx="auto"
//                 >
//                   <Icon sx={{ color: "white" }}>spa</Icon>
//                 </MDBox>

//                 <MDTypography variant="h4" fontWeight="bold">
//                   {leafCount}
//                 </MDTypography>

//                 <MDTypography variant="caption" color="text">
//                   Leaf Count
//                 </MDTypography>
//               </MDBox>
//             </Card>
//           </Grid> */}

//           {/* 🍃 LEAF AREA */}
//           <Grid item xs={12} md={3} lg={2}>
//             <Card sx={{ height: "100%" }}>
//               <MDBox p={2} textAlign="center">
//                 <Icon sx={{ color: "success.main", fontSize: 32 }}>eco</Icon>

//                 <MDTypography variant="h4" fontWeight="bold">
//                   {leafArea}
//                 </MDTypography>

//                 <MDTypography variant="caption" color="text">
//                   px²
//                 </MDTypography>

//                 <MDTypography variant="caption" color="text">
//                   Leaf Area
//                 </MDTypography>
//               </MDBox>
//             </Card>
//           </Grid>

//           {/* ⚡ VIGOR */}
//           <Grid item xs={12} md={6} lg={4}>
//             <Card sx={{ height: "100%" }}>
//               <MDBox p={2} textAlign="center">
//                 <MDTypography variant="subtitle2">Vigor</MDTypography>

//                 <Icon sx={{ color: "#26c6da", fontSize: 26 }}>bolt</Icon>

//                 <MDBox display="flex" justifyContent="center" mt={1}>
//                   <svg width="170" height="110">
//                     <defs>
//                       <linearGradient id="vigorGrad">
//                         <stop offset="0%" stopColor="#c6ff8e" />
//                         <stop offset="100%" stopColor="#26c6da" />
//                       </linearGradient>
//                     </defs>

//                     <path
//                       d="M20 90 A65 65 0 0 1 150 90"
//                       fill="none"
//                       stroke="#e5e5e5"
//                       strokeWidth="14"
//                       strokeLinecap="round"
//                     />

//                     <path
//                       d="M20 90 A65 65 0 0 1 150 90"
//                       fill="none"
//                       stroke="url(#vigorGrad)"
//                       strokeWidth="14"
//                       strokeLinecap="round"
//                       strokeDasharray="204"
//                       strokeDashoffset={204 - (vigor / 100) * 204}
//                     />
//                   </svg>
//                 </MDBox>

//                 <MDTypography variant="h4" fontWeight="bold">
//                   {vigor}%
//                 </MDTypography>
//               </MDBox>
//             </Card>
//           </Grid>

//           {/* ─────────────────────────────── */}
//           {/* ROW 3: Texture Entropy + Chlorophyll + Aspect Ratio + Solidity */}
//           {/* ─────────────────────────────── */}

//           {/* 🎨 TEXTURE ENTROPY */}
//           <Grid item xs={12} md={6} lg={4}>
//             <Card sx={{ height: "100%" }}>
//               <MDBox p={2}>
//                 <MDTypography variant="subtitle2" textAlign="center">
//                   Texture Entropy
//                 </MDTypography>

//                 <MDBox display="flex" justifyContent="center" mb={0.5}>
//                   <svg width="200" height="25">
//                     {textureBarValues.map((v) => (
//                       <rect
//                         key={`bar-${v}`}
//                         x={v * 100}
//                         width="22"
//                         height="25"
//                         fill={`rgba(0,0,0,${v})`}
//                       />
//                     ))}
//                   </svg>
//                 </MDBox>

//                 <MDBox display="flex" justifyContent="space-between" px={1}>
//                   <MDTypography variant="caption">Uniform</MDTypography>
//                   <MDTypography variant="caption">Complex</MDTypography>
//                 </MDBox>

//                 <MDBox position="relative" width="100%" mt={1}>
//                   <MDBox sx={{ width: "100%", height: "3px", backgroundColor: "#e0e0e0" }} />

//                   <MDBox
//                     sx={{
//                       position: "absolute",
//                       top: "-6px",
//                       left: `${textureEntropy * 100}%`,
//                       transform: "translateX(-50%)",
//                     }}
//                   >
//                     <svg width="14" height="10">
//                       <polygon points="7,0 14,10 0,10" fill="#42a5f5" />
//                     </svg>
//                   </MDBox>

//                   <MDBox display="flex" justifyContent="space-between">
//                     <MDTypography variant="caption">0</MDTypography>
//                     <MDTypography variant="caption">{textureEntropy}</MDTypography>
//                   </MDBox>
//                 </MDBox>
//               </MDBox>
//             </Card>
//           </Grid>

//           {/* 🌿 CHLOROPHYLL LEVEL */}
//           <Grid item xs={12} md={4} lg={3}>
//             <Card sx={{ height: "100%" }}>
//               <MDBox p={2} textAlign="center">
//                 <MDBox display="flex" justifyContent="center" mt={1}>
//                   <svg width="120" height="70">
//                     <path
//                       d="M10 60 A50 50 0 0 1 110 60"
//                       fill="none"
//                       stroke="#e0e0e0"
//                       strokeWidth="8"
//                       strokeLinecap="round"
//                     />

//                     <path
//                       d="M10 60 A50 50 0 0 1 110 60"
//                       fill="none"
//                       stroke="#4caf50"
//                       strokeWidth="8"
//                       strokeLinecap="round"
//                     />

//                     <line
//                       x1="60"
//                       y1="60"
//                       x2={60 + 40 * Math.cos(Math.PI * (1 - chlorophyll))}
//                       y2={60 - 40 * Math.sin(Math.PI * (1 - chlorophyll))}
//                       stroke="#4caf50"
//                       strokeWidth="5"
//                       strokeLinecap="round"
//                     />

//                     <circle cx="60" cy="60" r="5" fill="#4caf50" />
//                   </svg>
//                 </MDBox>

//                 <MDTypography variant="h4" fontWeight="bold">
//                   {chlorophyll}
//                 </MDTypography>

//                 <MDTypography variant="subtitle2">Chlorophyll Level</MDTypography>
//               </MDBox>
//             </Card>
//           </Grid>

//           {/* 📐 ASPECT RATIO */}
//           <Grid item xs={12} md={4} lg={2}>
//             <Card sx={{ height: "100%" }}>
//               <MDBox p={2} textAlign="center">
//                 <MDTypography variant="subtitle2" textTransform="uppercase">
//                   Aspect Ratio
//                 </MDTypography>

//                 <MDBox display="flex" justifyContent="center">
//                   <svg width="120" height="70">
//                     <rect
//                       x="25"
//                       y="15"
//                       width="70"
//                       height="40"
//                       fill="none"
//                       stroke="#bdbdbd"
//                       strokeWidth="2"
//                     />

//                     <text x="60" y="12" fontSize="10" fill="#757575" textAnchor="middle">
//                       Width
//                     </text>

//                     <text
//                       x="15"
//                       y="40"
//                       fontSize="10"
//                       fill="#757575"
//                       textAnchor="middle"
//                       transform="rotate(-90 15 40)"
//                     >
//                       Length
//                     </text>
//                   </svg>
//                 </MDBox>

//                 <MDTypography variant="h4" fontWeight="bold">
//                   {aspectRatio}
//                 </MDTypography>
//               </MDBox>
//             </Card>
//           </Grid>

//           {/* 🍃 SOLIDITY */}
//           <Grid item xs={12} md={4} lg={3}>
//             <Card sx={{ height: "100%" }}>
//               <MDBox p={2} textAlign="center">
//                 <MDTypography variant="subtitle2">Solidity</MDTypography>
//                 <MDTypography variant="caption">A / Convex Hull area</MDTypography>

//                 <MDBox display="flex" justifyContent="center">
//                   <svg width="90" height="90">
//                     <polygon
//                       points="50,10 85,30 85,70 50,90 15,70 15,30"
//                       fill="none"
//                       stroke="#9e9e9e"
//                       strokeWidth="2"
//                     />

//                     <path
//                       d="M50 32 C42 32,32 40,32 52 C32 66,43 76,50 80 C57 76,68 66,68 52 C68 40,58 32,50 32 Z"
//                       fill="#4b6f58"
//                     />
//                   </svg>
//                 </MDBox>

//                 <MDTypography variant="h4" fontWeight="bold">
//                   {solidity}
//                 </MDTypography>
//               </MDBox>
//             </Card>
//           </Grid>

//           {/* ─────────────────────────────── */}
//           {/* ROW 4: Health Trend + Weather */}
//           {/* ─────────────────────────────── */}

//           {/* 📈 HEALTH TREND CHART */}
//           <Grid item xs={12} md={8}>
//             <Card sx={{ height: "100%" }}>
//               <MDBox p={2}>
//                 <DefaultLineChart
//                   icon={{ color: "success", component: "show_chart" }}
//                   title="Plant Health"
//                   description="Last updated 1 hour ago"
//                   chart={healthTrend}
//                 />
//               </MDBox>
//             </Card>
//           </Grid>

//           {/* 🌤 WEATHER CARD */}
//           <Grid item xs={12} md={4}>
//             <RecommendationWeatherCard temperature={weatherTemp} />
//           </Grid>
//         </Grid>
//       </MDBox>
//       <Footer />
//     </DashboardLayout>
//   );
// }

// export default SinglePlantAnalysis;

// import { useEffect, useState } from "react";
// import axios from "axios";

// import Grid from "@mui/material/Grid";
// import Card from "@mui/material/Card";
// import Icon from "@mui/material/Icon";

// import MDBox from "components/MDBox";
// import MDTypography from "components/MDTypography";
// import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
// import DashboardNavbar from "examples/Navbars/DashboardNavbar";
// import Footer from "examples/Footer";
// import DefaultLineChart from "examples/Charts/LineCharts/DefaultLineChart";
// import RecommendationWeatherCard from "components/RecommendationWeatherCard";

// import API_BASE from "config";

// import MDButton from "components/MDButton";

// function SinglePlantAnalysis() {
//   const [loading, setLoading] = useState(true);
//   const [traitMode, setTraitMode] = useState("plant");
//   const [plantTraits, setPlantTraits] = useState({});
//   const [leafTraits, setLeafTraits] = useState({});

//   const [imageList, setImageList] = useState([]);
//   const [currentImageIndex, setCurrentImageIndex] = useState(0);

//   const selectedImage = imageList[currentImageIndex];

//   const API_ORIGIN = API_BASE.replace(/\/api\/?$/, "");

//   const selectedImageUrl = selectedImage?.rel_path
//     ? `${API_ORIGIN}/media/${selectedImage.rel_path}`
//     : "";

//   useEffect(() => {
//     async function fetchImages() {
//       setLoading(true);
//       try {
//         const res = await axios.get(`${API_BASE}/images/?plant_id=1`);
//         setImageList(res.data);
//         setCurrentImageIndex(0);
//       } catch (err) {
//         console.error("Error loading images from backend:", err);
//       } finally {
//         setLoading(false);
//       }
//     }

//     fetchImages();
//   }, []);

//   const [plantInfo] = useState({
//     name: "",
//     species: "",
//     imageUrl: "",
//   });

//   const [latest, setLatest] = useState({
//     healthScore: 0,
//     colorUniformity: 0,
//     chlorosis: 0,
//     vigor: 0,
//     leafCount: 0,
//     leafArea: 0,
//     aspectRatio: 0,
//     solidity: 0,
//     chlorophyll: 0,
//     textureEntropy: 0,
//   });

//   const [healthTrend] = useState({
//     labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
//     datasets: [{ label: "Plant Health", color: "success", data: [] }],
//   });

//   const [weatherTemp] = useState(24);

//   const [isFlipping, setIsFlipping] = useState(false);

//   useEffect(() => {
//     async function fetchTraitsForSelectedImage() {
//       if (!imageList.length) return;

//       const img = imageList[currentImageIndex];
//       if (!img?.id) return;

//       try {
//         const res = await axios.get(`${API_BASE}/images/${img.id}/traits/`);
//         const traitsRow = res.data;

//         const all = traitsRow.traits || {};
//         setPlantTraits(all.plant || {});
//         setLeafTraits(all.leaf || {});

//         setTraitMode("plant");

//         console.log("traitsRow:", traitsRow);
//         console.log("traitsRow.traits:", traitsRow.traits);
//       } catch (err) {
//         console.warn("Traits not found for image id:", img.id);

//         setPlantTraits({});
//         setLeafTraits({});
//         setTraitMode("plant");
//       }
//     }

//     fetchTraitsForSelectedImage();
//   }, [imageList, currentImageIndex]);

//   useEffect(() => {
//     const t = traitMode === "leaf" ? leafTraits : plantTraits;

//     setLatest({
//       healthScore: Math.round(t.health_score ?? 0),
//       colorUniformity: Math.round(t.average_color_uniformity_pct ?? 0),
//       chlorosis: Math.round(t.chlorosis_pct ?? 0),
//       vigor: Math.round(t.vigor_pct ?? 0),

//       leafCount: t.leaf_count ?? 0,
//       leafArea: Math.round(t.leaf_area_px ?? 0),

//       aspectRatio: Number((t.aspect_ratio ?? 0).toFixed(2)),
//       solidity: Number((t.solidity ?? 0).toFixed(2)),
//       chlorophyll: Number((t.chlorophyll_level ?? 0).toFixed(2)),
//       textureEntropy: Number((t.texture_entropy ?? 0).toFixed(2)),
//     });
//   }, [traitMode, plantTraits, leafTraits]);

//   const handleTraitModeChange = (newMode) => {
//     if (newMode === traitMode || isFlipping) return;
//     setIsFlipping(true);
//     setTimeout(() => {
//       setTraitMode(newMode);
//     }, 220);
//     setTimeout(() => {
//       setIsFlipping(false);
//     }, 480);
//   };

//   const getFlipWrapperSx = (index = 0) => ({
//     perspective: "1200px",
//     height: "100%",
//     "& .flip-inner": {
//       height: "100%",
//       transition: "transform 0.48s ease, opacity 0.48s ease",
//       transitionDelay: `${index * 40}ms`,
//       transformStyle: "preserve-3d",
//       transform: isFlipping ? "rotateY(90deg) scale(0.98)" : "rotateY(0deg) scale(1)",
//       opacity: isFlipping ? 0.72 : 1,
//       willChange: "transform, opacity",
//     },
//   });

//   if (loading) {
//     return (
//       <DashboardLayout>
//         <DashboardNavbar />
//         <MDBox p={3}>
//           <MDTypography variant="h5">Loading plant data…</MDTypography>
//         </MDBox>
//       </DashboardLayout>
//     );
//   }

//   if (imageList.length === 0) {
//     return (
//       <DashboardLayout>
//         <DashboardNavbar />
//         <MDBox p={3}>
//           <MDTypography variant="h6">Loading images…</MDTypography>
//         </MDBox>
//       </DashboardLayout>
//     );
//   }

//   const {
//     healthScore,
//     colorUniformity,
//     chlorosis,
//     vigor,
//     // leafCount,
//     leafArea,
//     aspectRatio,
//     solidity,
//     chlorophyll,
//     textureEntropy,
//   } = latest;

//   const stressDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
//   const stressBars = [
//     { id: "mon", levels: [35, 30, 20] },
//     { id: "tue", levels: [40, 28, 18] },
//     { id: "wed", levels: [32, 25, 20] },
//     { id: "thu", levels: [38, 30, 22] },
//     { id: "fri", levels: [42, 32, 25] },
//     { id: "sat", levels: [34, 28, 22] },
//   ];

//   const textureBarValues = [0.1, 0.2, 0.3, 0.4, 0.55, 0.65, 0.75, 0.85, 0.95];

//   return (
//     <DashboardLayout>
//       <DashboardNavbar />
//       <MDBox py={3}>
//         <Grid container spacing={2}>
//           {/* 🌿 PLANT CARD */}
//           <Grid item xs={12} md={6} lg={3}>
//             <Card sx={{ height: "100%" }}>
//               <MDBox p={2} display="flex" flexDirection="column" height="100%">
//                 <MDTypography variant="button" color="text">
//                   Hello, Alex 👋
//                 </MDTypography>

//                 <MDTypography variant="h5" fontWeight="medium" mt={0.5}>
//                   Your plant is thriving today
//                 </MDTypography>

//                 <MDBox position="relative" mt={2}>
//                   <MDBox
//                     component="img"
//                     src={selectedImageUrl}
//                     alt="Plant"
//                     borderRadius="lg"
//                     width="100%"
//                     sx={{ objectFit: "cover", maxHeight: 220 }}
//                   />

//                   <MDBox
//                     onClick={() =>
//                       setCurrentImageIndex(
//                         (currentImageIndex - 1 + imageList.length) % imageList.length
//                       )
//                     }
//                     sx={{
//                       position: "absolute",
//                       top: "50%",
//                       left: 10,
//                       backgroundColor: "white",
//                       borderRadius: "50%",
//                       width: 36,
//                       height: 36,
//                       display: "flex",
//                       justifyContent: "center",
//                       alignItems: "center",
//                       cursor: "pointer",
//                       boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
//                     }}
//                   >
//                     <Icon>arrow_back</Icon>
//                   </MDBox>

//                   <MDBox
//                     onClick={() => setCurrentImageIndex((currentImageIndex + 1) % imageList.length)}
//                     sx={{
//                       position: "absolute",
//                       top: "50%",
//                       right: 10,
//                       backgroundColor: "white",
//                       borderRadius: "50%",
//                       width: 36,
//                       height: 36,
//                       display: "flex",
//                       justifyContent: "center",
//                       alignItems: "center",
//                       cursor: "pointer",
//                       boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
//                     }}
//                   >
//                     <Icon>arrow_forward</Icon>
//                   </MDBox>
//                 </MDBox>

//                 <MDBox display="flex" gap={1} mt={2}>
//                   <MDButton
//                     size="small"
//                     variant={traitMode === "plant" ? "gradient" : "outlined"}
//                     color="success"
//                     onClick={() => handleTraitModeChange("plant")}
//                     disabled={isFlipping}
//                   >
//                     Plant
//                   </MDButton>

//                   <MDButton
//                     size="small"
//                     variant={traitMode === "leaf" ? "gradient" : "outlined"}
//                     color="success"
//                     onClick={() => handleTraitModeChange("leaf")}
//                     disabled={isFlipping}
//                   >
//                     Leaf
//                   </MDButton>
//                 </MDBox>

//                 <MDTypography variant="subtitle2" color="text" mt={2}>
//                   {plantInfo.name}
//                 </MDTypography>
//                 <MDTypography variant="caption" color="text">
//                   {plantInfo.species}
//                 </MDTypography>
//               </MDBox>
//             </Card>
//           </Grid>

//           {/* 🟢 HEALTH GAUGE */}
//           <Grid item xs={12} md={6} lg={3}>
//             <MDBox sx={getFlipWrapperSx(0)}>
//               <MDBox className="flip-inner">
//                 <Card sx={{ height: "100%" }}>
//                   <MDBox p={2} textAlign="center">
//                     <MDTypography variant="subtitle2" color="text">
//                       Health
//                     </MDTypography>

//                     <MDBox display="flex" justifyContent="center" mt={1}>
//                       <svg width="160" height="90">
//                         <path
//                           d="M20 80 A60 60 0 0 1 140 80"
//                           fill="none"
//                           stroke="#e0e0e0"
//                           strokeWidth="12"
//                           strokeLinecap="round"
//                         />
//                         <path
//                           d="M20 80 A60 60 0 0 1 140 80"
//                           fill="none"
//                           stroke="#4caf50"
//                           strokeWidth="12"
//                           strokeLinecap="round"
//                           strokeDasharray="189"
//                           strokeDashoffset={189 - (healthScore / 100) * 189}
//                         />
//                       </svg>
//                     </MDBox>

//                     <MDTypography variant="h3" fontWeight="bold" mt={-1}>
//                       {healthScore}
//                     </MDTypography>

//                     <MDBox display="flex" justifyContent="space-between" px={3} mt={-1}>
//                       <MDTypography variant="caption">Low</MDTypography>
//                       <MDTypography variant="caption">High</MDTypography>
//                     </MDBox>
//                   </MDBox>
//                 </Card>
//               </MDBox>
//             </MDBox>
//           </Grid>

//           {/* 🎨 COLOR UNIFORMITY */}
//           <Grid item xs={12} md={6} lg={3}>
//             <MDBox sx={getFlipWrapperSx(1)}>
//               <MDBox className="flip-inner">
//                 <Card sx={{ height: "100%" }}>
//                   <MDBox p={2} textAlign="center">
//                     <MDTypography variant="subtitle2" color="text">
//                       Average Color Uniformity
//                     </MDTypography>

//                     <MDBox display="flex" justifyContent="center" mt={1}>
//                       <svg width="170" height="140" viewBox="0 0 170 140">
//                         <defs>
//                           <linearGradient id="colorUniformityGradient">
//                             <stop offset="0%" stopColor="#ff7043" />
//                             <stop offset="40%" stopColor="#ffb74d" />
//                             <stop offset="70%" stopColor="#66bb6a" />
//                             <stop offset="100%" stopColor="#26a69a" />
//                           </linearGradient>
//                         </defs>

//                         <circle
//                           cx="85"
//                           cy="70"
//                           r="50"
//                           fill="none"
//                           stroke="#e0e0e0"
//                           strokeWidth="12"
//                         />

//                         <circle
//                           cx="85"
//                           cy="70"
//                           r="50"
//                           fill="none"
//                           stroke="url(#colorUniformityGradient)"
//                           strokeWidth="12"
//                           strokeDasharray="314"
//                           strokeDashoffset={314 - (colorUniformity / 100) * 314}
//                           transform="rotate(-90 85 70)"
//                         />
//                       </svg>
//                     </MDBox>

//                     <MDTypography variant="h3" fontWeight="bold" mt={-2}>
//                       {colorUniformity}%
//                     </MDTypography>
//                   </MDBox>
//                 </Card>
//               </MDBox>
//             </MDBox>
//           </Grid>

//           {/* 🌼 CHLOROSIS */}
//           <Grid item xs={12} md={6} lg={3}>
//             <MDBox sx={getFlipWrapperSx(2)}>
//               <MDBox className="flip-inner">
//                 <Card sx={{ height: "100%" }}>
//                   <MDBox p={2} textAlign="center">
//                     <MDTypography variant="subtitle2">Chlorosis</MDTypography>
//                     <MDTypography variant="caption" color="text">
//                       Yellow-stressed leaf area
//                     </MDTypography>

//                     <MDBox display="flex" justifyContent="center" mt={1}>
//                       <svg width="170" height="110">
//                         <defs>
//                           <linearGradient id="chloroGrad">
//                             <stop offset="0%" stopColor="#fdd835" />
//                             <stop offset="100%" stopColor="#f9a825" />
//                           </linearGradient>
//                         </defs>

//                         <path
//                           d="M20 90 A65 65 0 0 1 150 90"
//                           fill="none"
//                           stroke="#eee"
//                           strokeWidth="14"
//                           strokeLinecap="round"
//                         />
//                         <path
//                           d="M20 90 A65 65 0 0 1 150 90"
//                           fill="none"
//                           stroke="url(#chloroGrad)"
//                           strokeWidth="14"
//                           strokeLinecap="round"
//                           strokeDasharray="204"
//                           strokeDashoffset={204 - (chlorosis / 100) * 204}
//                         />
//                       </svg>
//                     </MDBox>

//                     <MDTypography variant="h4" fontWeight="bold">
//                       {chlorosis}%
//                     </MDTypography>
//                   </MDBox>
//                 </Card>
//               </MDBox>
//             </MDBox>
//           </Grid>

//           {/* 📊 STRESS DISTRIBUTION */}
//           <Grid item xs={12} md={6} lg={4}>
//             <MDBox sx={getFlipWrapperSx(3)}>
//               <MDBox className="flip-inner">
//                 <Card sx={{ height: "100%" }}>
//                   <MDBox p={2} height="100%">
//                     <MDTypography variant="subtitle2">Stress Distribution</MDTypography>
//                     <MDTypography variant="caption" color="text">
//                       Trends
//                     </MDTypography>

//                     <MDBox display="flex" justifyContent="center" mt={1}>
//                       <svg width="260" height="140">
//                         {stressDays.map((day, index) => (
//                           <text
//                             key={`day-${day}`}
//                             x={30 + index * 40}
//                             y={135}
//                             fontSize="10"
//                             fill="#666"
//                             textAnchor="middle"
//                           >
//                             {day}
//                           </text>
//                         ))}

//                         {stressBars.map(({ id, levels }, idx) => {
//                           const x = 20 + idx * 40;
//                           const [l1, l2, l3] = levels;

//                           return (
//                             <g key={id}>
//                               <rect
//                                 x={x}
//                                 y={80 - l1}
//                                 width={30}
//                                 height={l1}
//                                 fill="#d7ead5"
//                                 rx={4}
//                               />
//                               <rect x={x} y={80 - l1 - l2} width={30} height={l2} fill="#b6dcb0" />
//                               <rect
//                                 x={x}
//                                 y={80 - l1 - l2 - l3}
//                                 width={30}
//                                 height={l3}
//                                 fill="#6ab56a"
//                               />
//                             </g>
//                           );
//                         })}
//                       </svg>
//                     </MDBox>
//                   </MDBox>
//                 </Card>
//               </MDBox>
//             </MDBox>
//           </Grid>

//           {/* 🌱 LEAF COUNT - REMOVED */}

//           {/* 🍃 LEAF AREA */}
//           <Grid item xs={12} md={3} lg={2}>
//             <MDBox sx={getFlipWrapperSx(4)}>
//               <MDBox className="flip-inner">
//                 <Card sx={{ height: "100%" }}>
//                   <MDBox p={2} textAlign="center">
//                     <Icon sx={{ color: "success.main", fontSize: 32 }}>eco</Icon>

//                     <MDTypography variant="h4" fontWeight="bold">
//                       {leafArea}
//                     </MDTypography>

//                     <MDTypography variant="caption" color="text">
//                       px²
//                     </MDTypography>

//                     <MDTypography variant="caption" color="text">
//                       Leaf Area
//                     </MDTypography>
//                   </MDBox>
//                 </Card>
//               </MDBox>
//             </MDBox>
//           </Grid>

//           {/* ⚡ VIGOR */}
//           <Grid item xs={12} md={6} lg={4}>
//             <MDBox sx={getFlipWrapperSx(5)}>
//               <MDBox className="flip-inner">
//                 <Card sx={{ height: "100%" }}>
//                   <MDBox p={2} textAlign="center">
//                     <MDTypography variant="subtitle2">Vigor</MDTypography>

//                     <Icon sx={{ color: "#26c6da", fontSize: 26 }}>bolt</Icon>

//                     <MDBox display="flex" justifyContent="center" mt={1}>
//                       <svg width="170" height="110">
//                         <defs>
//                           <linearGradient id="vigorGrad">
//                             <stop offset="0%" stopColor="#c6ff8e" />
//                             <stop offset="100%" stopColor="#26c6da" />
//                           </linearGradient>
//                         </defs>

//                         <path
//                           d="M20 90 A65 65 0 0 1 150 90"
//                           fill="none"
//                           stroke="#e5e5e5"
//                           strokeWidth="14"
//                           strokeLinecap="round"
//                         />
//                         <path
//                           d="M20 90 A65 65 0 0 1 150 90"
//                           fill="none"
//                           stroke="url(#vigorGrad)"
//                           strokeWidth="14"
//                           strokeLinecap="round"
//                           strokeDasharray="204"
//                           strokeDashoffset={204 - (vigor / 100) * 204}
//                         />
//                       </svg>
//                     </MDBox>

//                     <MDTypography variant="h4" fontWeight="bold">
//                       {vigor}%
//                     </MDTypography>
//                   </MDBox>
//                 </Card>
//               </MDBox>
//             </MDBox>
//           </Grid>

//           {/* 🎨 TEXTURE ENTROPY */}
//           <Grid item xs={12} md={6} lg={4}>
//             <MDBox sx={getFlipWrapperSx(6)}>
//               <MDBox className="flip-inner">
//                 <Card sx={{ height: "100%" }}>
//                   <MDBox p={2}>
//                     <MDTypography variant="subtitle2" textAlign="center">
//                       Texture Entropy
//                     </MDTypography>

//                     <MDBox display="flex" justifyContent="center" mb={0.5}>
//                       <svg width="200" height="25">
//                         {textureBarValues.map((v) => (
//                           <rect
//                             key={`bar-${v}`}
//                             x={v * 100}
//                             width="22"
//                             height="25"
//                             fill={`rgba(0,0,0,${v})`}
//                           />
//                         ))}
//                       </svg>
//                     </MDBox>

//                     <MDBox display="flex" justifyContent="space-between" px={1}>
//                       <MDTypography variant="caption">Uniform</MDTypography>
//                       <MDTypography variant="caption">Complex</MDTypography>
//                     </MDBox>

//                     <MDBox position="relative" width="100%" mt={1}>
//                       <MDBox sx={{ width: "100%", height: "3px", backgroundColor: "#e0e0e0" }} />

//                       <MDBox
//                         sx={{
//                           position: "absolute",
//                           top: "-6px",
//                           left: `${textureEntropy * 100}%`,
//                           transform: "translateX(-50%)",
//                         }}
//                       >
//                         <svg width="14" height="10">
//                           <polygon points="7,0 14,10 0,10" fill="#42a5f5" />
//                         </svg>
//                       </MDBox>

//                       <MDBox display="flex" justifyContent="space-between">
//                         <MDTypography variant="caption">0</MDTypography>
//                         <MDTypography variant="caption">{textureEntropy}</MDTypography>
//                       </MDBox>
//                     </MDBox>
//                   </MDBox>
//                 </Card>
//               </MDBox>
//             </MDBox>
//           </Grid>

//           {/* 🌿 CHLOROPHYLL LEVEL */}
//           <Grid item xs={12} md={4} lg={3}>
//             <MDBox sx={getFlipWrapperSx(7)}>
//               <MDBox className="flip-inner">
//                 <Card sx={{ height: "100%" }}>
//                   <MDBox p={2} textAlign="center">
//                     <MDBox display="flex" justifyContent="center" mt={1}>
//                       <svg width="120" height="70">
//                         <path
//                           d="M10 60 A50 50 0 0 1 110 60"
//                           fill="none"
//                           stroke="#e0e0e0"
//                           strokeWidth="8"
//                           strokeLinecap="round"
//                         />
//                         <path
//                           d="M10 60 A50 50 0 0 1 110 60"
//                           fill="none"
//                           stroke="#4caf50"
//                           strokeWidth="8"
//                           strokeLinecap="round"
//                         />
//                         <line
//                           x1="60"
//                           y1="60"
//                           x2={60 + 40 * Math.cos(Math.PI * (1 - chlorophyll))}
//                           y2={60 - 40 * Math.sin(Math.PI * (1 - chlorophyll))}
//                           stroke="#4caf50"
//                           strokeWidth="5"
//                           strokeLinecap="round"
//                         />
//                         <circle cx="60" cy="60" r="5" fill="#4caf50" />
//                       </svg>
//                     </MDBox>

//                     <MDTypography variant="h4" fontWeight="bold">
//                       {chlorophyll}
//                     </MDTypography>

//                     <MDTypography variant="subtitle2">Chlorophyll Level</MDTypography>
//                   </MDBox>
//                 </Card>
//               </MDBox>
//             </MDBox>
//           </Grid>

//           {/* 📐 ASPECT RATIO */}
//           <Grid item xs={12} md={4} lg={2}>
//             <MDBox sx={getFlipWrapperSx(8)}>
//               <MDBox className="flip-inner">
//                 <Card sx={{ height: "100%" }}>
//                   <MDBox p={2} textAlign="center">
//                     <MDTypography variant="subtitle2" textTransform="uppercase">
//                       Aspect Ratio
//                     </MDTypography>

//                     <MDBox display="flex" justifyContent="center">
//                       <svg width="120" height="70">
//                         <rect
//                           x="25"
//                           y="15"
//                           width="70"
//                           height="40"
//                           fill="none"
//                           stroke="#bdbdbd"
//                           strokeWidth="2"
//                         />
//                         <text x="60" y="12" fontSize="10" fill="#757575" textAnchor="middle">
//                           Width
//                         </text>
//                         <text
//                           x="15"
//                           y="40"
//                           fontSize="10"
//                           fill="#757575"
//                           textAnchor="middle"
//                           transform="rotate(-90 15 40)"
//                         >
//                           Length
//                         </text>
//                       </svg>
//                     </MDBox>

//                     <MDTypography variant="h4" fontWeight="bold">
//                       {aspectRatio}
//                     </MDTypography>
//                   </MDBox>
//                 </Card>
//               </MDBox>
//             </MDBox>
//           </Grid>

//           {/* 🍃 SOLIDITY */}
//           <Grid item xs={12} md={4} lg={3}>
//             <MDBox sx={getFlipWrapperSx(9)}>
//               <MDBox className="flip-inner">
//                 <Card sx={{ height: "100%" }}>
//                   <MDBox p={2} textAlign="center">
//                     <MDTypography variant="subtitle2">Solidity</MDTypography>
//                     <MDTypography variant="caption">A / Convex Hull area</MDTypography>

//                     <MDBox display="flex" justifyContent="center">
//                       <svg width="90" height="90">
//                         <polygon
//                           points="50,10 85,30 85,70 50,90 15,70 15,30"
//                           fill="none"
//                           stroke="#9e9e9e"
//                           strokeWidth="2"
//                         />
//                         <path
//                           d="M50 32 C42 32,32 40,32 52 C32 66,43 76,50 80 C57 76,68 66,68 52 C68 40,58 32,50 32 Z"
//                           fill="#4b6f58"
//                         />
//                       </svg>
//                     </MDBox>

//                     <MDTypography variant="h4" fontWeight="bold">
//                       {solidity}
//                     </MDTypography>
//                   </MDBox>
//                 </Card>
//               </MDBox>
//             </MDBox>
//           </Grid>

//           {/* 📈 HEALTH TREND CHART */}
//           <Grid item xs={12} md={8}>
//             <MDBox sx={getFlipWrapperSx(10)}>
//               <MDBox className="flip-inner">
//                 <Card sx={{ height: "100%" }}>
//                   <MDBox p={2}>
//                     <DefaultLineChart
//                       icon={{ color: "success", component: "show_chart" }}
//                       title="Plant Health"
//                       description="Last updated 1 hour ago"
//                       chart={healthTrend}
//                     />
//                   </MDBox>
//                 </Card>
//               </MDBox>
//             </MDBox>
//           </Grid>

//           {/* 🌤 WEATHER CARD */}
//           <Grid item xs={12} md={4}>
//             <RecommendationWeatherCard temperature={weatherTemp} />
//           </Grid>
//         </Grid>
//       </MDBox>
//       <Footer />
//     </DashboardLayout>
//   );
// }

// export default SinglePlantAnalysis;

// import { useEffect, useState } from "react";
// import axios from "axios";

// import Grid from "@mui/material/Grid";
// import Card from "@mui/material/Card";
// import Icon from "@mui/material/Icon";
// import MenuItem from "@mui/material/MenuItem";
// import Select from "@mui/material/Select";
// import FormControl from "@mui/material/FormControl";

// import MDBox from "components/MDBox";
// import MDTypography from "components/MDTypography";
// import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
// import DashboardNavbar from "examples/Navbars/DashboardNavbar";
// import Footer from "examples/Footer";
// import DefaultLineChart from "examples/Charts/LineCharts/DefaultLineChart";
// import RecommendationWeatherCard from "components/RecommendationWeatherCard";

// import API_BASE from "config";
// import MDButton from "components/MDButton";

// function SinglePlantAnalysis() {
//   const [loading, setLoading] = useState(true);
//   const [traitMode, setTraitMode] = useState("plant");
//   const [plantTraits, setPlantTraits] = useState({});
//   const [leafTraits, setLeafTraits] = useState({});
//   const [imageList, setImageList] = useState([]);
//   const [currentImageIndex, setCurrentImageIndex] = useState(0);
//   const [isFlipping, setIsFlipping] = useState(false);

//   // Leaf segment state
//   const [leafSegments, setLeafSegments] = useState([]); // [{index, url}]
//   const [selectedLeafIndex, setSelectedLeafIndex] = useState(0);

//   const selectedImage = imageList[currentImageIndex];
//   const API_ORIGIN = API_BASE.replace(/\/api\/?$/, "");

//   // Raw image URL
//   const rawImageUrl = selectedImage?.rel_path
//     ? `${API_ORIGIN}/media/${selectedImage.rel_path}`
//     : "";

//   // Currently displayed image:
//   // - plant mode → raw image
//   // - leaf mode + segments exist → selected segmented leaf
//   // - leaf mode + no segments → raw image as fallback
//   // const displayImageUrl =
//   //   traitMode === "leaf" && leafSegments.length > 0
//   //     ? `${API_ORIGIN}${leafSegments[selectedLeafIndex]?.url}`
//   //     : rawImageUrl;

//   const displayImageUrl =
//     traitMode === "leaf" && leafSegments.length > 0
//       ? leafSegments[selectedLeafIndex]?.image_url
//       : rawImageUrl;

//   // ── Fetch image list ────────────────────────────────────────────────────────
//   useEffect(() => {
//     async function fetchImages() {
//       setLoading(true);
//       try {
//         const res = await axios.get(`${API_BASE}/images/?plant_id=1`);
//         setImageList(res.data);
//         setCurrentImageIndex(0);
//       } catch (err) {
//         // eslint-disable-next-line no-console
//         console.error("Error loading images:", err);
//       } finally {
//         setLoading(false);
//       }
//     }
//     fetchImages();
//   }, []);

//   // ── Fetch traits + leaf segments when image changes ─────────────────────────
//   useEffect(() => {
//     async function fetchData() {
//       if (!imageList.length) return;
//       const img = imageList[currentImageIndex];
//       if (!img?.id) return;

//       // Reset
//       setPlantTraits({});
//       setLeafTraits({});
//       setLeafSegments([]);
//       setSelectedLeafIndex(0);
//       setTraitMode("plant");

//       // Traits
//       try {
//         const res = await axios.get(`${API_BASE}/images/${img.id}/traits/`);
//         const all = res.data.traits || {};
//         setPlantTraits(all.plant || {});
//         setLeafTraits(all.leaf || {});
//       } catch (err) {
//         // eslint-disable-next-line no-console
//         console.warn("Traits not found for image id:", img.id);
//       }

//       // Segmented leaf images
//       try {
//         const res = await axios.get(`${API_BASE}/images/${img.id}/leaves/`);
//         setLeafSegments(res.data.leaves || []);
//       } catch (err) {
//         // eslint-disable-next-line no-console
//         console.warn("No leaf segments for image id:", img.id);
//         setLeafSegments([]);
//       }
//     }

//     fetchData();
//   }, [imageList, currentImageIndex]);

//   // ── Derive display values from active trait mode ────────────────────────────
//   const [latest, setLatest] = useState({
//     healthScore: 0,
//     colorUniformity: 0,
//     chlorosis: 0,
//     vigor: 0,
//     leafArea: 0,
//     aspectRatio: 0,
//     solidity: 0,
//     chlorophyll: 0,
//     textureEntropy: 0,
//   });

//   useEffect(() => {
//     const t = traitMode === "leaf" ? leafTraits : plantTraits;
//     setLatest({
//       healthScore: Math.round(t.health_score ?? 0),
//       colorUniformity: Math.round(t.average_color_uniformity_pct ?? 0),
//       chlorosis: Math.round(t.chlorosis_pct ?? 0),
//       vigor: Math.round(t.vigor_pct ?? 0),
//       leafArea: Math.round(t.leaf_area_px ?? 0),
//       aspectRatio: Number((t.aspect_ratio ?? 0).toFixed(2)),
//       solidity: Number((t.solidity ?? 0).toFixed(2)),
//       chlorophyll: Number((t.chlorophyll_level ?? 0).toFixed(2)),
//       textureEntropy: Number((t.texture_entropy ?? 0).toFixed(2)),
//     });
//   }, [traitMode, plantTraits, leafTraits]);

//   // ── Flip animation ──────────────────────────────────────────────────────────
//   const handleTraitModeChange = (newMode) => {
//     if (newMode === traitMode || isFlipping) return;
//     setIsFlipping(true);
//     setTimeout(() => setTraitMode(newMode), 220);
//     setTimeout(() => setIsFlipping(false), 480);
//   };

//   const getFlipWrapperSx = (index = 0) => ({
//     perspective: "1200px",
//     height: "100%",
//     "& .flip-inner": {
//       height: "100%",
//       transition: "transform 0.48s ease, opacity 0.48s ease",
//       transitionDelay: `${index * 40}ms`,
//       transformStyle: "preserve-3d",
//       transform: isFlipping ? "rotateY(90deg) scale(0.98)" : "rotateY(0deg) scale(1)",
//       opacity: isFlipping ? 0.72 : 1,
//       willChange: "transform, opacity",
//     },
//   });

//   // ── Static chart data ───────────────────────────────────────────────────────
//   const [plantInfo] = useState({ name: "", species: "" });
//   const [healthTrend] = useState({
//     labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
//     datasets: [{ label: "Plant Health", color: "success", data: [] }],
//   });
//   const [weatherTemp] = useState(24);

//   const stressDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
//   const stressBars = [
//     { id: "mon", levels: [35, 30, 20] },
//     { id: "tue", levels: [40, 28, 18] },
//     { id: "wed", levels: [32, 25, 20] },
//     { id: "thu", levels: [38, 30, 22] },
//     { id: "fri", levels: [42, 32, 25] },
//     { id: "sat", levels: [34, 28, 22] },
//   ];
//   const textureBarValues = [0.1, 0.2, 0.3, 0.4, 0.55, 0.65, 0.75, 0.85, 0.95];

//   // ── Guards ──────────────────────────────────────────────────────────────────
//   if (loading) {
//     return (
//       <DashboardLayout>
//         <DashboardNavbar />
//         <MDBox p={3}>
//           <MDTypography variant="h5">Loading plant data…</MDTypography>
//         </MDBox>
//       </DashboardLayout>
//     );
//   }

//   if (imageList.length === 0) {
//     return (
//       <DashboardLayout>
//         <DashboardNavbar />
//         <MDBox p={3}>
//           <MDTypography variant="h6">No images found.</MDTypography>
//         </MDBox>
//       </DashboardLayout>
//     );
//   }

//   const {
//     healthScore,
//     colorUniformity,
//     chlorosis,
//     vigor,
//     leafArea,
//     aspectRatio,
//     solidity,
//     chlorophyll,
//     textureEntropy,
//   } = latest;

//   // ── Render ──────────────────────────────────────────────────────────────────
//   return (
//     <DashboardLayout>
//       <DashboardNavbar />
//       <MDBox py={3}>
//         <Grid container spacing={2}>
//           {/* ─── PLANT CARD ─────────────────────────────────────────────── */}
//           <Grid item xs={12} md={6} lg={3}>
//             <Card sx={{ height: "100%" }}>
//               <MDBox p={2} display="flex" flexDirection="column" height="100%">
//                 <MDTypography variant="button" color="text">
//                   Hello, Alex 👋
//                 </MDTypography>
//                 <MDTypography variant="h5" fontWeight="medium" mt={0.5}>
//                   Your plant is thriving today
//                 </MDTypography>

//                 {/* Image display */}
//                 <MDBox position="relative" mt={2}>
//                   <MDBox
//                     component="img"
//                     src={displayImageUrl}
//                     alt={
//                       traitMode === "leaf" && leafSegments.length > 0
//                         ? `Leaf ${selectedLeafIndex + 1}`
//                         : "Plant"
//                     }
//                     borderRadius="lg"
//                     width="100%"
//                     sx={{
//                       objectFit: "cover",
//                       maxHeight: 220,
//                       backgroundColor:
//                         traitMode === "leaf" && leafSegments.length > 0 ? "#111" : "transparent",
//                       transition: "background-color 0.3s ease",
//                     }}
//                   />

//                   {/* Label overlay when showing a segmented leaf */}
//                   {traitMode === "leaf" && leafSegments.length > 0 && (
//                     <MDBox
//                       sx={{
//                         position: "absolute",
//                         top: 8,
//                         left: 8,
//                         backgroundColor: "rgba(0,0,0,0.55)",
//                         borderRadius: "6px",
//                         px: 1,
//                         py: 0.3,
//                       }}
//                     >
//                       <MDTypography variant="caption" sx={{ color: "#fff" }}>
//                         Leaf {selectedLeafIndex + 1} of {leafSegments.length}
//                       </MDTypography>
//                     </MDBox>
//                   )}

//                   {/* No segments warning */}
//                   {traitMode === "leaf" && leafSegments.length === 0 && (
//                     <MDBox
//                       sx={{
//                         position: "absolute",
//                         top: 8,
//                         left: 8,
//                         backgroundColor: "rgba(0,0,0,0.55)",
//                         borderRadius: "6px",
//                         px: 1,
//                         py: 0.3,
//                       }}
//                     >
//                       <MDTypography variant="caption" sx={{ color: "#fff" }}>
//                         No segmented leaves available
//                       </MDTypography>
//                     </MDBox>
//                   )}

//                   {/* Back arrow */}
//                   <MDBox
//                     onClick={() =>
//                       setCurrentImageIndex(
//                         (currentImageIndex - 1 + imageList.length) % imageList.length
//                       )
//                     }
//                     sx={{
//                       position: "absolute",
//                       top: "50%",
//                       left: 10,
//                       backgroundColor: "white",
//                       borderRadius: "50%",
//                       width: 36,
//                       height: 36,
//                       display: "flex",
//                       justifyContent: "center",
//                       alignItems: "center",
//                       cursor: "pointer",
//                       boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
//                     }}
//                   >
//                     <Icon>arrow_back</Icon>
//                   </MDBox>

//                   {/* Forward arrow */}
//                   <MDBox
//                     onClick={() => setCurrentImageIndex((currentImageIndex + 1) % imageList.length)}
//                     sx={{
//                       position: "absolute",
//                       top: "50%",
//                       right: 10,
//                       backgroundColor: "white",
//                       borderRadius: "50%",
//                       width: 36,
//                       height: 36,
//                       display: "flex",
//                       justifyContent: "center",
//                       alignItems: "center",
//                       cursor: "pointer",
//                       boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
//                     }}
//                   >
//                     <Icon>arrow_forward</Icon>
//                   </MDBox>
//                 </MDBox>

//                 {/* Plant / Leaf toggle */}
//                 <MDBox display="flex" gap={1} mt={2} alignItems="center">
//                   <MDButton
//                     size="small"
//                     variant={traitMode === "plant" ? "gradient" : "outlined"}
//                     color="success"
//                     onClick={() => handleTraitModeChange("plant")}
//                     disabled={isFlipping}
//                   >
//                     Plant
//                   </MDButton>

//                   <MDButton
//                     size="small"
//                     variant={traitMode === "leaf" ? "gradient" : "outlined"}
//                     color="success"
//                     onClick={() => handleTraitModeChange("leaf")}
//                     disabled={isFlipping}
//                   >
//                     Leaf
//                   </MDButton>

//                   {/* Leaf selector dropdown — only shown in leaf mode with 2+ leaves */}
//                   {traitMode === "leaf" && leafSegments.length > 1 && (
//                     <FormControl size="small" sx={{ minWidth: 90 }}>
//                       <Select
//                         value={selectedLeafIndex}
//                         onChange={(e) => setSelectedLeafIndex(Number(e.target.value))}
//                         sx={{ fontSize: "0.75rem", height: 30 }}
//                       >
//                         {leafSegments.map((leaf) => (
//                           <MenuItem key={leaf.index} value={leaf.index}>
//                             Leaf {leaf.index + 1}
//                           </MenuItem>
//                         ))}
//                       </Select>
//                     </FormControl>
//                   )}
//                 </MDBox>

//                 <MDTypography variant="subtitle2" color="text" mt={2}>
//                   {plantInfo.name}
//                 </MDTypography>
//                 <MDTypography variant="caption" color="text">
//                   {plantInfo.species}
//                 </MDTypography>
//               </MDBox>
//             </Card>
//           </Grid>

//           {/* ─── HEALTH GAUGE ────────────────────────────────────────────── */}
//           <Grid item xs={12} md={6} lg={3}>
//             <MDBox sx={getFlipWrapperSx(0)}>
//               <MDBox className="flip-inner">
//                 <Card sx={{ height: "100%" }}>
//                   <MDBox p={2} textAlign="center">
//                     <MDTypography variant="subtitle2" color="text">
//                       Health
//                     </MDTypography>
//                     <MDBox display="flex" justifyContent="center" mt={1}>
//                       <svg width="160" height="90">
//                         <path
//                           d="M20 80 A60 60 0 0 1 140 80"
//                           fill="none"
//                           stroke="#e0e0e0"
//                           strokeWidth="12"
//                           strokeLinecap="round"
//                         />
//                         <path
//                           d="M20 80 A60 60 0 0 1 140 80"
//                           fill="none"
//                           stroke="#4caf50"
//                           strokeWidth="12"
//                           strokeLinecap="round"
//                           strokeDasharray="189"
//                           strokeDashoffset={189 - (healthScore / 100) * 189}
//                         />
//                       </svg>
//                     </MDBox>
//                     <MDTypography variant="h3" fontWeight="bold" mt={-1}>
//                       {healthScore}
//                     </MDTypography>
//                     <MDBox display="flex" justifyContent="space-between" px={3} mt={-1}>
//                       <MDTypography variant="caption">Low</MDTypography>
//                       <MDTypography variant="caption">High</MDTypography>
//                     </MDBox>
//                   </MDBox>
//                 </Card>
//               </MDBox>
//             </MDBox>
//           </Grid>

//           {/* ─── COLOR UNIFORMITY ────────────────────────────────────────── */}
//           <Grid item xs={12} md={6} lg={3}>
//             <MDBox sx={getFlipWrapperSx(1)}>
//               <MDBox className="flip-inner">
//                 <Card sx={{ height: "100%" }}>
//                   <MDBox p={2} textAlign="center">
//                     <MDTypography variant="subtitle2" color="text">
//                       Average Color Uniformity
//                     </MDTypography>
//                     <MDBox display="flex" justifyContent="center" mt={1}>
//                       <svg width="170" height="140" viewBox="0 0 170 140">
//                         <defs>
//                           <linearGradient id="colorUniformityGradient">
//                             <stop offset="0%" stopColor="#ff7043" />
//                             <stop offset="40%" stopColor="#ffb74d" />
//                             <stop offset="70%" stopColor="#66bb6a" />
//                             <stop offset="100%" stopColor="#26a69a" />
//                           </linearGradient>
//                         </defs>
//                         <circle
//                           cx="85"
//                           cy="70"
//                           r="50"
//                           fill="none"
//                           stroke="#e0e0e0"
//                           strokeWidth="12"
//                         />
//                         <circle
//                           cx="85"
//                           cy="70"
//                           r="50"
//                           fill="none"
//                           stroke="url(#colorUniformityGradient)"
//                           strokeWidth="12"
//                           strokeDasharray="314"
//                           strokeDashoffset={314 - (colorUniformity / 100) * 314}
//                           transform="rotate(-90 85 70)"
//                         />
//                       </svg>
//                     </MDBox>
//                     <MDTypography variant="h3" fontWeight="bold" mt={-2}>
//                       {colorUniformity}%
//                     </MDTypography>
//                   </MDBox>
//                 </Card>
//               </MDBox>
//             </MDBox>
//           </Grid>

//           {/* ─── CHLOROSIS ───────────────────────────────────────────────── */}
//           <Grid item xs={12} md={6} lg={3}>
//             <MDBox sx={getFlipWrapperSx(2)}>
//               <MDBox className="flip-inner">
//                 <Card sx={{ height: "100%" }}>
//                   <MDBox p={2} textAlign="center">
//                     <MDTypography variant="subtitle2">Chlorosis</MDTypography>
//                     <MDTypography variant="caption" color="text">
//                       Yellow-stressed leaf area
//                     </MDTypography>
//                     <MDBox display="flex" justifyContent="center" mt={1}>
//                       <svg width="170" height="110">
//                         <defs>
//                           <linearGradient id="chloroGrad">
//                             <stop offset="0%" stopColor="#fdd835" />
//                             <stop offset="100%" stopColor="#f9a825" />
//                           </linearGradient>
//                         </defs>
//                         <path
//                           d="M20 90 A65 65 0 0 1 150 90"
//                           fill="none"
//                           stroke="#eee"
//                           strokeWidth="14"
//                           strokeLinecap="round"
//                         />
//                         <path
//                           d="M20 90 A65 65 0 0 1 150 90"
//                           fill="none"
//                           stroke="url(#chloroGrad)"
//                           strokeWidth="14"
//                           strokeLinecap="round"
//                           strokeDasharray="204"
//                           strokeDashoffset={204 - (chlorosis / 100) * 204}
//                         />
//                       </svg>
//                     </MDBox>
//                     <MDTypography variant="h4" fontWeight="bold">
//                       {chlorosis}%
//                     </MDTypography>
//                   </MDBox>
//                 </Card>
//               </MDBox>
//             </MDBox>
//           </Grid>

//           {/* ─── STRESS DISTRIBUTION ─────────────────────────────────────── */}
//           <Grid item xs={12} md={6} lg={4}>
//             <MDBox sx={getFlipWrapperSx(3)}>
//               <MDBox className="flip-inner">
//                 <Card sx={{ height: "100%" }}>
//                   <MDBox p={2} height="100%">
//                     <MDTypography variant="subtitle2">Stress Distribution</MDTypography>
//                     <MDTypography variant="caption" color="text">
//                       Trends
//                     </MDTypography>
//                     <MDBox display="flex" justifyContent="center" mt={1}>
//                       <svg width="260" height="140">
//                         {stressDays.map((day, index) => (
//                           <text
//                             key={`day-${day}`}
//                             x={30 + index * 40}
//                             y={135}
//                             fontSize="10"
//                             fill="#666"
//                             textAnchor="middle"
//                           >
//                             {day}
//                           </text>
//                         ))}
//                         {stressBars.map(({ id, levels }, idx) => {
//                           const x = 20 + idx * 40;
//                           const [l1, l2, l3] = levels;
//                           return (
//                             <g key={id}>
//                               <rect
//                                 x={x}
//                                 y={80 - l1}
//                                 width={30}
//                                 height={l1}
//                                 fill="#d7ead5"
//                                 rx={4}
//                               />
//                               <rect x={x} y={80 - l1 - l2} width={30} height={l2} fill="#b6dcb0" />
//                               <rect
//                                 x={x}
//                                 y={80 - l1 - l2 - l3}
//                                 width={30}
//                                 height={l3}
//                                 fill="#6ab56a"
//                               />
//                             </g>
//                           );
//                         })}
//                       </svg>
//                     </MDBox>
//                   </MDBox>
//                 </Card>
//               </MDBox>
//             </MDBox>
//           </Grid>

//           {/* ─── LEAF AREA ───────────────────────────────────────────────── */}
//           <Grid item xs={12} md={3} lg={2}>
//             <MDBox sx={getFlipWrapperSx(4)}>
//               <MDBox className="flip-inner">
//                 <Card sx={{ height: "100%" }}>
//                   <MDBox p={2} textAlign="center">
//                     <Icon sx={{ color: "success.main", fontSize: 32 }}>eco</Icon>
//                     <MDTypography variant="h4" fontWeight="bold">
//                       {leafArea}
//                     </MDTypography>
//                     <MDTypography variant="caption" color="text">
//                       px²
//                     </MDTypography>
//                     <MDTypography variant="caption" color="text">
//                       {" "}
//                       Leaf Area
//                     </MDTypography>
//                   </MDBox>
//                 </Card>
//               </MDBox>
//             </MDBox>
//           </Grid>

//           {/* ─── VIGOR ───────────────────────────────────────────────────── */}
//           <Grid item xs={12} md={6} lg={4}>
//             <MDBox sx={getFlipWrapperSx(5)}>
//               <MDBox className="flip-inner">
//                 <Card sx={{ height: "100%" }}>
//                   <MDBox p={2} textAlign="center">
//                     <MDTypography variant="subtitle2">Vigor</MDTypography>
//                     <Icon sx={{ color: "#26c6da", fontSize: 26 }}>bolt</Icon>
//                     <MDBox display="flex" justifyContent="center" mt={1}>
//                       <svg width="170" height="110">
//                         <defs>
//                           <linearGradient id="vigorGrad">
//                             <stop offset="0%" stopColor="#c6ff8e" />
//                             <stop offset="100%" stopColor="#26c6da" />
//                           </linearGradient>
//                         </defs>
//                         <path
//                           d="M20 90 A65 65 0 0 1 150 90"
//                           fill="none"
//                           stroke="#e5e5e5"
//                           strokeWidth="14"
//                           strokeLinecap="round"
//                         />
//                         <path
//                           d="M20 90 A65 65 0 0 1 150 90"
//                           fill="none"
//                           stroke="url(#vigorGrad)"
//                           strokeWidth="14"
//                           strokeLinecap="round"
//                           strokeDasharray="204"
//                           strokeDashoffset={204 - (vigor / 100) * 204}
//                         />
//                       </svg>
//                     </MDBox>
//                     <MDTypography variant="h4" fontWeight="bold">
//                       {vigor}%
//                     </MDTypography>
//                   </MDBox>
//                 </Card>
//               </MDBox>
//             </MDBox>
//           </Grid>

//           {/* ─── TEXTURE ENTROPY ─────────────────────────────────────────── */}
//           <Grid item xs={12} md={6} lg={4}>
//             <MDBox sx={getFlipWrapperSx(6)}>
//               <MDBox className="flip-inner">
//                 <Card sx={{ height: "100%" }}>
//                   <MDBox p={2}>
//                     <MDTypography variant="subtitle2" textAlign="center">
//                       Texture Entropy
//                     </MDTypography>
//                     <MDBox display="flex" justifyContent="center" mb={0.5}>
//                       <svg width="200" height="25">
//                         {textureBarValues.map((v) => (
//                           <rect
//                             key={`bar-${v}`}
//                             x={v * 100}
//                             width="22"
//                             height="25"
//                             fill={`rgba(0,0,0,${v})`}
//                           />
//                         ))}
//                       </svg>
//                     </MDBox>
//                     <MDBox display="flex" justifyContent="space-between" px={1}>
//                       <MDTypography variant="caption">Uniform</MDTypography>
//                       <MDTypography variant="caption">Complex</MDTypography>
//                     </MDBox>
//                     <MDBox position="relative" width="100%" mt={1}>
//                       <MDBox
//                         sx={{
//                           width: "100%",
//                           height: "3px",
//                           backgroundColor: "#e0e0e0",
//                         }}
//                       />
//                       <MDBox
//                         sx={{
//                           position: "absolute",
//                           top: "-6px",
//                           left: `${textureEntropy * 100}%`,
//                           transform: "translateX(-50%)",
//                         }}
//                       >
//                         <svg width="14" height="10">
//                           <polygon points="7,0 14,10 0,10" fill="#42a5f5" />
//                         </svg>
//                       </MDBox>
//                       <MDBox display="flex" justifyContent="space-between">
//                         <MDTypography variant="caption">0</MDTypography>
//                         <MDTypography variant="caption">{textureEntropy}</MDTypography>
//                       </MDBox>
//                     </MDBox>
//                   </MDBox>
//                 </Card>
//               </MDBox>
//             </MDBox>
//           </Grid>

//           {/* ─── CHLOROPHYLL LEVEL ───────────────────────────────────────── */}
//           <Grid item xs={12} md={4} lg={3}>
//             <MDBox sx={getFlipWrapperSx(7)}>
//               <MDBox className="flip-inner">
//                 <Card sx={{ height: "100%" }}>
//                   <MDBox p={2} textAlign="center">
//                     <MDBox display="flex" justifyContent="center" mt={1}>
//                       <svg width="120" height="70">
//                         <path
//                           d="M10 60 A50 50 0 0 1 110 60"
//                           fill="none"
//                           stroke="#e0e0e0"
//                           strokeWidth="8"
//                           strokeLinecap="round"
//                         />
//                         <path
//                           d="M10 60 A50 50 0 0 1 110 60"
//                           fill="none"
//                           stroke="#4caf50"
//                           strokeWidth="8"
//                           strokeLinecap="round"
//                         />
//                         <line
//                           x1="60"
//                           y1="60"
//                           x2={60 + 40 * Math.cos(Math.PI * (1 - chlorophyll))}
//                           y2={60 - 40 * Math.sin(Math.PI * (1 - chlorophyll))}
//                           stroke="#4caf50"
//                           strokeWidth="5"
//                           strokeLinecap="round"
//                         />
//                         <circle cx="60" cy="60" r="5" fill="#4caf50" />
//                       </svg>
//                     </MDBox>
//                     <MDTypography variant="h4" fontWeight="bold">
//                       {chlorophyll}
//                     </MDTypography>
//                     <MDTypography variant="subtitle2">Chlorophyll Level</MDTypography>
//                   </MDBox>
//                 </Card>
//               </MDBox>
//             </MDBox>
//           </Grid>

//           {/* ─── ASPECT RATIO ────────────────────────────────────────────── */}
//           <Grid item xs={12} md={4} lg={2}>
//             <MDBox sx={getFlipWrapperSx(8)}>
//               <MDBox className="flip-inner">
//                 <Card sx={{ height: "100%" }}>
//                   <MDBox p={2} textAlign="center">
//                     <MDTypography variant="subtitle2" textTransform="uppercase">
//                       Aspect Ratio
//                     </MDTypography>
//                     <MDBox display="flex" justifyContent="center">
//                       <svg width="120" height="70">
//                         <rect
//                           x="25"
//                           y="15"
//                           width="70"
//                           height="40"
//                           fill="none"
//                           stroke="#bdbdbd"
//                           strokeWidth="2"
//                         />
//                         <text x="60" y="12" fontSize="10" fill="#757575" textAnchor="middle">
//                           Width
//                         </text>
//                         <text
//                           x="15"
//                           y="40"
//                           fontSize="10"
//                           fill="#757575"
//                           textAnchor="middle"
//                           transform="rotate(-90 15 40)"
//                         >
//                           Length
//                         </text>
//                       </svg>
//                     </MDBox>
//                     <MDTypography variant="h4" fontWeight="bold">
//                       {aspectRatio}
//                     </MDTypography>
//                   </MDBox>
//                 </Card>
//               </MDBox>
//             </MDBox>
//           </Grid>

//           {/* ─── SOLIDITY ────────────────────────────────────────────────── */}
//           <Grid item xs={12} md={4} lg={3}>
//             <MDBox sx={getFlipWrapperSx(9)}>
//               <MDBox className="flip-inner">
//                 <Card sx={{ height: "100%" }}>
//                   <MDBox p={2} textAlign="center">
//                     <MDTypography variant="subtitle2">Solidity</MDTypography>
//                     <MDTypography variant="caption"> A / Convex Hull area</MDTypography>
//                     <MDBox display="flex" justifyContent="center">
//                       <svg width="90" height="90">
//                         <polygon
//                           points="50,10 85,30 85,70 50,90 15,70 15,30"
//                           fill="none"
//                           stroke="#9e9e9e"
//                           strokeWidth="2"
//                         />
//                         <path
//                           d="M50 32 C42 32,32 40,32 52 C32 66,43 76,50 80 C57 76,68 66,68 52 C68 40,58 32,50 32 Z"
//                           fill="#4b6f58"
//                         />
//                       </svg>
//                     </MDBox>
//                     <MDTypography variant="h4" fontWeight="bold">
//                       {solidity}
//                     </MDTypography>
//                   </MDBox>
//                 </Card>
//               </MDBox>
//             </MDBox>
//           </Grid>

//           {/* ─── HEALTH TREND ────────────────────────────────────────────── */}
//           <Grid item xs={12} md={8}>
//             <MDBox sx={getFlipWrapperSx(10)}>
//               <MDBox className="flip-inner">
//                 <Card sx={{ height: "100%" }}>
//                   <MDBox p={2}>
//                     <DefaultLineChart
//                       icon={{ color: "success", component: "show_chart" }}
//                       title="Plant Health"
//                       description="Last updated 1 hour ago"
//                       chart={healthTrend}
//                     />
//                   </MDBox>
//                 </Card>
//               </MDBox>
//             </MDBox>
//           </Grid>

//           {/* ─── WEATHER CARD ────────────────────────────────────────────── */}
//           <Grid item xs={12} md={4}>
//             <RecommendationWeatherCard temperature={weatherTemp} />
//           </Grid>
//         </Grid>
//       </MDBox>
//       <Footer />
//     </DashboardLayout>
//   );
// }

// export default SinglePlantAnalysis;
import { useEffect, useState } from "react";
import axios from "axios";

import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import Icon from "@mui/material/Icon";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import Slider from "@mui/material/Slider";

import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import Footer from "examples/Footer";
import DefaultLineChart from "examples/Charts/LineCharts/DefaultLineChart";
import RecommendationWeatherCard from "components/RecommendationWeatherCard";

import API_BASE from "config";
import MDButton from "components/MDButton";

function SinglePlantAnalysis() {
  const [loading, setLoading] = useState(true);
  const [traitMode, setTraitMode] = useState("plant");
  const [plantTraits, setPlantTraits] = useState({});
  const [leafTraits, setLeafTraits] = useState({});
  const [imageList, setImageList] = useState([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);

  // Filter state
  const [availableCameras, setAvailableCameras] = useState([]);
  const [availableDates, setAvailableDates] = useState([]);
  const [selectedCamera, setSelectedCamera] = useState("ALL");
  const [dateIndex, setDateIndex] = useState(0); // index into availableDates

  // Leaf segment state
  const [leafSegments, setLeafSegments] = useState([]);
  const [selectedLeafIndex, setSelectedLeafIndex] = useState(0);

  const selectedImage = imageList[currentImageIndex];
  const API_ORIGIN = API_BASE.replace(/\/api\/?$/, "");

  const rawImageUrl = selectedImage?.rel_path
    ? `${API_ORIGIN}/media/${selectedImage.rel_path}`
    : "";

  const displayImageUrl =
    traitMode === "leaf" && leafSegments.length > 0
      ? leafSegments[selectedLeafIndex]?.image_url
      : rawImageUrl;

  // ── Fetch filters (cameras + dates) once on mount ──────────────────────────
  useEffect(() => {
    async function fetchFilters() {
      try {
        const res = await axios.get(`${API_BASE}/filters/?plant_id=1`);
        const cameras = res.data.cameras || [];
        const dates = res.data.dates || [];
        setAvailableCameras(cameras);
        setAvailableDates(dates);
        // Default to last date
        setDateIndex(dates.length > 0 ? dates.length - 1 : 0);
      } catch (err) {
        // eslint-disable-next-line no-console
        console.error("Failed to load filters:", err);
      }
    }
    fetchFilters();
  }, []);

  // ── Fetch image list whenever camera or date filter changes ────────────────
  useEffect(() => {
    async function fetchImages() {
      setLoading(true);
      try {
        const selectedDate = availableDates[dateIndex];
        let url = `${API_BASE}/images/?plant_id=1`;
        if (selectedCamera !== "ALL") url += `&camera=${selectedCamera}`;
        if (selectedDate) url += `&date=${selectedDate}`;

        const res = await axios.get(url);
        setImageList(res.data);
        setCurrentImageIndex(0);
      } catch (err) {
        // eslint-disable-next-line no-console
        console.error("Error loading images:", err);
      } finally {
        setLoading(false);
      }
    }

    // Only fetch once we have dates loaded
    if (availableDates.length > 0) {
      fetchImages();
    }
  }, [selectedCamera, dateIndex, availableDates]);

  // ── Fetch traits + leaf segments when image changes ────────────────────────
  useEffect(() => {
    async function fetchData() {
      if (!imageList.length) return;
      const img = imageList[currentImageIndex];
      if (!img?.id) return;

      setPlantTraits({});
      setLeafTraits({});
      setLeafSegments([]);
      setSelectedLeafIndex(0);
      setTraitMode("plant");

      try {
        const res = await axios.get(`${API_BASE}/images/${img.id}/traits/`);
        const all = res.data.traits || {};
        setPlantTraits(all.plant || {});
        setLeafTraits(all.leaf || {});
      } catch (err) {
        // eslint-disable-next-line no-console
        console.warn("Traits not found for image id:", img.id);
      }

      try {
        const res = await axios.get(`${API_BASE}/images/${img.id}/leaves/`);
        setLeafSegments(res.data.leaves || []);
      } catch (err) {
        // eslint-disable-next-line no-console
        console.warn("No leaf segments for image id:", img.id);
        setLeafSegments([]);
      }
    }

    fetchData();
  }, [imageList, currentImageIndex]);

  // ── Derive display values ──────────────────────────────────────────────────
  const [latest, setLatest] = useState({
    healthScore: 0,
    colorUniformity: 0,
    chlorosis: 0,
    vigor: 0,
    leafArea: 0,
    aspectRatio: 0,
    solidity: 0,
    chlorophyll: 0,
    textureEntropy: 0,
  });

  useEffect(() => {
    const t = traitMode === "leaf" ? leafTraits : plantTraits;
    setLatest({
      healthScore: Math.round(t.health_score ?? 0),
      colorUniformity: Math.round(t.average_color_uniformity_pct ?? 0),
      chlorosis: Math.round(t.chlorosis_pct ?? 0),
      vigor: Math.round(t.vigor_pct ?? 0),
      leafArea: Math.round(t.leaf_area_px ?? 0),
      aspectRatio: Number((t.aspect_ratio ?? 0).toFixed(2)),
      solidity: Number((t.solidity ?? 0).toFixed(2)),
      chlorophyll: Number((t.chlorophyll_level ?? 0).toFixed(2)),
      textureEntropy: Number((t.texture_entropy ?? 0).toFixed(2)),
    });
  }, [traitMode, plantTraits, leafTraits]);

  // ── Flip animation ─────────────────────────────────────────────────────────
  const handleTraitModeChange = (newMode) => {
    if (newMode === traitMode || isFlipping) return;
    setIsFlipping(true);
    setTimeout(() => setTraitMode(newMode), 220);
    setTimeout(() => setIsFlipping(false), 480);
  };

  const getFlipWrapperSx = (index = 0) => ({
    perspective: "1200px",
    height: "100%",
    "& .flip-inner": {
      height: "100%",
      transition: "transform 0.48s ease, opacity 0.48s ease",
      transitionDelay: `${index * 40}ms`,
      transformStyle: "preserve-3d",
      transform: isFlipping ? "rotateY(90deg) scale(0.98)" : "rotateY(0deg) scale(1)",
      opacity: isFlipping ? 0.72 : 1,
      willChange: "transform, opacity",
    },
  });

  // ── Static data ────────────────────────────────────────────────────────────
  const [plantInfo] = useState({ name: "", species: "" });
  const [healthTrend] = useState({
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [{ label: "Plant Health", color: "success", data: [] }],
  });
  const [weatherTemp] = useState(24);

  const stressDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const stressBars = [
    { id: "mon", levels: [35, 30, 20] },
    { id: "tue", levels: [40, 28, 18] },
    { id: "wed", levels: [32, 25, 20] },
    { id: "thu", levels: [38, 30, 22] },
    { id: "fri", levels: [42, 32, 25] },
    { id: "sat", levels: [34, 28, 22] },
  ];
  const textureBarValues = [0.1, 0.2, 0.3, 0.4, 0.55, 0.65, 0.75, 0.85, 0.95];

  // ── Guards ─────────────────────────────────────────────────────────────────
  if (loading && imageList.length === 0 && availableDates.length === 0) {
    return (
      <DashboardLayout>
        <DashboardNavbar />
        <MDBox p={3}>
          <MDTypography variant="h5">Loading plant data…</MDTypography>
        </MDBox>
      </DashboardLayout>
    );
  }

  const {
    healthScore,
    colorUniformity,
    chlorosis,
    vigor,
    leafArea,
    aspectRatio,
    solidity,
    chlorophyll,
    textureEntropy,
  } = latest;

  const selectedDate = availableDates[dateIndex] || "";

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <DashboardLayout>
      <DashboardNavbar />
      <MDBox py={3}>
        {/* ─── FILTER BAR ─────────────────────────────────────────────────── */}
        <Card sx={{ mb: 2, px: 3, py: 2 }}>
          <Grid container spacing={3} alignItems="center">
            {/* Camera dropdown */}
            <Grid item xs={12} sm={3} md={2}>
              <FormControl fullWidth size="small">
                <InputLabel>Camera</InputLabel>
                <Select
                  value={selectedCamera}
                  label="Camera"
                  onChange={(e) => {
                    setSelectedCamera(e.target.value);
                    setCurrentImageIndex(0);
                  }}
                >
                  <MenuItem value="ALL">All Cameras</MenuItem>
                  {availableCameras.map((cam) => (
                    <MenuItem key={cam} value={cam}>
                      {cam}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            {/* Date slider */}
            <Grid item xs={12} sm={9} md={10}>
              <MDBox px={1}>
                <MDBox display="flex" justifyContent="space-between" mb={0.5}>
                  <MDTypography variant="caption" color="text">
                    {availableDates[0] || ""}
                  </MDTypography>
                  <MDTypography variant="button" fontWeight="medium" color="text">
                    📅 {selectedDate}
                  </MDTypography>
                  <MDTypography variant="caption" color="text">
                    {availableDates[availableDates.length - 1] || ""}
                  </MDTypography>
                </MDBox>
                <Slider
                  value={dateIndex}
                  min={0}
                  max={availableDates.length - 1}
                  step={1}
                  onChange={(_, val) => {
                    setDateIndex(val);
                    setCurrentImageIndex(0);
                  }}
                  sx={{ color: "success.main" }}
                />
                <MDBox display="flex" justifyContent="center">
                  <MDTypography variant="caption" color="text">
                    {imageList.length} image{imageList.length !== 1 ? "s" : ""} on this date
                    {selectedCamera !== "ALL" ? ` · ${selectedCamera}` : ""}
                  </MDTypography>
                </MDBox>
              </MDBox>
            </Grid>
          </Grid>
        </Card>

        {/* ─── MAIN DASHBOARD GRID ────────────────────────────────────────── */}
        <Grid container spacing={2}>
          {/* ─── PLANT CARD ───────────────────────────────────────────────── */}
          <Grid item xs={12} md={6} lg={3}>
            <Card sx={{ height: "100%" }}>
              <MDBox p={2} display="flex" flexDirection="column" height="100%">
                <MDTypography variant="button" color="text">
                  Hello, Hanzalah 👋
                </MDTypography>
                {/* <MDTypography variant="h5" fontWeight="medium" mt={0.5}>
                  Your plant is thriving today
                </MDTypography> */}

                {/* Image display */}
                <MDBox position="relative" mt={2}>
                  {imageList.length === 0 ? (
                    <MDBox
                      sx={{
                        height: 220,
                        borderRadius: "lg",
                        backgroundColor: "#f5f5f5",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <MDTypography variant="caption" color="text">
                        No images for this date
                        {selectedCamera !== "ALL" ? ` / ${selectedCamera}` : ""}
                      </MDTypography>
                    </MDBox>
                  ) : (
                    <>
                      <MDBox
                        component="img"
                        src={displayImageUrl}
                        alt={
                          traitMode === "leaf" && leafSegments.length > 0
                            ? `Leaf ${selectedLeafIndex + 1}`
                            : "Plant"
                        }
                        borderRadius="lg"
                        width="100%"
                        sx={{
                          objectFit:
                            traitMode === "leaf" && leafSegments.length > 0 ? "contain" : "cover",
                          maxHeight: 220,
                          backgroundColor:
                            traitMode === "leaf" && leafSegments.length > 0
                              ? "#111"
                              : "transparent",
                          transition: "background-color 0.3s ease",
                        }}
                      />

                      {/* Leaf label overlay */}
                      {traitMode === "leaf" && leafSegments.length > 0 && (
                        <MDBox
                          sx={{
                            position: "absolute",
                            top: 8,
                            left: 8,
                            backgroundColor: "rgba(0,0,0,0.55)",
                            borderRadius: "6px",
                            px: 1,
                            py: 0.3,
                          }}
                        >
                          <MDTypography variant="caption" sx={{ color: "#fff" }}>
                            Leaf {selectedLeafIndex + 1} of {leafSegments.length}
                          </MDTypography>
                        </MDBox>
                      )}

                      {/* No segments warning */}
                      {traitMode === "leaf" && leafSegments.length === 0 && (
                        <MDBox
                          sx={{
                            position: "absolute",
                            top: 8,
                            left: 8,
                            backgroundColor: "rgba(0,0,0,0.55)",
                            borderRadius: "6px",
                            px: 1,
                            py: 0.3,
                          }}
                        >
                          <MDTypography variant="caption" sx={{ color: "#fff" }}>
                            No segmented leaves available
                          </MDTypography>
                        </MDBox>
                      )}

                      {/* Image counter */}
                      {imageList.length > 1 && (
                        <MDBox
                          sx={{
                            position: "absolute",
                            bottom: 8,
                            right: 8,
                            backgroundColor: "rgba(0,0,0,0.45)",
                            borderRadius: "6px",
                            px: 1,
                            py: 0.3,
                          }}
                        >
                          <MDTypography variant="caption" sx={{ color: "#fff" }}>
                            {currentImageIndex + 1} / {imageList.length}
                          </MDTypography>
                        </MDBox>
                      )}

                      {/* Back arrow */}
                      {imageList.length > 1 && (
                        <MDBox
                          onClick={() =>
                            setCurrentImageIndex(
                              (currentImageIndex - 1 + imageList.length) % imageList.length
                            )
                          }
                          sx={{
                            position: "absolute",
                            top: "50%",
                            left: 10,
                            backgroundColor: "white",
                            borderRadius: "50%",
                            width: 36,
                            height: 36,
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            cursor: "pointer",
                            boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                          }}
                        >
                          <Icon>arrow_back</Icon>
                        </MDBox>
                      )}

                      {/* Forward arrow */}
                      {imageList.length > 1 && (
                        <MDBox
                          onClick={() =>
                            setCurrentImageIndex((currentImageIndex + 1) % imageList.length)
                          }
                          sx={{
                            position: "absolute",
                            top: "50%",
                            right: 10,
                            backgroundColor: "white",
                            borderRadius: "50%",
                            width: 36,
                            height: 36,
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            cursor: "pointer",
                            boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                          }}
                        >
                          <Icon>arrow_forward</Icon>
                        </MDBox>
                      )}
                    </>
                  )}
                </MDBox>

                {/* Plant / Leaf toggle */}
                <MDBox display="flex" gap={1} mt={2} alignItems="center">
                  <MDButton
                    size="small"
                    variant={traitMode === "plant" ? "gradient" : "outlined"}
                    color="success"
                    onClick={() => handleTraitModeChange("plant")}
                    disabled={isFlipping}
                  >
                    Plant
                  </MDButton>

                  <MDButton
                    size="small"
                    variant={traitMode === "leaf" ? "gradient" : "outlined"}
                    color="success"
                    onClick={() => handleTraitModeChange("leaf")}
                    disabled={isFlipping}
                  >
                    Leaf
                  </MDButton>

                  {/* Leaf selector dropdown — only when 2+ leaves */}
                  {traitMode === "leaf" && leafSegments.length > 1 && (
                    <FormControl size="small" sx={{ minWidth: 90 }}>
                      <Select
                        value={selectedLeafIndex}
                        onChange={(e) => setSelectedLeafIndex(Number(e.target.value))}
                        sx={{ fontSize: "0.75rem", height: 30 }}
                      >
                        {leafSegments.map((leaf) => (
                          <MenuItem key={leaf.index} value={leaf.index}>
                            Leaf {leaf.index + 1}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  )}
                </MDBox>

                <MDTypography variant="subtitle2" color="text" mt={2}>
                  {plantInfo.name}
                </MDTypography>
                <MDTypography variant="caption" color="text">
                  {plantInfo.species}
                </MDTypography>
              </MDBox>
            </Card>
          </Grid>

          {/* ─── HEALTH GAUGE ─────────────────────────────────────────────── */}
          <Grid item xs={12} md={6} lg={3}>
            <MDBox sx={getFlipWrapperSx(0)}>
              <MDBox className="flip-inner">
                <Card sx={{ height: "100%" }}>
                  <MDBox p={2} textAlign="center">
                    <MDTypography variant="subtitle2" color="text">
                      Health
                    </MDTypography>
                    <MDBox display="flex" justifyContent="center" mt={1}>
                      <svg width="160" height="90">
                        <path
                          d="M20 80 A60 60 0 0 1 140 80"
                          fill="none"
                          stroke="#e0e0e0"
                          strokeWidth="12"
                          strokeLinecap="round"
                        />
                        <path
                          d="M20 80 A60 60 0 0 1 140 80"
                          fill="none"
                          stroke="#4caf50"
                          strokeWidth="12"
                          strokeLinecap="round"
                          strokeDasharray="189"
                          strokeDashoffset={189 - (healthScore / 100) * 189}
                        />
                      </svg>
                    </MDBox>
                    <MDTypography variant="h3" fontWeight="bold" mt={-1}>
                      {healthScore}
                    </MDTypography>
                    <MDBox display="flex" justifyContent="space-between" px={3} mt={-1}>
                      <MDTypography variant="caption">Low</MDTypography>
                      <MDTypography variant="caption">High</MDTypography>
                    </MDBox>
                  </MDBox>
                </Card>
              </MDBox>
            </MDBox>
          </Grid>

          {/* ─── COLOR UNIFORMITY ─────────────────────────────────────────── */}
          <Grid item xs={12} md={6} lg={3}>
            <MDBox sx={getFlipWrapperSx(1)}>
              <MDBox className="flip-inner">
                <Card sx={{ height: "100%" }}>
                  <MDBox p={2} textAlign="center">
                    <MDTypography variant="subtitle2" color="text">
                      Average Color Uniformity
                    </MDTypography>
                    <MDBox display="flex" justifyContent="center" mt={1}>
                      <svg width="170" height="140" viewBox="0 0 170 140">
                        <defs>
                          <linearGradient id="colorUniformityGradient">
                            <stop offset="0%" stopColor="#ff7043" />
                            <stop offset="40%" stopColor="#ffb74d" />
                            <stop offset="70%" stopColor="#66bb6a" />
                            <stop offset="100%" stopColor="#26a69a" />
                          </linearGradient>
                        </defs>
                        <circle
                          cx="85"
                          cy="70"
                          r="50"
                          fill="none"
                          stroke="#e0e0e0"
                          strokeWidth="12"
                        />
                        <circle
                          cx="85"
                          cy="70"
                          r="50"
                          fill="none"
                          stroke="url(#colorUniformityGradient)"
                          strokeWidth="12"
                          strokeDasharray="314"
                          strokeDashoffset={314 - (colorUniformity / 100) * 314}
                          transform="rotate(-90 85 70)"
                        />
                      </svg>
                    </MDBox>
                    <MDTypography variant="h3" fontWeight="bold" mt={-2}>
                      {colorUniformity}%
                    </MDTypography>
                  </MDBox>
                </Card>
              </MDBox>
            </MDBox>
          </Grid>

          {/* ─── CHLOROSIS ────────────────────────────────────────────────── */}
          <Grid item xs={12} md={6} lg={3}>
            <MDBox sx={getFlipWrapperSx(2)}>
              <MDBox className="flip-inner">
                <Card sx={{ height: "100%" }}>
                  <MDBox p={2} textAlign="center">
                    <MDTypography variant="subtitle2">Chlorosis</MDTypography>
                    <MDTypography variant="caption" color="text">
                      Yellow-stressed leaf area
                    </MDTypography>
                    <MDBox display="flex" justifyContent="center" mt={1}>
                      <svg width="170" height="110">
                        <defs>
                          <linearGradient id="chloroGrad">
                            <stop offset="0%" stopColor="#fdd835" />
                            <stop offset="100%" stopColor="#f9a825" />
                          </linearGradient>
                        </defs>
                        <path
                          d="M20 90 A65 65 0 0 1 150 90"
                          fill="none"
                          stroke="#eee"
                          strokeWidth="14"
                          strokeLinecap="round"
                        />
                        <path
                          d="M20 90 A65 65 0 0 1 150 90"
                          fill="none"
                          stroke="url(#chloroGrad)"
                          strokeWidth="14"
                          strokeLinecap="round"
                          strokeDasharray="204"
                          strokeDashoffset={204 - (chlorosis / 100) * 204}
                        />
                      </svg>
                    </MDBox>
                    <MDTypography variant="h4" fontWeight="bold">
                      {chlorosis}%
                    </MDTypography>
                  </MDBox>
                </Card>
              </MDBox>
            </MDBox>
          </Grid>

          {/* ─── STRESS DISTRIBUTION ──────────────────────────────────────── */}
          <Grid item xs={12} md={6} lg={4}>
            <MDBox sx={getFlipWrapperSx(3)}>
              <MDBox className="flip-inner">
                <Card sx={{ height: "100%" }}>
                  <MDBox p={2} height="100%">
                    <MDTypography variant="subtitle2">Stress Distribution</MDTypography>
                    <MDTypography variant="caption" color="text">
                      Trends
                    </MDTypography>
                    <MDBox display="flex" justifyContent="center" mt={1}>
                      <svg width="260" height="140">
                        {stressDays.map((day, index) => (
                          <text
                            key={`day-${day}`}
                            x={30 + index * 40}
                            y={135}
                            fontSize="10"
                            fill="#666"
                            textAnchor="middle"
                          >
                            {day}
                          </text>
                        ))}
                        {stressBars.map(({ id, levels }, idx) => {
                          const x = 20 + idx * 40;
                          const [l1, l2, l3] = levels;
                          return (
                            <g key={id}>
                              <rect
                                x={x}
                                y={80 - l1}
                                width={30}
                                height={l1}
                                fill="#d7ead5"
                                rx={4}
                              />
                              <rect x={x} y={80 - l1 - l2} width={30} height={l2} fill="#b6dcb0" />
                              <rect
                                x={x}
                                y={80 - l1 - l2 - l3}
                                width={30}
                                height={l3}
                                fill="#6ab56a"
                              />
                            </g>
                          );
                        })}
                      </svg>
                    </MDBox>
                  </MDBox>
                </Card>
              </MDBox>
            </MDBox>
          </Grid>

          {/* ─── LEAF AREA ────────────────────────────────────────────────── */}
          <Grid item xs={12} md={3} lg={2}>
            <MDBox sx={getFlipWrapperSx(4)}>
              <MDBox className="flip-inner">
                <Card sx={{ height: "100%" }}>
                  <MDBox p={2} textAlign="center">
                    <Icon sx={{ color: "success.main", fontSize: 32 }}>eco</Icon>
                    <MDTypography variant="h4" fontWeight="bold">
                      {leafArea}
                    </MDTypography>
                    <MDTypography variant="caption" color="text">
                      px²
                    </MDTypography>
                    <MDTypography variant="caption" color="text">
                      {" "}
                      Leaf Area
                    </MDTypography>
                  </MDBox>
                </Card>
              </MDBox>
            </MDBox>
          </Grid>

          {/* ─── VIGOR ────────────────────────────────────────────────────── */}
          <Grid item xs={12} md={6} lg={4}>
            <MDBox sx={getFlipWrapperSx(5)}>
              <MDBox className="flip-inner">
                <Card sx={{ height: "100%" }}>
                  <MDBox p={2} textAlign="center">
                    <MDTypography variant="subtitle2">Vigor</MDTypography>
                    <Icon sx={{ color: "#26c6da", fontSize: 26 }}>bolt</Icon>
                    <MDBox display="flex" justifyContent="center" mt={1}>
                      <svg width="170" height="110">
                        <defs>
                          <linearGradient id="vigorGrad">
                            <stop offset="0%" stopColor="#c6ff8e" />
                            <stop offset="100%" stopColor="#26c6da" />
                          </linearGradient>
                        </defs>
                        <path
                          d="M20 90 A65 65 0 0 1 150 90"
                          fill="none"
                          stroke="#e5e5e5"
                          strokeWidth="14"
                          strokeLinecap="round"
                        />
                        <path
                          d="M20 90 A65 65 0 0 1 150 90"
                          fill="none"
                          stroke="url(#vigorGrad)"
                          strokeWidth="14"
                          strokeLinecap="round"
                          strokeDasharray="204"
                          strokeDashoffset={204 - (vigor / 100) * 204}
                        />
                      </svg>
                    </MDBox>
                    <MDTypography variant="h4" fontWeight="bold">
                      {vigor}%
                    </MDTypography>
                  </MDBox>
                </Card>
              </MDBox>
            </MDBox>
          </Grid>

          {/* ─── TEXTURE ENTROPY ──────────────────────────────────────────── */}
          <Grid item xs={12} md={6} lg={4}>
            <MDBox sx={getFlipWrapperSx(6)}>
              <MDBox className="flip-inner">
                <Card sx={{ height: "100%" }}>
                  <MDBox p={2}>
                    <MDTypography variant="subtitle2" textAlign="center">
                      Texture Entropy
                    </MDTypography>
                    <MDBox display="flex" justifyContent="center" mb={0.5}>
                      <svg width="200" height="25">
                        {textureBarValues.map((v) => (
                          <rect
                            key={`bar-${v}`}
                            x={v * 100}
                            width="22"
                            height="25"
                            fill={`rgba(0,0,0,${v})`}
                          />
                        ))}
                      </svg>
                    </MDBox>
                    <MDBox display="flex" justifyContent="space-between" px={1}>
                      <MDTypography variant="caption">Uniform</MDTypography>
                      <MDTypography variant="caption">Complex</MDTypography>
                    </MDBox>
                    <MDBox position="relative" width="100%" mt={1}>
                      <MDBox sx={{ width: "100%", height: "3px", backgroundColor: "#e0e0e0" }} />
                      <MDBox
                        sx={{
                          position: "absolute",
                          top: "-6px",
                          left: `${textureEntropy * 100}%`,
                          transform: "translateX(-50%)",
                        }}
                      >
                        <svg width="14" height="10">
                          <polygon points="7,0 14,10 0,10" fill="#42a5f5" />
                        </svg>
                      </MDBox>
                      <MDBox display="flex" justifyContent="space-between">
                        <MDTypography variant="caption">0</MDTypography>
                        <MDTypography variant="caption">{textureEntropy}</MDTypography>
                      </MDBox>
                    </MDBox>
                  </MDBox>
                </Card>
              </MDBox>
            </MDBox>
          </Grid>

          {/* ─── CHLOROPHYLL LEVEL ────────────────────────────────────────── */}
          <Grid item xs={12} md={4} lg={3}>
            <MDBox sx={getFlipWrapperSx(7)}>
              <MDBox className="flip-inner">
                <Card sx={{ height: "100%" }}>
                  <MDBox p={2} textAlign="center">
                    <MDBox display="flex" justifyContent="center" mt={1}>
                      <svg width="120" height="70">
                        <path
                          d="M10 60 A50 50 0 0 1 110 60"
                          fill="none"
                          stroke="#e0e0e0"
                          strokeWidth="8"
                          strokeLinecap="round"
                        />
                        <path
                          d="M10 60 A50 50 0 0 1 110 60"
                          fill="none"
                          stroke="#4caf50"
                          strokeWidth="8"
                          strokeLinecap="round"
                        />
                        <line
                          x1="60"
                          y1="60"
                          x2={60 + 40 * Math.cos(Math.PI * (1 - chlorophyll))}
                          y2={60 - 40 * Math.sin(Math.PI * (1 - chlorophyll))}
                          stroke="#4caf50"
                          strokeWidth="5"
                          strokeLinecap="round"
                        />
                        <circle cx="60" cy="60" r="5" fill="#4caf50" />
                      </svg>
                    </MDBox>
                    <MDTypography variant="h4" fontWeight="bold">
                      {chlorophyll}
                    </MDTypography>
                    <MDTypography variant="subtitle2">Chlorophyll Level</MDTypography>
                  </MDBox>
                </Card>
              </MDBox>
            </MDBox>
          </Grid>

          {/* ─── ASPECT RATIO ─────────────────────────────────────────────── */}
          <Grid item xs={12} md={4} lg={2}>
            <MDBox sx={getFlipWrapperSx(8)}>
              <MDBox className="flip-inner">
                <Card sx={{ height: "100%" }}>
                  <MDBox p={2} textAlign="center">
                    <MDTypography variant="subtitle2" textTransform="uppercase">
                      Aspect Ratio
                    </MDTypography>
                    <MDBox display="flex" justifyContent="center">
                      <svg width="120" height="70">
                        <rect
                          x="25"
                          y="15"
                          width="70"
                          height="40"
                          fill="none"
                          stroke="#bdbdbd"
                          strokeWidth="2"
                        />
                        <text x="60" y="12" fontSize="10" fill="#757575" textAnchor="middle">
                          Width
                        </text>
                        <text
                          x="15"
                          y="40"
                          fontSize="10"
                          fill="#757575"
                          textAnchor="middle"
                          transform="rotate(-90 15 40)"
                        >
                          Length
                        </text>
                      </svg>
                    </MDBox>
                    <MDTypography variant="h4" fontWeight="bold">
                      {aspectRatio}
                    </MDTypography>
                  </MDBox>
                </Card>
              </MDBox>
            </MDBox>
          </Grid>

          {/* ─── SOLIDITY ─────────────────────────────────────────────────── */}
          <Grid item xs={12} md={4} lg={3}>
            <MDBox sx={getFlipWrapperSx(9)}>
              <MDBox className="flip-inner">
                <Card sx={{ height: "100%" }}>
                  <MDBox p={2} textAlign="center">
                    <MDTypography variant="subtitle2">Solidity</MDTypography>
                    <MDTypography variant="caption">A / Convex Hull area</MDTypography>
                    <MDBox display="flex" justifyContent="center">
                      <svg width="90" height="90">
                        <polygon
                          points="50,10 85,30 85,70 50,90 15,70 15,30"
                          fill="none"
                          stroke="#9e9e9e"
                          strokeWidth="2"
                        />
                        <path
                          d="M50 32 C42 32,32 40,32 52 C32 66,43 76,50 80 C57 76,68 66,68 52 C68 40,58 32,50 32 Z"
                          fill="#4b6f58"
                        />
                      </svg>
                    </MDBox>
                    <MDTypography variant="h4" fontWeight="bold">
                      {solidity}
                    </MDTypography>
                  </MDBox>
                </Card>
              </MDBox>
            </MDBox>
          </Grid>

          {/* ─── HEALTH TREND ─────────────────────────────────────────────── */}
          <Grid item xs={12} md={8}>
            <MDBox sx={getFlipWrapperSx(10)}>
              <MDBox className="flip-inner">
                <Card sx={{ height: "100%" }}>
                  <MDBox p={2}>
                    <DefaultLineChart
                      icon={{ color: "success", component: "show_chart" }}
                      title="Plant Health"
                      description="Last updated 1 hour ago"
                      chart={healthTrend}
                    />
                  </MDBox>
                </Card>
              </MDBox>
            </MDBox>
          </Grid>

          {/* ─── WEATHER CARD ─────────────────────────────────────────────── */}
          <Grid item xs={12} md={4}>
            <RecommendationWeatherCard temperature={weatherTemp} />
          </Grid>
        </Grid>
      </MDBox>
      <Footer />
    </DashboardLayout>
  );
}

export default SinglePlantAnalysis;
