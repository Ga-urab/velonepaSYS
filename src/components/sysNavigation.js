// SysNavigation.js
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Drawer,
  Button,
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { useRouter } from "next/router";

// ✅ Import auth context
import { useAuth } from "../hooks/useContext";
export function SysNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("backroom");

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const router = useRouter();
  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;

  // ✅ get user roles
  const { isDev, isAdmin } = useAuth();

  // Base nav items
  const navItems = [
    { id: "backroom", label: "Backroom", path: "/backrooms" },
    { id: "contractors", label: "Contractors", path: "/contractorTable" },
    { id: "transactions", label: "Transactions", path: "/transactionTable" },
    { id: "ridereport", label: "Ride Report", path: "/ridereportTable" },
    { id: "visualdash", label: "Visual Dashboard", path: "/visualDashboard" },
        { id: "weeklyTracker", label: "Weekly Performance", path: "/weeklyTracker" },

    { id: "attendance", label: "Attendance", action: "attendance" },
    { id: "logout", label: "Log Out", path: "/login" },
  ];

  // ✅ Only show login + attendance if not dev/admin
  const filteredNavItems = isDev || isAdmin
    ? navItems
    : navItems.filter((item) => ["attendance", "logout"].includes(item.id));

  // Scroll tracking for nav highlight
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const currentPath = router.pathname.toLowerCase();
      const matchedItem = filteredNavItems.find(
        (item) => item.path && currentPath.includes(item.path.toLowerCase())
      );
      if (matchedItem) {
        setActiveSection(matchedItem.id);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [router.pathname, filteredNavItems]);

  // Attendance handler (same as before)...
const handleAttendance = async () => {
  try {
    const user = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!user) {
      alert("⚠️ No logged in user found!");
      return;
    }

    // Get current time as HH:MM AM/PM
    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // Show confirmation dialog
    const confirmed = window.confirm(`Are you sure you want to proceed with checkin/checkout at ${timeString}?`);
    if (!confirmed) return;

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;

        const res = await fetch(`${backendUrl}/attendance`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: user.name,
            latitude,
            longitude,
          }),
        });

        const data = await res.json();

        if (!res.ok) {
          alert(data.message || "Error marking attendance");
          return;
        }

        if (data.checkIn && !data.checkOut) {
          alert(`✅ Checked in successfully at ${timeString}`);
        } else if (data.checkIn && data.checkOut) {
          alert(`✅ Checked out successfully at ${timeString}`);
        }
      },
      (err) => {
        alert("Error getting location: " + err.message);
      }
    );
  } catch (err) {
    console.error(err);
    alert("Unexpected error marking attendance");
  }
};


  const handleNavClick = (item) => {
    if (item.path === "/login") {
      const confirmed = window.confirm("Are you sure you want to log out?");
      if (confirmed) {
        localStorage.removeItem("loggedInUser");
        router.push("/login");
        setIsOpen(false);
      } else {
        setIsOpen(false);
      }
    } else if (item.action === "attendance") {
      handleAttendance();
      setIsOpen(false);
    } else if (item.path) {
      router.push(item.path);
      setIsOpen(false);
    }
  };

  return (
    <AppBar
      position="fixed"
      sx={{
        backgroundColor: scrolled ? "rgba(15,23,42,0.9)" : "transparent",
        backdropFilter: scrolled ? "blur(10px)" : "none",
        boxShadow: scrolled ? 3 : 0,
        transition: "all 0.3s ease",
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Typography
          variant="h6"
          sx={{
            background: "linear-gradient(to right, #60a5fa, #a855f7, #ec4899)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            fontWeight: "bold",
            animation: "pulse 2s infinite",
          }}
        >
          VeloNepa
        </Typography>

        {/* Desktop Navigation */}
        {!isMobile && (
          <Box
            sx={{
              display: "flex",
              gap: 1,
              backgroundColor: "rgba(30,41,59,0.3)",
              borderRadius: 9999,
              px: 1,
              py: 0.5,
              border: "1px solid rgba(51,65,85,0.5)",
            }}
          >
            {filteredNavItems.map((item) => (
              <Button
                key={item.id}
                onClick={() => handleNavClick(item)}
                variant={activeSection === item.id ? "contained" : "text"}
                sx={{
                  borderRadius: 9999,
                  fontWeight: 500,
                  color: activeSection === item.id ? "white" : "#cbd5e1",
                  background:
                    activeSection === item.id
                      ? "linear-gradient(to right, #3b82f6, #8b5cf6)"
                      : "transparent",
                  textTransform: "none",
                  "&:hover": {
                    background:
                      activeSection === item.id
                        ? undefined
                        : "rgba(51,65,85,0.5)",
                  },
                }}
              >
                {item.label}
              </Button>
            ))}
          </Box>
        )}

        {/* Mobile Menu Button */}
        {isMobile && (
          <IconButton
            onClick={() => setIsOpen(!isOpen)}
            sx={{ color: "white" }}
            aria-label="menu toggle"
          >
            {isOpen ? <X /> : <Menu />}
          </IconButton>
        )}
      </Toolbar>

      {/* Mobile Drawer */}
      <Drawer anchor="top" open={isOpen} onClose={() => setIsOpen(false)}>
        <Box
          sx={{
            bgcolor: "#0f172a",
            borderRadius: 3,
            mx: 2,
            mt: 2,
            p: 3,
            border: "1px solid rgba(51,65,85,0.5)",
          }}
        >
          <List>
            {filteredNavItems.map((item, index) => (
              <ListItem key={item.id} disablePadding>
                <ListItemButton
                  onClick={() => handleNavClick(item)}
                  sx={{
                    borderRadius: 2,
                    px: 2,
                    py: 1.5,
                    my: 0.5,
                    background:
                      activeSection === item.id
                        ? "linear-gradient(to right, #3b82f6, #8b5cf6)"
                        : "transparent",
                    color: activeSection === item.id ? "white" : "#cbd5e1",
                    transition: "all 0.3s",
                    "&:hover": {
                      background: "rgba(51,65,85,0.5)",
                      transform: "translateX(8px)",
                    },
                    transitionDelay: `${index * 50}ms`,
                  }}
                >
                  <ListItemText primary={item.label} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </AppBar>
  );
}
