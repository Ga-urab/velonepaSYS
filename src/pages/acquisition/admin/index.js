// pages/admin.js
import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import {
  Container,
  Typography,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardActions,
  Tabs,
  Tab,
  Box,
  Chip,
  TextField,
  Dialog,
  DialogContent,
  DialogTitle,
  DialogActions,
  Grid,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  IconButton,
  Stack,
} from "@mui/material";
import {
  Add,
  People,
  Business,
  QrCode,
  CalendarToday,
  Phone,
  DirectionsCar,
  PedalBike,
  ArrowBack,
} from "@mui/icons-material";

// Dummy workshops
const workshops = [
  {
    id: "workshop-1",
    name: "Downtown Auto Workshop",
    location: "123 Main Street",
    qrCode: "workshop-1-qr",
    createdAt: new Date("2024-01-15"),
  },
  {
    id: "workshop-2",
    name: "Airport Taxi Garage",
    location: "Airport Road",
    qrCode: "workshop-2-qr",
    createdAt: new Date("2024-03-10"),
  },
    {
    id: "workshop-1",
    name: "Downtown Auto Workshop",
    location: "123 Main Street",
    qrCode: "workshop-1-qr",
    createdAt: new Date("2024-01-15"),
  },
  {
    id: "workshop-2",
    name: "Airport Taxi Garage",
    location: "Airport Road",
    qrCode: "workshop-2-qr",
    createdAt: new Date("2024-03-10"),
  },
    {
    id: "workshop-1",
    name: "Downtown Auto Workshop",
    location: "123 Main Street",
    qrCode: "workshop-1-qr",
    createdAt: new Date("2024-01-15"),
  },
  {
    id: "workshop-2",
    name: "Airport Taxi Garage",
    location: "Airport Road",
    qrCode: "workshop-2-qr",
    createdAt: new Date("2024-03-10"),
  },
    {
    id: "workshop-1",
    name: "Downtown Auto Workshop",
    location: "123 Main Street",
    qrCode: "workshop-1-qr",
    createdAt: new Date("2024-01-15"),
  },
  {
    id: "workshop-2",
    name: "Airport Taxi Garage",
    location: "Airport Road",
    qrCode: "workshop-2-qr",
    createdAt: new Date("2024-03-10"),
  },
];

// Dummy drivers
const drivers = [
  {
    id: "driver-1",
    name: "Alice Johnson",
    phone: "+1 555-1234",
    vehicleType: "bike",
    vehicleCondition: "new",
    workshopId: "workshop-1",
    registeredAt: new Date("2024-04-20"),
  },
  {
    id: "driver-2",
    name: "Bob Smith",
    phone: "+1 555-5678",
    vehicleType: "taxi",
    vehicleCondition: "old",
    workshopId: "workshop-1",
    registeredAt: new Date("2024-05-02"),
  },
  {
    id: "driver-3",
    name: "Charlie Davis",
    phone: "+1 555-9012",
    vehicleType: "bike",
    vehicleCondition: "old",
    workshopId: "workshop-2",
    registeredAt: new Date("2024-05-15"),
  },
];
const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;


