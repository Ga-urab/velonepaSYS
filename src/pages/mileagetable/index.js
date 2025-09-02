import { useState, useEffect } from "react";
import {
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, Typography,
  Collapse, IconButton, CircularProgress
} from "@mui/material";
import { KeyboardArrowDown, KeyboardArrowUp } from "@mui/icons-material";
const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;

export default function TopDriversPage() {
  const [data, setData] = useState([]);
  const [openDay, setOpenDay] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch(`${backendUrl}/ridereport/charts/earning-per-km-goal-bonus`); 
        const json = await res.json();
        setData(json);
      } catch (err) {
        console.error("Error fetching drivers:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const handleToggle = (index) => {
    setOpenDay(openDay === index ? null : index);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <CircularProgress />
      </div>
    );
  }

  return (
    <TableContainer component={Paper} sx={{ mt: 3, p: 2 }}>
      <Typography variant="h5" sx={{ mb: 2, fontWeight: "bold" }}>
        Top Drivers Earnings Per KM
      </Typography>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell sx={{ fontWeight: "bold" }}>Day</TableCell>
            <TableCell sx={{ fontWeight: "bold" }}>Drivers Count</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((dayData, index) => (
            <>
              {/* Main Row */}
              <TableRow key={index}>
                <TableCell>
                  <IconButton size="small" onClick={() => handleToggle(index)}>
                    {openDay === index ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
                  </IconButton>
                  <Typography variant="body1" component="span" sx={{ ml: 1 }}>
                    {dayData.day}
                  </Typography>
                </TableCell>
                <TableCell>{dayData.topDrivers.length}</TableCell>
              </TableRow>

              {/* Expandable Sub-Table */}
              <TableRow>
                <TableCell colSpan={2} sx={{ p: 0 }}>
                  <Collapse in={openDay === index} timeout="auto" unmountOnExit>
                    <Table size="small">
                      <TableHead>
                        <TableRow>
                          <TableCell>Driver ID</TableCell>
                          <TableCell>Total Mileage</TableCell>
                          <TableCell>Total Earning</TableCell>
                          <TableCell>Earning per KM</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {dayData.topDrivers.map((driver, i) => (
                          <TableRow key={i}>
                            <TableCell>{driver.driverId}</TableCell>
                            <TableCell>{driver.totalMileage}</TableCell>
                            <TableCell>{driver.totalEarning}</TableCell>
                            <TableCell>
                              {driver.earningPerKm.toFixed(2)}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </Collapse>
                </TableCell>
              </TableRow>
            </>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
