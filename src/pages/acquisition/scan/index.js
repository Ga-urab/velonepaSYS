// pages/scan.js
import { useState } from "react";
import { useRouter } from "next/router";
import {
  Container,
  Typography,
  Button,
  Card,
  CardContent,
  CardHeader,
  TextField,
  Alert,
  Stack,
  Box
} from "@mui/material";
import { QrCode, CameraAlt, Keyboard, ArrowBack, CheckCircle, ErrorOutline } from "@mui/icons-material";
import Link from "next/link";

// import { getWorkshopByQr } from "../lib/data";
const defColor = "#fafaf2ff"
const text = "#21211f"
const secText = "#333331"
const dummyWorkshops = [
  { id: "w1", name: "Downtown Workshop", qr: "workshop-1-qr" },
  { id: "w2", name: "Airport Workshop", qr: "workshop-2-qr" },
];

// Dummy QR lookup
const getWorkshopByQr = (qr) => dummyWorkshops.find(w => w.qr === qr);
export default function QRScannerPage() {
  const [qrCode, setQrCode] = useState("");
  const [scanMode, setScanMode] = useState("manual");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const router = useRouter();

  const handleScan = () => {
    setError("");
    setSuccess("");

    if (!qrCode.trim()) {
      setError("Please enter a QR code");
      return;
    }

    const workshop = getWorkshopByQr(qrCode.trim());
    if (!workshop) {
      setError("Invalid QR code. Workshop not found.");
      return;
    }

    setSuccess(`Workshop found: ${workshop.name}`);
    setTimeout(() => {
      router.push(`/register?workshop=${workshop.id}`);
    }, 1500);
  };

  const simulateQRScan = (code) => {
    setQrCode(code);
    setError("");
    setSuccess("");
  };

  return (
    <Box
  sx={{
    minHeight: "100vh",        // full viewport height
    width: "100%",             // full width
    backgroundColor: "#c2edd8",
    py: 6,                     // vertical padding
    px: 2,                     // optional horizontal padding
  }}
>

    <Container maxWidth="sm" sx={{ py: 6 ,background: "#c2edd8" }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={4}>
        <Link href="/acquisition" passHref>
          <Button variant="outlined" sx={{borderColor:"black", color:"black"}} startIcon={<ArrowBack />}>Back</Button>
        </Link>
        <Typography variant="h5" fontWeight="bold" sx={{color:"black"}}>QR Scanner</Typography>
        <div style={{ width: 64 }} />
      </Stack>

      <Card sx={{ mb: 4,  }}>
        <CardHeader title="Scan QR Code" subheader="Scan or enter workshop QR code" />
        <CardContent>
          <Stack spacing={2}>
            <Stack direction="row" spacing={2}>
              <Button
                variant={scanMode === "camera" ? "contained" : "outlined"}
                startIcon={<CameraAlt />}
                disabled
                fullWidth
              >
                Camera
              </Button>
              <Button
                variant={scanMode === "manual" ? "contained" : "outlined"}
                startIcon={<Keyboard />}
                onClick={() => setScanMode("manual")}
                fullWidth
                sx={{background:"#c2edd8"}}
              >
                Manual
              </Button>
            </Stack>

            {scanMode === "manual" && (
              <Stack spacing={2}>
                <TextField
                  label="Enter QR Code"
                  value={qrCode}
                  onChange={(e) => setQrCode(e.target.value)}
                  fullWidth
                  inputProps={{ style: { textAlign: "center" } }}
                />
                <Button onClick={handleScan} variant="contained" fullWidth sx={{background:"#c2edd8"}}>
                  Scan QR Code
                </Button>
              </Stack>
            )}

            {error && <Alert severity="error" icon={<ErrorOutline />}>{error}</Alert>}
            {success && <Alert severity="success" icon={<CheckCircle />}>{success}. Redirecting...</Alert>}
          </Stack>
        </CardContent>
      </Card>


    </Container>
    </Box>
  );
}
