
import {
  Code2,
  Smartphone,
  Cloud,
  Database,
  Palette,
  Shield,
  Car,
  Route,
  BadgeCheck,
  Shapes,
  User
} from "lucide-react";
import { Box, Typography, Paper, Card, CardContent, CardHeader, Button } from "@mui/material"
import { useScrollAnimation } from "../hooks/useScrollAnimation"

export function Services() {
  const { elementRef: titleRef, isVisible: titleVisible } = useScrollAnimation()
  const { elementRef: servicesRef, isVisible: servicesVisible } = useScrollAnimation()
  const { elementRef: ctaRef, isVisible: ctaVisible } = useScrollAnimation()

  const services = [
  {
    icon: BadgeCheck, // 🏅 Best for certifications, training success
    title: "Workshops and Trainings",
    description: "We conduct regular workshops and training sessions to enhance rider skills, safety awareness, and operational efficiency.",
    color: "#60a5fa",
    bgColor: "linear-gradient(135deg, rgba(59,130,246,0.2), rgba(37,99,235,0.2))",
  },
  {
    icon: Smartphone, // 📱 Suits tech-based learning and support
    title: "Competency and Capacity Building",
    description: "We focus on developing professional and personal competencies of our riders through targeted programs and daily support.",
    color: "#34d399",
    bgColor: "linear-gradient(135deg, rgba(16,185,129,0.2), rgba(5,150,105,0.2))",
  },
  {
    icon: Route, // 🧭 Navigation and movement
    title: "Mobility Service",
    description: "We ensure seamless rider deployment and mobility support to meet dynamic transportation needs efficiently.",
    color: "#a78bfa",
    bgColor: "linear-gradient(135deg, rgba(139,92,246,0.2), rgba(124,58,237,0.2))",
  },
  {
    icon: Database, // 📊 Aggregation, structure, data
    title: "Aggregation",
    description: "We manage and support riders using company vehicles, offering structured operations and performance-based incentives.",
    color: "#facc15",
    bgColor: "linear-gradient(135deg, rgba(234,179,8,0.2), rgba(202,138,4,0.2))",
  },
  {
    icon: User, // 👤 Community-focused
    title: "Building Freelance Driver Community",
    description: "We foster a strong community of freelance drivers by recognizing performance and creating growth opportunities.",
    color: "#f472b6",
    bgColor: "linear-gradient(135deg, rgba(236,72,153,0.2), rgba(219,39,119,0.2))",
  },
  {
    icon: Car, // 🚗 Obvious fit for rentals and vehicles
    title: "Vehicle Rentals for Mobility Service",
    description: "We offer vehicle rentals to qualified riders, enabling income opportunities with structured earnings and support.",
    color: "#f87171",
    bgColor: "linear-gradient(135deg, rgba(239,68,68,0.2), rgba(220,38,38,0.2))",
  },
];
  return (
    <Box component="section" id="services" sx={{ py: 10, bgcolor: "#020617", position: "relative", overflow: "hidden" }}>
      <Box sx={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent, rgba(168,85,247,0.05), transparent)" }} />

      <Box sx={{ maxWidth: "1200px", mx: "auto", px: { xs: 2, sm: 3, lg: 4 } }}>
        <Box ref={titleRef} sx={{ textAlign: "center", mb: 8 }}>
          <Typography
            variant="h2"
            sx={{
              fontWeight: 700,
              fontSize: { xs: "2.5rem", md: "3.75rem" },
              mb: 2,
              background: "linear-gradient(to right, #60a5fa, #a78bfa, #f472b6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              transition: "all 1s",
              opacity: titleVisible ? 1 : 0,
              transform: titleVisible ? "translateY(0)" : "translateY(40px)",
            }}
          >
            Our Services
          </Typography>
          <Typography
            sx={{
              color: "#94a3b8",
              fontSize: "1.25rem",
              maxWidth: "768px",
              mx: "auto",
              transition: "all 1s",
              transitionDelay: "0.3s",
              opacity: titleVisible ? 1 : 0,
              transform: titleVisible ? "translateY(0)" : "translateY(40px)",
            }}
          >
            We offer comprehensive technology solutions to help your business thrive in the digital age.
          </Typography>
        </Box>

        {/* FLEXBOX layout */}
<Box
  ref={servicesRef}
  sx={{
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 4,
    mt: 6,
  }}
>
  {services.map((service, index) => (
    <Box
      key={index}
      sx={{
        flex: '1 1 calc(33.333% - 32px)',
        maxWidth: 'calc(33.333% - 32px)',
        minWidth: '280px',
        display: 'flex',
      }}
    >
      <Paper
        elevation={3}
        sx={{
          p: 4,
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          borderRadius: 4,
          position: 'relative',
          overflow: 'hidden',
          backgroundColor: 'rgba(30,41,59,0.5)',
          border: '1px solid #334155',
          backdropFilter: 'blur(4px)',
      transition: 'transform 0.3s ease',
      '&:hover': {
        transform: 'scale(1.05)',
         backgroundColor: service.bgColor, 
      },          
          opacity: servicesVisible ? 1 : 0,
          transitionDelay: `${index * 0.1}s`,
          '&:hover': {
            transform: 'scale(1.05)',
            backgroundColor: service.bgColor, // Use bgColor on hover
          },
        }}
      >
        {/* Icon background box */}
        <Box
          sx={{
            width: 64,
            height: 64,
            mb: 2,
            borderRadius: 2,
            backgroundColor: service.bgColor,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <service.icon style={{ fontSize: 32, height: 48, width: 48,color: service.color }} />
        </Box>

        {/* Title */}
        <Typography
          variant="h6"
          fontWeight="bold"
          color="white"
          gutterBottom
          sx={{ textAlign: 'left', width: '100%' }}
        >
          {service.title}
        </Typography>

        {/* Description */}
        <Typography
          variant="body2"
          sx={{ color: 'rgb(148,163,184)', textAlign: 'left', width: '100%' }}
        >
          {service.description}
        </Typography>
      </Paper>
    </Box>
  ))}
</Box>




        <Box ref={ctaRef} sx={{ mt: 10, textAlign: "center" }}>
          <Box
            sx={{
              borderRadius: 6,
              p: 6,
              border: "1px solid #334155",
              backdropFilter: "blur(4px)",
              transition: "all 0.5s",
              transform: ctaVisible ? "translateY(0)" : "translateY(40px)",
              opacity: ctaVisible ? 1 : 0,
              position: "relative",
              overflow: "hidden",
              background: "linear-gradient(to right, rgba(59,130,246,0.1), rgba(168,85,247,0.1))",
              '&:hover': {
                borderColor: "#475569",
                transform: "scale(1.05)",
              },
            }}
          >
            <Box sx={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(59,130,246,0.05), rgba(168,85,247,0.05))", opacity: 0, '&:hover': { opacity: 1 }, transition: "opacity 0.5s" }} />
            <Box sx={{ position: "relative", zIndex: 1 }}>
              <Typography variant="h4" sx={{ color: "#fff", fontWeight: 700, mb: 2, '&:hover': { transform: "scale(1.05)" }, transition: "transform 0.3s" }}>
                Ready to Start Your Journey With Us?
              </Typography>
              <Typography sx={{ color: "#94a3b8", mb: 3, '&:hover': { color: "#cbd5e1" }, transition: "color 0.3s" }}>
                Let's discuss how we can help you on your ride hailing journey.
              </Typography>
              <Button
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                sx={{
                  background: "linear-gradient(to right, #3b82f6, #8b5cf6)",
                  color: "#fff",
                  px: 4,
                  py: 1.5,
                  borderRadius: 6,
                  fontWeight: 600,
                  transition: "all 0.3s",
                  position: "relative",
                  overflow: "hidden",
                  '&:hover': {
                    background: "linear-gradient(to right, #2563eb, #7c3aed)",
                    transform: "scale(1.05)",
                    boxShadow: "0 8px 20px rgba(59,130,246,0.25)",
                  },
                }}
              >
                Get Started
              </Button>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  )
}
