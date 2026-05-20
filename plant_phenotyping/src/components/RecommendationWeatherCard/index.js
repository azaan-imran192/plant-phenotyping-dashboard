/* eslint-disable react/prop-types */
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import Card from "@mui/material/Card";

function RecommendationWeatherCard({ temperature }) {
  const weeklyTemps = [
    { day: "Mon", temp: 24 },
    { day: "Tue", temp: 27 },
    { day: "Wed", temp: 28 },
    { day: "Thu", temp: 28 },
    { day: "Fri", temp: 28 },
    { day: "Sat", temp: 26 },
    { day: "Sun", temp: 23 },
  ];

  return (
    <Card>
      <MDBox p={2}>
        <MDTypography variant="subtitle1" fontWeight="bold">
          Recommendation
        </MDTypography>
        <MDTypography variant="body2" mt={0.5} mb={3}>
          Increase watering frequency slightly.
        </MDTypography>

        <MDTypography variant="subtitle1" fontWeight="bold">
          Weather
        </MDTypography>

        <MDBox display="flex" alignItems="center" mt={1} mb={2}>
          <MDTypography variant="h4" mr={1}>
            ☀️
          </MDTypography>
          <MDTypography variant="h4" fontWeight="medium">
            {temperature}°
          </MDTypography>
        </MDBox>

        {/* WEEKLY TEMPS */}
        <MDBox display="flex" justifyContent="space-between">
          {weeklyTemps.map((item) => (
            <MDBox key={item.day} textAlign="center" width="44px">
              <MDTypography variant="caption" fontWeight="medium" color="text">
                {item.day}
              </MDTypography>
              <MDTypography variant="body2" fontWeight="bold">
                {item.temp}°
              </MDTypography>
            </MDBox>
          ))}
        </MDBox>
      </MDBox>
    </Card>
  );
}

export default RecommendationWeatherCard;
