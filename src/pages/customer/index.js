// pages/register.js
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import {
  Container,
  Typography,
  Card,
  CardContent,
  CardHeader,
  CardActions,
  Stack,
  TextField,
  Button,
  LinearProgress,
  Badge,
  Alert,
  Box,
} from "@mui/material";
import {
  ArrowBack,
  CheckCircle,
  DirectionsCar,
  TwoWheeler,
  Star,
  History,
} from "@mui/icons-material";
const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;

export default function RegistrationFlow() {
  const router = useRouter();
  const { workshop: workshopId } = router.query;

  const [currentStep, setCurrentStep] = useState(1);
  const [registrationData, setRegistrationData] = useState({
    workshopId: "",
    vehicleType: "",
    vehicleCondition: "",
    name: "",
    phone: "",
  });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (workshopId) {
      setRegistrationData((prev) => ({ ...prev, workshopId }));
    } else {
      setError("No workshop specified");
    }
  }, [workshopId]);

  const handleVehicleTypeSelect = (type) => {
    setRegistrationData((prev) => ({ ...prev, vehicleType: type }));
    setCurrentStep(2);
  };

  const handleVehicleConditionSelect = (condition) => {
    setRegistrationData((prev) => ({ ...prev, vehicleCondition: condition }));
    setCurrentStep(3);
  };

  const handlePersonalInfoSubmit = (e) => {
    e.preventDefault();
    if (!registrationData.name || !registrationData.phone) {
      setError("Please fill in all fields");
      return;
    }
    setError("");
    setCurrentStep(4);
  };

  const handleFinalSubmit = async () => {
    setIsSubmitting(true);
    setError("");

    try {
      const payload = {
        fullName: registrationData.name,
        phoneNumber: registrationData.phone,
        workshopId: registrationData.workshopId,
        vehicle: {
          type: registrationData.vehicleType,
          condition: registrationData.vehicleCondition,
        },
      };

      const res = await fetch(`${backendUrl}/recruitment/driver/self-register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error("Failed to register driver");
      }

      const data = await res.json();
      console.log("Driver registered:", data);

      // redirect after success
      router.push("/");
    } catch (err) {
      console.error("Registration failed:", err);
      setError("Registration failed. Please try again.");
      setIsSubmitting(false);
    }
  };

  const getStepProgress = () => (currentStep / 4) * 100;

  if (error && !registrationData.workshopId) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          bgcolor: "error.light",
          p: 2,
        }}
      >
        <Card sx={{ maxWidth: 400, p: 2 }}>
          <CardHeader title="Registration Error" subheader={error} />
          <CardActions>
            <Button variant="contained" onClick={() => router.push("/scan")}>
              Back to QR Scanner
            </Button>
          </CardActions>
        </Card>
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default", py: 4 }}>
      <Container maxWidth="sm">
        <Stack spacing={4}>
          {/* Header */}
          <Box textAlign="center">
            <Typography variant="h4" fontWeight="bold" gutterBottom>
              Driver Registration
            </Typography>
            {registrationData.workshopId && (
              <Badge badgeContent={`Workshop ID: ${registrationData.workshopId}`} color="primary" />
            )}
            <LinearProgress
              variant="determinate"
              value={getStepProgress()}
              sx={{ mt: 2, height: 10, borderRadius: 5 }}
            />
            <Typography variant="body2" sx={{ mt: 1 }}>
              Step {currentStep} of 4
            </Typography>
          </Box>

          {/* Step 1: Vehicle Type */}
          {currentStep === 1 && (
            <Card>
              <CardHeader
                title="Select Vehicle Type"
                subheader="Choose the type of vehicle you'll be driving"
              />
              <CardContent>
                <Stack spacing={2}>
                  <Button
                    variant="outlined"
                    fullWidth
                    startIcon={<TwoWheeler />}
                    onClick={() => handleVehicleTypeSelect("bike")}
                  >
                    Motorcycle/Bike
                  </Button>
                  <Button
                    variant="outlined"
                    fullWidth
                    startIcon={<DirectionsCar />}
                    onClick={() => handleVehicleTypeSelect("taxi")}
                  >
                    Taxi/Car
                  </Button>
                </Stack>
              </CardContent>
            </Card>
          )}

          {/* Step 2: Vehicle Condition */}
          {currentStep === 2 && (
            <Card>
              <CardHeader
                title="Vehicle Condition"
                subheader={`What's the condition of your ${registrationData.vehicleType}?`}
              />
              <CardContent>
                <Stack spacing={2}>
                  <Button
                    variant="outlined"
                    fullWidth
                    startIcon={<Star />}
                    onClick={() => handleVehicleConditionSelect("new")}
                  >
                    New Vehicle
                  </Button>
                  <Button
                    variant="outlined"
                    fullWidth
                    startIcon={<History />}
                    onClick={() => handleVehicleConditionSelect("old")}
                  >
                    Used Vehicle
                  </Button>
                  <Button variant="text" onClick={() => setCurrentStep(1)}>
                    Back
                  </Button>
                </Stack>
              </CardContent>
            </Card>
          )}

          {/* Step 3: Personal Info */}
          {currentStep === 3 && (
            <Card>
              <CardHeader title="Personal Information" subheader="Enter your contact details" />
              <CardContent>
                <form onSubmit={handlePersonalInfoSubmit}>
                  <Stack spacing={2}>
                    <TextField
                      label="Full Name"
                      value={registrationData.name}
                      onChange={(e) =>
                        setRegistrationData({ ...registrationData, name: e.target.value })
                      }
                      fullWidth
                      required
                    />
                    <TextField
                      label="Phone Number"
                      value={registrationData.phone}
                      onChange={(e) =>
                        setRegistrationData({ ...registrationData, phone: e.target.value })
                      }
                      fullWidth
                      required
                    />
                    {error && <Alert severity="error">{error}</Alert>}
                    <Button type="submit" variant="contained" fullWidth>
                      Continue
                    </Button>
                    <Button variant="text" onClick={() => setCurrentStep(2)}>
                      Back
                    </Button>
                  </Stack>
                </form>
              </CardContent>
            </Card>
          )}

          {/* Step 4: Review & Submit */}
          {currentStep === 4 && (
            <Card>
              <CardHeader title="Review & Submit" subheader="Confirm your details" />
              <CardContent>
                <Stack spacing={2}>
                  <Typography>Workshop ID: {registrationData.workshopId}</Typography>
                  <Typography>Vehicle Type: {registrationData.vehicleType}</Typography>
                  <Typography>Condition: {registrationData.vehicleCondition}</Typography>
                  <Typography>Name: {registrationData.name}</Typography>
                  <Typography>Phone: {registrationData.phone}</Typography>
                  {error && <Alert severity="error">{error}</Alert>}
                  <Button
                    variant="contained"
                    fullWidth
                    onClick={handleFinalSubmit}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Submitting..." : "Complete Registration"}
                  </Button>
                  <Button
                    variant="text"
                    onClick={() => setCurrentStep(3)}
                    disabled={isSubmitting}
                  >
                    Back
                  </Button>
                </Stack>
              </CardContent>
            </Card>
          )}
        </Stack>
      </Container>
    </Box>
  );
}
