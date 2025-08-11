import React, { useEffect, useState } from "react";
import { CircularProgress, Box } from "@mui/material";
import StagePieChartPage from "../visuals/contractorPie";
import RemarksSummaryPage from "../visuals/remarksBar";
import { SysNavigation } from "../components/sysNavigation";
import TopContractorsRemarksPage from "../visuals/highestRemarker";
import ContractorsRegistrationLineChart from "../visuals/dailyConChart";
const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;

export default function Dashboard() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${backendUrl}/contractors/stage-distribution`)
      .then(res => res.json())
      .then(resData => {
        // Just checking data but not used here in this Dashboard
        if (!Array.isArray(resData.data)) {
          console.error("Unexpected API response:", resData);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching data:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <Box
        sx={{
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <>
      <SysNavigation />
      <Box
        sx={{
          mt: 9,
          mb:4,
          px: 2,
          display: "flex",
          flexWrap: "wrap",
          gap: 3,
          justifyContent: "center",
        }}
      >
        {[RemarksSummaryPage, StagePieChartPage, TopContractorsRemarksPage, ContractorsRegistrationLineChart].map(
          (Component, idx) => (
            <Box
              key={idx}
              sx={{
                width: 'calc(50% - 12px)', // 2 per row minus half the gap
                minWidth: 300,             // optional: prevent too narrow on small screens
                minHeight: 450,               // fixed height
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Component />
            </Box>
          )
        )}
      </Box>
    </>
  );
}
