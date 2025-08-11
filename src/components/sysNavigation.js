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

export function SysNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("backroom");

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const router = useRouter();

  // Map nav item id to actual route path
  const navItems = [
    { id: "backroom", label: "Backroom", path: "/backrooms" },
    { id: "contractors", label: "Contractors", path: "/contractorTable" },
    { id: "transactions", label: "Transactions", path: "/transactionTable" },
    { id: "ridereport", label: "Ride Report", path: "/ridereportTable" },
    { id: "visualdash", label: "Visual Dashboard", path: "/visualDashboard" },
    { id: "logout", label: "Log Out", path: "/login" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const currentPath = router.pathname.toLowerCase();
      const matchedItem = navItems.find((item) =>
        currentPath.includes(item.path.toLowerCase())
      );
      if (matchedItem) {
        setActiveSection(matchedItem.id);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [router.pathname]);

const handleNavClick = (path) => {
  if (path === "/login") {
    const confirmed = window.confirm("Are you sure you want to log out?");
    if (confirmed) {
      localStorage.removeItem("loggedInUser");
      router.push("/login");
      setIsOpen(false);
    }
    // If cancelled, just close the drawer (optional)
    else {
      setIsOpen(false);
    }
  } else {
    router.push(path);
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
            {navItems.map((item) => (
              <Button
                key={item.id}
                onClick={() => handleNavClick(item.path)}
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
            {navItems.map((item, index) => (
              <ListItem key={item.id} disablePadding>
                <ListItemButton
                  onClick={() => handleNavClick(item.path)}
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
