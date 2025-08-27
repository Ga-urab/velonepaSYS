import React, { useEffect, useState } from "react";
import { Card, CardContent, Typography, CircularProgress, Table, TableBody, TableCell, TableHead, TableRow } from "@mui/material";

const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;

export default function TopVehiclesByRevenue() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${backendUrl}/ridereport/leaderboard/vehicles/revenue`)
      .then(res => res.json())
      .then(setData)
      .catch(err => console.error("Error:", err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <CircularProgress />;

  return (
    <Card sx={{ minWidth: 600, margin: "auto", mt: 5 }}>
      <CardContent>
        <Typography variant="h5" gutterBottom>Top Vehicles by Revenue</Typography>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Vehicle</TableCell>
              <TableCell>Revenue</TableCell>
              <TableCell>Rides</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map((row, i) => (
              <TableRow key={i}>
                <TableCell>{row._id}</TableCell>
                <TableCell>${row.totalRevenue.toFixed(2)}</TableCell>
                <TableCell>{row.rideCount}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
