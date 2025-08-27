import Link from "next/link";
import { Box, Container, Typography, Grid, Card, CardContent, CardHeader, Button } from "@mui/material";
import { Building2, Users, QrCode, BarChart3 } from "lucide-react";
const defColor = "#fafaf2ff"
const text = "#21211f"
const secText = "#333331"
export default function HomePage() {
  return (
    <Box sx={{ minHeight: "100vh", background: "linear-gradient(to bottom right, #eff6ff, #e0e7ff)" }}>
      <Container maxWidth="lg" sx={{ py: 8 }}>
        {/* Header */}
        <Box textAlign="center" mb={6}>
          <Typography  variant="h3" fontWeight="bold"  gutterBottom sx={{color: text}}>
            Driver Registration System
          </Typography>
          <Typography variant="h6"  maxWidth="600px" mx="auto" sx={{color:secText}}>
            Manage workshops, generate QR codes, and streamline driver registration with our comprehensive platform
          </Typography>
        </Box>

        {/* Main Cards */}
        <Box
  mb={6}
  display="flex"
  justifyContent="space-between"
  flexWrap="wrap"
  gap={3} >
          {/* Admin Dashboard */}
          <Grid item xs={12} md={6} lg={3}>
            <Card sx={{ width: 250, background: defColor, cursor: "pointer", "&:hover": { boxShadow: 6 } }}>
              <CardHeader
                title={
                  <Box textAlign="center">
                    <Box
                      sx={{
                        mx: "auto",
                        width: 48,
                        height: 48,
                        bgcolor: "#dbeafe",
                        borderRadius: 2,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        mb: 2,
                      }}
                    >
                      <Building2 size={24} color="#2563eb" />
                    </Box>
                    <Typography variant="h6" sx={{color:text}}>Admin Dashboard</Typography>
                    <Typography variant="body2" sx={{color:secText}}>
                      Manage drivers and workshops
                    </Typography>
                  </Box>
                }
              />
              <CardContent>
                <Link href="/acquisition/admin" passHref legacyBehavior>
                  <Button fullWidth variant="contained"sx={{color:"white", background:"black"}}>Access Dashboard</Button>
                </Link>
              </CardContent>
            </Card>
          </Grid>

          {/* QR Scanner */}
          <Grid item xs={12} md={6} lg={3}>
            <Card sx={{ width: 250, background: defColor,cursor: "pointer", "&:hover": { boxShadow: 6 }, }}>
              <CardHeader
                title={
                  <Box textAlign="center">
                    <Box
                      sx={{
                        mx: "auto",
                        width: 48,
                        height: 48,
                        bgcolor: "#dcfce7",
                        borderRadius: 2,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        mb: 2,
                      }}
                    >
                      <QrCode size={24} color="#16a34a" />
                    </Box>
                    <Typography variant="h6" sx={{color:text}}>QR Scanner</Typography>
                    <Typography variant="body2"sx={{color:secText}}>
                      Scan workshop QR codes
                    </Typography>
                  </Box>
                }
              />
              <CardContent>
                <Link href="/acquisition/scan" passHref legacyBehavior>
<Button
  fullWidth
  variant="outlined"
  sx={{
    color: 'black',           // text color
    borderColor: 'gray',     // border color
    borderWidth: 0.5,           // make outline thicker
    fontWeight: 'bold',       // bold text
    '&:hover': {
      borderColor: 'black',   // keep border black on hover
      backgroundColor: 'transparent',
    },
  }}
>
  Open Scanner
</Button>


                </Link>
              </CardContent>
            </Card>
          </Grid>

          {/* Scout Registration */}
          <Grid item xs={12} md={6} lg={3}>
            <Card sx={{ width: 250, background: defColor,cursor: "pointer", "&:hover": { boxShadow: 6 } }}>
              <CardHeader
                title={
                  <Box textAlign="center">
                    <Box
                      sx={{
                        mx: "auto",
                        width: 48,
                        height: 48,
                        bgcolor: "#f3e8ff",
                        borderRadius: 2,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        mb: 2,
                      }}
                    >
                      <Users size={24} color="#9333ea" />
                    </Box>
                    <Typography variant="h6" sx={{color:text}}>Scout Registration</Typography>
                    <Typography variant="body2" sx={{color:secText}}>
                      Register new scouts
                    </Typography>
                  </Box>
                }
              />
              <CardContent>
                <Link href="/acquisition/register" passHref legacyBehavior>
<Button
  fullWidth
  variant="outlined"
  sx={{
    color: 'black',           // text color
    borderColor: 'gray',     // border color
    borderWidth: 0.5,           // make outline thicker
    fontWeight: 'bold',       // bold text
    '&:hover': {
      borderColor: 'black',   // keep border black on hover
      backgroundColor: 'transparent',
    },
  }}
>
  Start Registration
</Button>
                </Link>
              </CardContent>
            </Card>
          </Grid>

          {/* Analytics */}
          <Grid item xs={12} md={6} lg={3}>
            <Card sx={{ width: 250, background: defColor, cursor: "pointer", "&:hover": { boxShadow: 6 } }}>
              <CardHeader
                title={
                  <Box textAlign="center">
                    <Box
                      sx={{
                        mx: "auto",
                        width: 48,
                        height: 48,
                        bgcolor: "#ffedd5",
                        borderRadius: 2,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        mb: 2,
                      }}
                    >
                      <BarChart3 size={24} color="#ea580c" />
                    </Box>
                    <Typography variant="h6"sx={{color:text}}>Analytics</Typography>
                    <Typography variant="body2" sx={{color:secText}}>
                      View registration stats
                    </Typography>
                  </Box>
                }
              />
              <CardContent>
                <Button fullWidth variant="outlined" sx={{color:"gray", borderColor:"gray"}}>Coming Soon</Button>
              </CardContent>
            </Card>
          </Grid>
        </Box>

        {/* Quick Overview */}
        <Card sx={{ p: 4, background: "#fafaf2ff" }}>
          <Typography variant="h5" fontWeight="bold" mb={3} sx={{color:"black"}}>
            Quick Overview
          </Typography>
          <Grid container spacing={3}>
            <Grid item xs={12} md={4} textAlign="center">
              <Typography variant="h4" color="primary" fontWeight="bold">2</Typography>
              <Typography sx={{color:text}}>Active Workshops</Typography>
            </Grid>
            <Grid item xs={12} md={4} textAlign="center">
              <Typography variant="h4" color="success.main" fontWeight="bold">1</Typography>
              <Typography sx={{color:text}}>Registered Drivers</Typography>
            </Grid>
            <Grid item xs={12} md={4} textAlign="center">
              <Typography variant="h4" color="secondary" fontWeight="bold">2</Typography>
              <Typography sx={{color:text}}>QR Codes Generated</Typography>
            </Grid>
          </Grid>
        </Card>
      </Container>
    </Box>
  );
}
