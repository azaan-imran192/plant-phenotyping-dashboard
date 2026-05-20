/**
=========================================================
* Otis Admin PRO - v2.0.2
=========================================================

* Product Page: https://material-ui.com/store/items/otis-admin-pro-material-dashboard-react/
* Copyright 2024 Creative Tim (https://www.creative-tim.com)

Coded by www.creative-tim.com

 =========================================================

* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
*/

// @mui material components
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";

// Otis Admin PRO React components
import MDBox from "components/MDBox";

// Otis Admin PRO React example components
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import Footer from "examples/Footer";
import VerticalBarChart from "examples/Charts/BarCharts/VerticalBarChart";
import HorizontalBarChart from "examples/Charts/BarCharts/HorizontalBarChart";
import MixedChart from "examples/Charts/MixedChart";
import BubbleChart from "examples/Charts/BubbleChart";
import RadarChart from "examples/Charts/RadarChart";
import PolarChart from "examples/Charts/PolarChart";

// Data
import verticalBarChartData from "layouts/pages/charts/data/verticalBarChartData";
import horizontalBarChartData from "layouts/pages/charts/data/horizontalBarChartData";
import mixedChartData from "layouts/pages/charts/data/mixedChartData";
import bubbleChartData from "layouts/pages/charts/data/bubbleChartData";
import radarChartData from "layouts/pages/charts/data/radarChartData";
import polarChartData from "layouts/pages/charts/data/polarChartData";

// Import image
import plantImage from "../singlePlant/assets/lumsimage1.jpeg";

function MultiImageAnaylisis() {
  return (
    <DashboardLayout>
      <DashboardNavbar />
      <MDBox my={3}>
        <MDBox mb={3}>
          <Grid container spacing={1} justifyContent="center">
            <Grid item xs={12} md={3}>
              <Card
                sx={{
                  boxShadow: "none",
                  borderRadius: 0,
                  backgroundColor: "#f5f5f5",
                  overflow: "hidden",
                  transition: "transform 0.3s, box-shadow 0.3s",
                  "&:hover": {
                    transform: "scale(1.05)",
                    boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
                    zIndex: 2,
                  },
                }}
              >
                <CardMedia
                  component="img"
                  image={plantImage}
                  alt="Tomato Plant"
                  sx={{ width: "100%", height: 200, objectFit: "cover" }}
                />
              </Card>
            </Grid>
            <Grid item xs={12} md={3}>
              <Card
                sx={{
                  boxShadow: "none",
                  borderRadius: 0,
                  backgroundColor: "#f5f5f5",
                  overflow: "hidden",
                  transition: "transform 0.3s, box-shadow 0.3s",
                  "&:hover": {
                    transform: "scale(1.05)",
                    boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
                    zIndex: 2,
                  },
                }}
              >
                <CardMedia
                  component="img"
                  image={plantImage}
                  alt="Basil Plant"
                  sx={{ width: "100%", height: 200, objectFit: "cover" }}
                />
              </Card>
            </Grid>
            <Grid item xs={12} md={3}>
              <Card
                sx={{
                  boxShadow: "none",
                  borderRadius: 0,
                  backgroundColor: "#f5f5f5",
                  overflow: "hidden",
                  transition: "transform 0.3s, box-shadow 0.3s",
                  "&:hover": {
                    transform: "scale(1.05)",
                    boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
                    zIndex: 2,
                  },
                }}
              >
                <CardMedia
                  component="img"
                  image={plantImage}
                  alt="Lettuce Plant"
                  sx={{ width: "100%", height: 200, objectFit: "cover" }}
                />
              </Card>
            </Grid>
          </Grid>
        </MDBox>
        <MDBox mb={3}>
          <Grid container spacing={1} justifyContent="center">
            <Grid item xs={12} md={3}>
              <Card
                sx={{
                  boxShadow: "none",
                  borderRadius: 0,
                  backgroundColor: "#f5f5f5",
                  overflow: "hidden",
                  transition: "transform 0.3s, box-shadow 0.3s",
                  "&:hover": {
                    transform: "scale(1.05)",
                    boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
                    zIndex: 2,
                  },
                }}
              >
                <CardMedia
                  component="img"
                  image={plantImage}
                  alt="Pepper Plant"
                  sx={{ width: "100%", height: 200, objectFit: "cover" }}
                />
              </Card>
            </Grid>
            <Grid item xs={12} md={3}>
              <Card
                sx={{
                  boxShadow: "none",
                  borderRadius: 0,
                  backgroundColor: "#f5f5f5",
                  overflow: "hidden",
                  transition: "transform 0.3s, box-shadow 0.3s",
                  "&:hover": {
                    transform: "scale(1.05)",
                    boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
                    zIndex: 2,
                  },
                }}
              >
                <CardMedia
                  component="img"
                  image={plantImage}
                  alt="Strawberry Plant"
                  sx={{ width: "100%", height: 200, objectFit: "cover" }}
                />
              </Card>
            </Grid>
            <Grid item xs={12} md={3}>
              <Card
                sx={{
                  boxShadow: "none",
                  borderRadius: 0,
                  backgroundColor: "#f5f5f5",
                  overflow: "hidden",
                  transition: "transform 0.3s, box-shadow 0.3s",
                  "&:hover": {
                    transform: "scale(1.05)",
                    boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
                    zIndex: 2,
                  },
                }}
              >
                <CardMedia
                  component="img"
                  image={plantImage}
                  alt="Spinach Plant"
                  sx={{ width: "100%", height: 200, objectFit: "cover" }}
                />
              </Card>
            </Grid>
          </Grid>
        </MDBox>
        <MDBox mb={3}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <RadarChart
                icon={{ color: "warning", component: "data_saver_on" }}
                title="Radar chart"
                description="Sciences score"
                chart={radarChartData}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <PolarChart
                icon={{ color: "warning", component: "scatter_plot" }}
                title="Polar chart"
                description="Analytics Insights"
                chart={polarChartData}
              />
            </Grid>
          </Grid>
        </MDBox>
        <MDBox mb={6}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <MixedChart
                icon={{ color: "primary", component: "auto_graph" }}
                title="Mixed chart"
                description="Analytics Insights"
                height="19.75rem"
                chart={mixedChartData}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <BubbleChart
                icon={{ color: "primary", component: "multiline_chart" }}
                title="Bubble chart"
                description="Users divided by regions"
                chart={bubbleChartData}
              />
            </Grid>
          </Grid>
        </MDBox>
        <MDBox mb={6}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <VerticalBarChart
                icon={{ color: "dark", component: "leaderboard" }}
                title="Bar chart"
                description="Sales related to age average"
                chart={verticalBarChartData}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <HorizontalBarChart
                icon={{ color: "dark", component: "splitscreen" }}
                title="Bar chart horizontal"
                description="Sales related to age average"
                chart={horizontalBarChartData}
              />
            </Grid>
          </Grid>
        </MDBox>
      </MDBox>
      <Footer />
    </DashboardLayout>
  );
}

export default MultiImageAnaylisis;
