// @mui material components
import Grid from "@mui/material/Grid";
import { styled } from "@mui/material/styles";

// Otis Admin PRO React components
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";

// Otis Admin PRO React example components
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import Footer from "examples/Footer";

// Import images
import plantImage from "assets/images/plant.png";
import leafImage from "assets/images/leaf.png";
import flowDiagram from "assets/images/flow.png";

// Define the styled components for the circular container with floating effect
// eslint-disable-next-line no-empty-pattern
const CircularContainer = styled(MDBox)(({}) => ({
  position: "relative",
  width: "100%",
  paddingBottom: "100%", // Creates a perfect circle
  borderRadius: "50%",
  overflow: "hidden",
  boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
  animation: "float 4s ease-in-out infinite",
  "@keyframes float": {
    "0%": { transform: "translateY(0px)" },
    "50%": { transform: "translateY(-20px)" },
    "100%": { transform: "translateY(0px)" },
  },
}));

// eslint-disable-next-line no-empty-pattern
const GradientTypography = styled(MDTypography)(({}) => ({
  color: "#2aec9d", // Fallback color
  background:
    "linear-gradient(90deg, #2aec9d 0%, #42eea1 15%, #4befa2 30%, #84f5ab 45%, #a1f8af 60%, #b4fab2 75%, #c0fbb4 90%, rgba(192, 251, 180, 0.2) 100%)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
  display: "inline-block",
}));

// Styled components for the transitioning images
const PlantImage = styled("img")({
  position: "absolute",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  objectFit: "cover",
  animation: "imageTransition 8s infinite",
  "@keyframes imageTransition": {
    "0%": { opacity: 1 },
    "45%": { opacity: 1 },
    "50%": { opacity: 0 },
    "95%": { opacity: 0 },
    "100%": { opacity: 1 },
  },
});

const LeafImage = styled("img")({
  position: "absolute",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  objectFit: "cover",
  animation: "reverseImageTransition 8s infinite",
  "@keyframes reverseImageTransition": {
    "0%": { opacity: 0 },
    "45%": { opacity: 0 },
    "50%": { opacity: 1 },
    "95%": { opacity: 1 },
    "100%": { opacity: 0 },
  },
});

const FlowDiagramContainer = styled(MDBox)({
  marginTop: "2rem",
  width: "100%",
  overflow: "hidden",
  borderRadius: "0.75rem",
  boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
});

const FlowImage = styled("img")({
  width: "100%",
  display: "block",
});

function Home() {
  return (
    <DashboardLayout>
      <DashboardNavbar />
      <MDBox py={8} my={3}>
        {/* Hero Section */}
        <Grid container spacing={3} alignItems="center">
          {/* Left side - Text */}
          <Grid item xs={12} md={6}>
            <MDBox p={3} textAlign={{ xs: "center", md: "left" }}>
              <MDTypography variant="h1" fontWeight="bold" color="dark" mb={1}>
                Plant Phenotyping
              </MDTypography>
              <GradientTypography variant="h1" fontWeight="bold" mb={3}>
                Simpler
              </GradientTypography>
              <MDTypography variant="body1" color="text" mb={4}>
                Take or upload a picture to segment plant leaves, and determine plant health
                metrics.
              </MDTypography>
            </MDBox>
          </Grid>
          {/* Right side - Image */}
          <Grid item xs={12} md={6}>
            <MDBox px={3} display="flex" justifyContent="center">
              <MDBox
                sx={{ width: { xs: "80%", sm: "70%", md: "100%", lg: "90%" }, maxWidth: "500px" }}
              >
                <CircularContainer>
                  <PlantImage src={plantImage} alt="Plant illustration" />
                  <LeafImage src={leafImage} alt="Leaf illustration" />
                </CircularContainer>
              </MDBox>
            </MDBox>
          </Grid>
        </Grid>

        {/* Flow Diagram Section */}
        <Grid container mt={8} justifyContent="center">
          <Grid item xs={12} md={8} lg={6}>
            <MDBox px={3}>
              <MDTypography variant="h4" fontWeight="medium" color="dark" mb={3}>
                Process Flow
              </MDTypography>
              <FlowDiagramContainer>
                <FlowImage src={flowDiagram} alt="Process flow diagram" />
              </FlowDiagramContainer>
            </MDBox>
          </Grid>
        </Grid>

        {/* Features Section - In white container */}
        <MDBox mt={6} mx={3}>
          <MDBox bgcolor="white" borderRadius="lg" boxShadow="0 2px 12px rgba(0,0,0,0.05)" p={3}>
            <Grid container>
              <Grid item xs={12}>
                <MDBox textAlign="center" mb={2}>
                  <MDTypography variant="h3" fontWeight="bold" color="dark">
                    Calculating Health Metrics Using Just a Picture
                  </MDTypography>
                </MDBox>
              </Grid>
              <Grid container spacing={2} mt={1}>
                <Grid item xs={12} md={6}>
                  <MDBox>
                    <MDTypography variant="h5" fontWeight="bold" mb={0.5}>
                      Early Disease Detection
                    </MDTypography>
                    <MDTypography variant="body2" color="text" mb={2}>
                      Identify issues before they spread and save your crops in time.
                    </MDTypography>
                  </MDBox>
                </Grid>
                <Grid item xs={12} md={6}>
                  <MDBox>
                    <MDTypography variant="h5" fontWeight="bold" mb={0.5}>
                      Fastest, Most Accurate
                    </MDTypography>
                    <MDTypography variant="body2" color="text">
                      Industry-leading speed and precision for real-time decision-making.
                    </MDTypography>
                  </MDBox>
                </Grid>
              </Grid>
            </Grid>
          </MDBox>
        </MDBox>
      </MDBox>
      <Footer />
    </DashboardLayout>
  );
}

export default Home;
