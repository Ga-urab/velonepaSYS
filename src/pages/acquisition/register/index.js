// pages/scouts.js
import { useState, useEffect } from "react";
import { useRouter } from "next/router";

import {
  Container,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Grid,
  ArrowBack
} from "@mui/material";
const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;

export default function ScoutsPage() {
    const router = useRouter();
  
  const [scouts, setScouts] = useState([]);
  const [form, setForm] = useState({
    scoutId: "",
    fullName: "",
    phoneNumber: "",
    email: "",
  });

  // Fetch scouts from backend
  const fetchScouts = async () => {
    try {
      const res = await fetch(`${backendUrl}/recruitment/scouts`); // adjust API URL if needed
      const data = await res.json();
      setScouts(data);
    } catch (err) {
      console.error("Error fetching scouts", err);
    }
  };

  useEffect(() => {
    fetchScouts();
  }, []);

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await fetch(`${backendUrl}/recruitment/scout`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setForm({ scoutId: "", fullName: "", phoneNumber: "", email: "" });
      fetchScouts();
    } catch (err) {
      console.error("Error adding scout", err);
    }
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Scout Management
      </Typography>
 <Button
            variant="outlined"
            // startIcon={<ArrowBack />}
            onClick={() => router.push("/acquisition")}
          >
            Back to Home
          </Button>
      {/* Create Scout Form */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Add New Scout
          </Typography>
          <form onSubmit={handleSubmit}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Scout ID"
                  fullWidth
                  value={form.scoutId}
                  onChange={(e) => setForm({ ...form, scoutId: e.target.value })}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Full Name"
                  fullWidth
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Phone Number"
                  fullWidth
                  value={form.phoneNumber}
                  onChange={(e) => setForm({ ...form, phoneNumber: e.target.value })}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Email"
                  fullWidth
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </Grid>
              <Grid item xs={12}>
                <Button type="submit" variant="contained" color="primary">
                  Add Scout
                </Button>
              </Grid>
            </Grid>
          </form>
        </CardContent>
      </Card>

      {/* List Scouts */}
      <Typography variant="h6" gutterBottom>
        All Scouts
      </Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Scout ID</TableCell>
              <TableCell>Full Name</TableCell>
              <TableCell>Phone Number</TableCell>
              <TableCell>Email</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {scouts.map((scout, index) => (
              <TableRow key={index}>
                <TableCell>{scout.scoutId}</TableCell>
                <TableCell>{scout.fullName}</TableCell>
                <TableCell>{scout.phoneNumber}</TableCell>
                <TableCell>{scout.email || "-"}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
}
