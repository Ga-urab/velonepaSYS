import { useState } from "react";
import {
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, Typography, Collapse, IconButton
} from "@mui/material";
import { KeyboardArrowDown, KeyboardArrowUp } from "@mui/icons-material";

export default function TopDriversTable({ data }) {
  const [openDay, setOpenDay] = useState(null);

  const handleToggle = (index) => {
    setOpenDay(openDay === index ? null : index);
  };

  return (
    <TableContainer component={Paper} sx={{ mt: 3 }}>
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
