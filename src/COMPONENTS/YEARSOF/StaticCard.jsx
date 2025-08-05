import React from "react";
import { Box, Grid, Typography, Card } from "@mui/material";

const statsData = [
  { value: "12", label: "Year of", highlight: "Experience" },
  { value: "250", label: "Projects", highlight: "Completed" },
  { value: "680", label: "Satisfied", highlight: "Happy Child" },
  { value: "18", label: "Awards", highlight: "Won Received" },
];

const StatsCard = () => {
  return (
    <Box sx={{ width: "100%", margin: "auto", padding: "2rem 0" }}>
      <Grid container spacing={{ xs: 6, sm: 2, md: 0 }} columns={12}>
        {statsData.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: "1.5rem",
                backgroundColor: "transparent",
                border: "1px solid rgba(255, 255, 255, 0.3)",
                borderRadius: "0px",
                color: "white",
                textAlign: "center",
                height: "100%",
              }}
            >
              {/* Number with + sign */}
              <Typography
                variant="h3"
                fontWeight="bold"
                sx={{ color: "rgba(30, 193, 100, 1)" }}
              >
                <span style={{ color: "red", marginRight: "4px" }}>+</span>
                {stat.value}
              </Typography>

              {/* Label with highlighted part */}
              <Typography variant="h6">
                {stat.label}{" "}
                <span style={{ color: "rgba(30, 193, 100, 1)", fontWeight: "bold" }}>
                  {stat.highlight}
                </span>
              </Typography>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default StatsCard;
