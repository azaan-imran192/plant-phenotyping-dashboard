import PropTypes from "prop-types";
import MDBox from "components/MDBox";
import MDButton from "components/MDButton";

function TimeRangeSelector({ selected, onChange }) {
  return (
    <MDBox display="flex" gap={1}>
      <MDButton variant={selected === 7 ? "contained" : "outlined"} onClick={() => onChange(7)}>
        Last 7 Days
      </MDButton>

      <MDButton variant={selected === 30 ? "contained" : "outlined"} onClick={() => onChange(30)}>
        Last 30 Days
      </MDButton>

      <MDButton variant={selected === 90 ? "contained" : "outlined"} onClick={() => onChange(90)}>
        Last 90 Days
      </MDButton>
    </MDBox>
  );
}

TimeRangeSelector.propTypes = {
  selected: PropTypes.number.isRequired,
  onChange: PropTypes.func.isRequired,
};

export default TimeRangeSelector;
