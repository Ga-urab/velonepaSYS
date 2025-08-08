import Head from "next/head";
import { useState } from "react";
import FileFormattingForm from "../backrooms/fileformattingform";
import ContractorUploader from '../uploads/uploadContractor';
import ContractorTable from "../backrooms/contractors";
// import Placeholders from "../backrooms/placeholders";
import {
  Box,
  Button,
  Container,
  TextField,
  Typography,
  Paper,
  Alert,
  Avatar,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Grid,
} from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import CloseIcon from "@mui/icons-material/Close";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";

const USERS = {
  bimal: { password: "adminpass", role: "admin" },
  gaurab: { password: "devpass", role: "developer" },
};

export default function Home() {
  const [showForm, setShowForm] = useState(false);
  const [showContractors, setShowContractors] = useState(false);
  const [showUploader, setShowUploader] = useState(false);
  const [showPlaceholders, setShowPlaceholders] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const handleLogin = () => {
    const user = USERS[username.toLowerCase()];
    if (user && user.password === password) {
      setIsLoggedIn(true);
      setLoginError("");
    } else {
      setLoginError("Invalid username or password.");
    }
  };

  const closeAllDialogs = () => {
    setShowForm(false);
    setShowContractors(false);
    setShowUploader(false);
    setShowPlaceholders(false);
  };

  return (
    <>
      <Head>
        <title>VeloNepa Financial Toolkit</title>
        <meta name="description" content="Excel file split and export" />
      </Head>

      <Box
        sx={{
          minHeight: "100vh",
          background: "radial-gradient(circle at top left, #175f27, #fd7105)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          py: 4,
        }}
      >
        <Container maxWidth="xs">
          {!isLoggedIn ? (
            <Paper elevation={6} sx={{ p: 4, borderRadius: 3 }}>
              <Box textAlign="center" mb={3}>
                <Avatar sx={{ bgcolor: "primary.main", mx: "auto" }}>
                  <LockOutlinedIcon />
                </Avatar>
                <Typography variant="h5" mt={1}>
                  Login to Continue
                </Typography>
              </Box>

              <TextField
                fullWidth
                label="Username"
                variant="outlined"
                margin="normal"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
              <TextField
                fullWidth
                label="Password"
                type="password"
                variant="outlined"
                margin="normal"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              {loginError && (
                <Alert severity="error" sx={{ mt: 2 }}>
                  {loginError}
                </Alert>
              )}

              <Button
                fullWidth
                variant="contained"
                size="large"
                sx={{ mt: 3 }}
                onClick={handleLogin}
              >
                Login
              </Button>
            </Paper>
          ) : (
            <Box>
              <Typography variant="h4" fontWeight="bold" gutterBottom>
                VeloNepa Financial Toolkit
              </Typography>

              <Typography variant="subtitle1" gutterBottom color="text.secondary">
                Smart file formatter and exporter for finance teams.
              </Typography>

              <Divider sx={{ my: 2 }} />

              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Box
                    onClick={() => setShowForm(true)}
                    sx={tileStyle}
                  >
                    <CloudUploadIcon sx={{ fontSize: 40, color: "#42a5f5" }} />
                    <Typography variant="body1">Format Excel File</Typography>
                  </Box>
                </Grid>
                <Grid item xs={6}>
                  <Box onClick={() => setShowUploader(true)} sx={tileStyle}>
                    <CloudUploadIcon sx={{ fontSize: 40, color: "#4caf50" }} />
                    <Typography variant="body1">Upload Contractors</Typography>
                  </Box>
                </Grid>
                <Grid item xs={6}>
                  <Box onClick={() => setShowContractors(true)} sx={tileStyle}>
                    <CloudUploadIcon sx={{ fontSize: 40, color: "#ef5350" }} />
                    <Typography variant="body1">View Contractors</Typography>
                  </Box>
                </Grid>
                <Grid item xs={6}>
                  <Box onClick={() => setShowPlaceholders(true)} sx={tileStyle}>
                    <CloudUploadIcon sx={{ fontSize: 40, color: "#ffa726" }} />
                    <Typography variant="body1">Placeholders</Typography>
                  </Box>
                </Grid>
              </Grid>

              <Dialog open={showForm} onClose={closeAllDialogs} >
                <DialogTitle>
                  File Formatter
                  <IconButton
                    aria-label="close"
                    onClick={closeAllDialogs}
                    sx={{ position: "absolute", right: 8, top: 8, color: (theme) => theme.palette.grey[500] }}
                  >
                    <CloseIcon />
                  </IconButton>
                </DialogTitle>
                <DialogContent dividers>
                  <FileFormattingForm onClose={closeAllDialogs} />
                </DialogContent>
              </Dialog>

              <Dialog open={showUploader} onClose={closeAllDialogs} >
                <DialogTitle>
                  Upload Contractors
                  <IconButton
                    aria-label="close"
                    onClick={closeAllDialogs}
                    sx={{ position: "absolute", right: 8, top: 8, color: (theme) => theme.palette.grey[500] }}
                  >
                    <CloseIcon />
                  </IconButton>
                </DialogTitle>
                <DialogContent dividers>
                  <ContractorUploader onClose={closeAllDialogs} />
                </DialogContent>
              </Dialog>

              <Dialog open={showContractors} onClose={closeAllDialogs} fullWidth maxWidth="lg">
                <DialogTitle>
                  Contractors
                  <IconButton
                    aria-label="close"
                    onClick={closeAllDialogs}
                    sx={{ position: "absolute", right: 8, top: 8, color: (theme) => theme.palette.grey[500] }}
                  >
                    <CloseIcon />
                  </IconButton>
                </DialogTitle>
                <DialogContent dividers>
                  <ContractorTable />
                </DialogContent>
              </Dialog>

              <Dialog open={showPlaceholders} onClose={closeAllDialogs} fullWidth maxWidth="md">
                <DialogTitle>
                  Placeholders
                  <IconButton
                    aria-label="close"
                    onClick={closeAllDialogs}
                    sx={{ position: "absolute", right: 8, top: 8, color: (theme) => theme.palette.grey[500] }}
                  >
                    <CloseIcon />
                  </IconButton>
                </DialogTitle>
                <DialogContent dividers>
                  <ContractorUploader />
                </DialogContent>
              </Dialog>
            </Box>
          )}
        </Container>
      </Box>
    </>
  );
}

const tileStyle = {
  width: 150,
  height: 150,
  border: "2px dashed #90caf9",
  p: 2,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexDirection: "column",
  textAlign: "center",
  cursor: "pointer",
  borderRadius: 2,
  transition: "all 0.3s ease",
  backgroundColor: "#1e2a33ff",
  "&:hover": {
    backgroundColor: "#123955ff",
  },
};
