import Head from "next/head";
import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { useAuth } from "../hooks/useContext";  // adjust path if needed

import FileFormattingForm from "../backrooms/fileformattingform";
import ContractorUploader from '../uploads/uploadContractor';
import ContractorTable from "../backrooms/contractors";
import UploadTransactions from "../uploads/uploadTransaction";
import { SysNavigation } from "../components/sysNavigation";
import {
  Box,
  Container,
  Typography,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Grid,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import UploadRideReportCSV from "../uploads/uploadRideReport";

export default function Home() {
  const { isLoggedIn, isAdmin, isDev, isAuthChecked } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isAuthChecked) {
      if (!isLoggedIn || (!isAdmin && !isDev)) {
        router.replace("/login");
      }
    }
  }, [isLoggedIn, isAdmin, isDev, isAuthChecked, router]);

  const [showForm, setShowForm] = useState(false);
  const [showUploader, setShowUploader] = useState(false);
  const [showTnsUploader, setShowTnsUploader] = useState(false);
    const [showRRUploader, setShowRRUploader] = useState(false);

  const [showPlaceholders, setShowPlaceholders] = useState(false);

  const closeAllDialogs = () => {
    setShowForm(false);
    setShowUploader(false);
    setShowPlaceholders(false);
    setShowTnsUploader(false);
    setShowRRUploader(false);
  };

  if (!isAuthChecked) {
    return null; // or a loading spinner component
  }

  return (
    <>
      <SysNavigation />
      <Head>
        <title>              VeloNepa System Dashboard</title>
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
          <Box>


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
                <Box onClick={() => setShowTnsUploader(true)} sx={tileStyle}>
                  <CloudUploadIcon sx={{ fontSize: 40, color: "#af4ca7ff" }} />
                  <Typography variant="body1">Upload Transactions</Typography>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box onClick={() => setShowRRUploader(true)} sx={tileStyle}>
                  <CloudUploadIcon sx={{ fontSize: 40, color: "#ffa726" }} />
                  <Typography variant="body1">Ride Report</Typography>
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

            <Dialog open={showTnsUploader} onClose={closeAllDialogs} >
              <DialogTitle>
                Upload Transactions
                <IconButton
                  aria-label="close"
                  onClick={closeAllDialogs}
                  sx={{ position: "absolute", right: 8, top: 8, color: (theme) => theme.palette.grey[500] }}
                >
                  <CloseIcon />
                </IconButton>
              </DialogTitle>
              <DialogContent dividers>
                <UploadTransactions onClose={closeAllDialogs} />
              </DialogContent>
            </Dialog>

            <Dialog open={showRRUploader} onClose={closeAllDialogs} >
              <DialogTitle>
                Upload Ride Report
                <IconButton
                  aria-label="close"
                  onClick={closeAllDialogs}
                  sx={{ position: "absolute", right: 8, top: 8, color: (theme) => theme.palette.grey[500] }}
                >
                  <CloseIcon />
                </IconButton>
              </DialogTitle>
              <DialogContent dividers>
                <UploadRideReportCSV />
              </DialogContent>
            </Dialog>
          </Box>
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
