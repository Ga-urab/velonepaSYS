import React, { useEffect, useState } from "react";
import { CircularProgress, Box } from "@mui/material";
import StagePieChartPage from "../visuals/contractorPie";
import RemarksSummaryPage from "../visuals/remarksBar";
import { SysNavigation } from "../components/sysNavigation";
import TopContractorsRemarksPage from "../visuals/highestRemarker";
import ContractorsRegistrationLineChart from "../visuals/dailyConChart";

// RideReports charts
import RidesPerDriverChart from "../visuals/ridesPerDriver";
import RevenuePerDriverChart from "../visuals/revenuePerDriver";
import RidesPerVehicleChart from "../visuals/riderPerVehicle";
import AverageFarePerDayChart from "../visuals/avgFarePerDay";
import TopDriversByRidesChart from "../visuals/topDriversbyRide";
import TopDriversByRevenueChart from "../visuals/topDriversByRevenue";
import TopVehiclesByRidesChart from "../visuals/topVehiclesbyRides";
import TopVehiclesByRevenueChart from "../visuals/topVehiclesByRevenue";

const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;

export default function Dashboard() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${backendUrl}/contractors/stage-distribution`)
      .then(res => res.json())
      .then(() => setLoading(false))
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <Box sx={{ height: "100vh", display: "flex", justifyContent: "center", alignItems: "center" }}>
        <CircularProgress />
      </Box>
    );
  }

  const charts = [
    RemarksSummaryPage,
    StagePieChartPage,
    TopContractorsRemarksPage,
    ContractorsRegistrationLineChart,
    RidesPerDriverChart,
    RevenuePerDriverChart,
    // RidesPerVehicleChart,
    AverageFarePerDayChart,
   // TopDriversByRidesChart,
    TopDriversByRevenueChart,
    TopVehiclesByRidesChart,
    // TopVehiclesByRevenueChart,
  ];

  return (
    <>
      <SysNavigation />
      <Box
        sx={{
          mt: 9,
          mb: 4,
          px: 2,
          display: "flex",
          flexWrap: "wrap",
          gap: 3,
          justifyContent: "center",
        }}
      >
        {charts.map((Component, idx) => (
          <Box
            key={idx}
            sx={{
              width: "calc(50% - 12px)", 
              minWidth: 300,
              minHeight: 450,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Component />
          </Box>
        ))}
      </Box>
    </>
  );
}