export default function AdminDashboard() {
  const router = useRouter();

  const [tab, setTab] = useState(0);
  const [newDriver, setNewDriver] = useState({});
  const [newWorkshop, setNewWorkshop] = useState({});
  const [driverDialogOpen, setDriverDialogOpen] = useState(false);
  const [workshopDialogOpen, setWorkshopDialogOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [workshops, setWorkshops] = useState([]);
const [scouts, setScouts] = useState([]);

const fetchWorkshops = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${backendUrl}/recruitment/workshops`); // Adjust API base URL
      const data = await res.json();
      setWorkshops(data);
    } catch (err) {
      console.error("Error fetching workshops:", err);
    } finally {
      setLoading(false);
    }
  };
const fetchScouts = async () => {
  try {
    const res = await fetch(`${backendUrl}/recruitment/scouts`);
    const data = await res.json();
    setScouts(data);
  } catch (err) {
    console.error("Error fetching scouts:", err);
  }
};
  // 🔹 Add workshop
  const addWorkshop = async (workshop) => {
    try {
      const res = await fetch(`${backendUrl}/recruitment/workshop`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          workshopId: `workshop-${Date.now()}`, // auto-generate simple ID
          scoutId: workshop.scoutId || "scout-1", // temp: pick an existing scout
          name: workshop.name,
          location: workshop.location,
        }),
      });
   await fetchWorkshops();
    } catch (err) {
    console.error("❌ Error adding workshop:", err);
    alert(`❌ Error: ${err.message}`);
    }
  };

useEffect(() => {
  fetchScouts();
  fetchWorkshops(); // keep fetching workshops as before
}, []);

  const handleAddWorkshop = () => {
    if (newWorkshop.name && newWorkshop.location) {
      addWorkshop(newWorkshop);
      setNewWorkshop({});
      setWorkshopDialogOpen(false);
    }
  };

  const handleAddDriver = () => {
    if (
      newDriver.name &&
      newDriver.phone &&
      newDriver.vehicleType &&
      newDriver.vehicleCondition &&
      newDriver.workshopId
    ) {
      addDriver(newDriver);
      setNewDriver({});
      setDriverDialogOpen(false);
    }
  };

  const getWorkshopName = (workshopId) =>
    workshops.find((w) => w.id === workshopId)?.name || "Unknown";

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#363d44ff", py: 6 }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={6}>
          <Box>
            <Typography variant="h4" fontWeight="bold" color="text.primary">
              Admin Dashboard
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Manage your driver registration system
            </Typography>
          </Box>
          <Button
            variant="outlined"
            startIcon={<ArrowBack />}
            onClick={() => router.push("/acquisition")}
          >
            Back to Home
          </Button>
        </Stack>

        {/* Summary Cards */}
        <Box
  sx={{
    display: "flex",
    flexWrap: "wrap",
    gap: 5,
    mb: 6,
    
  }}
>
  <SummaryCard
    title="Total Drivers"
    value={drivers.length}
    subtitle="Registered drivers"
    icon={<People color="action" />}
    sx={{ width: 255 }}
  />
  <SummaryCard
    title="Active Workshops"
    value={workshops.length}
    subtitle="Workshop locations"
    icon={<Business color="action" />}
    sx={{ width: 255 }}
  />
  <SummaryCard
    title="Bike Drivers"
    value={drivers.filter((d) => d.vehicleType === "bike").length}
    subtitle="Motorcycle drivers"
    icon={<PedalBike color="primary" />}
    sx={{ width: 255 }}
  />
  <SummaryCard
    title="Taxi Drivers"
    value={drivers.filter((d) => d.vehicleType === "taxi").length}
    subtitle="Taxi drivers"
    icon={<DirectionsCar color="success" />}
    sx={{ width: 255 }}
  />
</Box>


        {/* Tabs */}
        <Box sx={{ borderBottom: 1, borderColor: "divider", mb: 4 }}>
          <Tabs value={tab} onChange={(_, v) => setTab(v)}>
            <Tab label="Drivers" />
            <Tab label="Workshops" />
          </Tabs>
        </Box>

        {/* Drivers Tab */}
        {tab === 0 && (
          <Card sx={{ mb: 6 }}>
            <CardHeader
              title="Registered Drivers"
              subheader="Manage all registered drivers"
              action={
                <Button
                  variant="contained"
                  startIcon={<Add />}
                  onClick={() => setDriverDialogOpen(true)}
                >
                  Add Driver
                </Button>
              }
            />
            <CardContent>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Name</TableCell>
                    <TableCell>Phone</TableCell>
                    <TableCell>Vehicle</TableCell>
                    <TableCell>Workshop</TableCell>
                    <TableCell>Registered</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {drivers.map((driver) => (
                    <TableRow key={driver.id}>
                      <TableCell>{driver.name}</TableCell>
                      <TableCell>
                        <Stack direction="row" alignItems="center" spacing={1}>
                          <Phone fontSize="small" color="action" />
                          {driver.phone}
                        </Stack>
                      </TableCell>
                      <TableCell>
                        <Stack direction="row" alignItems="center" spacing={1}>
                          {driver.vehicleType === "bike" ? (
                            <PedalBike fontSize="small" color="primary" />
                          ) : (
                            <DirectionsCar fontSize="small" color="success" />
                          )}
                          <Chip
                            label={`${driver.vehicleType} (${driver.vehicleCondition})`}
                            size="small"
                            color={driver.vehicleCondition === "new" ? "primary" : "default"}
                          />
                        </Stack>
                      </TableCell>
                      <TableCell>{getWorkshopName(driver.workshopId)}</TableCell>
                      <TableCell>
                        <Stack direction="row" alignItems="center" spacing={1}>
                          <CalendarToday fontSize="small" color="action" />
                          {driver.registeredAt.toLocaleDateString()}
                        </Stack>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        )}

        {/* Workshops Tab */}
    {tab === 1 && (
          <Card>
            <CardHeader
              title="Workshop Management"
              subheader="Manage workshop locations & QR codes"
              action={
                <Button
                  variant="contained"
                  startIcon={<Add />}
                  onClick={() => setWorkshopDialogOpen(true)}
                >
                  Add Workshop
                </Button>
              }
            />
            <CardContent>
              {loading ? (
                <Typography>Loading workshops...</Typography>
              ) : (
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
               {workshops.map((w) => (
  <Box key={w._id} sx={{ flex: "1 1 calc(25% - 24px)", minWidth: 250 }}>
    <Card sx={{ border: "2px solid #eee", flex: 1 }}>
      <CardHeader
        title={w.name}
        subheader={w.location}
        action={
          <Chip
            label={`${w.drivers?.length || 0} drivers`}
            variant="outlined"
          />
        }
      />
      <CardContent>
        <Stack spacing={2}>
          <Box
            sx={{
              textAlign: "center",
              bgcolor: "#f5f5f5",
              borderRadius: 2,
              p: 3,
            }}
          >
            {w.qrCodeUrl ? (
              <>
                <img
                  src={w.qrCodeUrl}
                  alt={`QR for ${w.name}`}
                  style={{
                    width: "150px",
                    height: "150px",
                    marginBottom: "8px",
                  }}
                />
                <Button
                  variant="outlined"
                  size="small"
                  sx={{ mt: 1 }}
                  component="a"
                  href={w.qrCodeUrl}
                  download={`${w.name}-qr.png`}
                >
                  Download QR
                </Button>
              </>
            ) : (
              <>
                <QrCode sx={{ fontSize: 48, color: "grey.500", mb: 1 }} />
                <Typography variant="body2" color="text.secondary">
                  QR Pending
                </Typography>
              </>
            )}
          </Box>
          <Stack direction="row" spacing={1} alignItems="center">
            <CalendarToday fontSize="small" />
            <Typography variant="caption">
              Created: {new Date(w.createdAt).toLocaleDateString()}
            </Typography>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  </Box>
))}

                </Box>
              )}
            </CardContent>
          </Card>
        )}

        {/* Add Driver Dialog */}
        <Dialog open={driverDialogOpen} onClose={() => setDriverDialogOpen(false)} maxWidth="sm" fullWidth>
          <DialogTitle>Add New Driver</DialogTitle>
          <DialogContent dividers>
            <Stack spacing={2} mt={1}>
              <TextField
                label="Name"
                value={newDriver.name || ""}
                onChange={(e) => setNewDriver({ ...newDriver, name: e.target.value })}
              />
              <TextField
                label="Phone"
                value={newDriver.phone || ""}
                onChange={(e) => setNewDriver({ ...newDriver, phone: e.target.value })}
              />
              <TextField
                select
                label="Vehicle Type"
                SelectProps={{ native: true }}
                value={newDriver.vehicleType || ""}
                onChange={(e) => setNewDriver({ ...newDriver, vehicleType: e.target.value })}
              >
                <option value="">Select vehicle type</option>
                <option value="bike">Bike</option>
                <option value="taxi">Taxi</option>
              </TextField>
              <TextField
                select
                label="Vehicle Condition"
                SelectProps={{ native: true }}
                value={newDriver.vehicleCondition || ""}
                onChange={(e) => setNewDriver({ ...newDriver, vehicleCondition: e.target.value })}
              >
                <option value="">Select condition</option>
                <option value="new">New</option>
                <option value="old">Old</option>
              </TextField>
              <TextField
                select
                label="Workshop"
                SelectProps={{ native: true }}
                value={newDriver.workshopId || ""}
                onChange={(e) => setNewDriver({ ...newDriver, workshopId: e.target.value })}
              >
                <option value="">Select workshop</option>
                {workshops.map((w) => (
                  <option key={w.id} value={w.id}>
                    {w.name}
                  </option>
                ))}
              </TextField>
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setDriverDialogOpen(false)}>Cancel</Button>
            <Button variant="contained" onClick={handleAddDriver}>
              Add Driver
            </Button>
          </DialogActions>
        </Dialog>

        {/* Add Workshop Dialog */}
        <Dialog open={workshopDialogOpen} onClose={() => setWorkshopDialogOpen(false)} maxWidth="sm" fullWidth>
          <DialogTitle>Add New Workshop</DialogTitle>
          <DialogContent dividers>
            <Stack spacing={2} mt={1}>
              <TextField
                label="Workshop Name"
                value={newWorkshop.name || ""}
                onChange={(e) => setNewWorkshop({ ...newWorkshop, name: e.target.value })}
              />
              <TextField
                label="Location"
                value={newWorkshop.location || ""}
                onChange={(e) => setNewWorkshop({ ...newWorkshop, location: e.target.value })}
              />
<TextField
  select
  SelectProps={{ native: true }}
  value={newWorkshop.scoutId || ""}
  onChange={(e) => setNewWorkshop({ ...newWorkshop, scoutId: e.target.value })}
  helperText="Select the Scout that manages this workshop"
>
  <option value="">Select scout</option>
  {scouts.map((s) => (
    <option key={s._id} value={s.scoutId}>
      {s.fullName} ({s.phoneNumber})
    </option>
  ))}
</TextField>

            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setWorkshopDialogOpen(false)}>Cancel</Button>
            <Button variant="contained" onClick={handleAddWorkshop}>
              Add Workshop
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </Box>
  );
}

/* 🔹 Reusable Summary Card */
function SummaryCard({ title, value, subtitle, icon, sx }) {
  return (
    <Card sx={{ p: 2, boxShadow: 2, borderRadius: 3, ...sx }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Box>
          <Typography variant="subtitle2" color="text.secondary">
            {title}
          </Typography>
          <Typography variant="h5" fontWeight="bold">
            {value}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {subtitle}
          </Typography>
        </Box>
        {icon}
      </Stack>
    </Card>
  );
}

