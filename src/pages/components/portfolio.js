import { ExternalLink, Github, Star } from "lucide-react"
import Image from "next/image"
import { useScrollAnimation } from "../../hooks/useScrollAnimation"
import {
  Box,
  Typography,
  Chip,
  Button,
  Card,
  CardContent,
  CardMedia,
} from "@mui/material"

export function Portfolio() {
  const { elementRef: titleRef, isVisible: titleVisible } = useScrollAnimation()
  const { elementRef: projectsRef, isVisible: projectsVisible } = useScrollAnimation()

  const projects = [
    {
      title: "E-Commerce Platform",
      description: "A full-stack e-commerce solution with React, Node.js, and Stripe integration.",
      image: "/placeholder.svg?height=300&width=400&text=E-Commerce+Platform",
      tags: ["React", "Node.js", "MongoDB", "Stripe"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true,
    },
    {
      title: "Healthcare Dashboard",
      description: "Real-time analytics dashboard for healthcare providers with data visualization.",
      image: "/placeholder.svg?height=300&width=400&text=Healthcare+Dashboard",
      tags: ["Next.js", "TypeScript", "D3.js", "PostgreSQL"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false,
    },
    {
      title: "Mobile Banking App",
      description: "Secure mobile banking application with biometric authentication.",
      image: "/placeholder.svg?height=300&width=400&text=Banking+App",
      tags: ["React Native", "Firebase", "Biometrics"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true,
    },
    {
      title: "AI Content Generator",
      description: "AI-powered content generation platform using OpenAI API and modern UI.",
      image: "/placeholder.svg?height=300&width=400&text=AI+Content+Generator",
      tags: ["Next.js", "OpenAI", "Tailwind", "Prisma"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false,
    },
    {
      title: "Real Estate Platform",
      description: "Property listing and management platform with advanced search and filters.",
      image: "/placeholder.svg?height=300&width=400&text=Real+Estate+Platform",
      tags: ["Vue.js", "Laravel", "MySQL", "Maps API"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false,
    },
    {
      title: "Social Media Analytics",
      description: "Comprehensive social media analytics tool with real-time data processing.",
      image: "/placeholder.svg?height=300&width=400&text=Social+Analytics",
      tags: ["React", "Python", "Redis", "Chart.js"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true,
    },
  ]

  return (
    <Box
      id="portfolio"
      sx={{ py: 10, position: "relative", bgcolor: "rgba(15,23,42,0.5)", overflow: "hidden" }}
    >
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to bottom, transparent, rgba(34,197,94,0.05), transparent)",
        }}
      />
      <Box maxWidth="lg" mx="auto" px={2}>
        <Box ref={titleRef} sx={{ textAlign: "center", mb: 8 }}>
          <Typography
            variant="h2"
            fontWeight="bold"
            gutterBottom
            sx={{
              fontSize: { xs: "2rem", md: "3.75rem" },
              background: "linear-gradient(to right, #60a5fa, #a855f7, #ec4899)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              opacity: titleVisible ? 1 : 0,
              transform: titleVisible ? "translateY(0)" : "translateY(40px)",
              transition: "all 1s ease",
            }}
          >
            Our Portfolio
          </Typography>
          <Typography
            variant="h6"
            color="text.secondary"
            maxWidth="600px"
            mx="auto"
            sx={{
              opacity: titleVisible ? 1 : 0,
              transform: titleVisible ? "translateY(0)" : "translateY(40px)",
              transition: "all 1s ease 0.3s",
            }}
          >
            Explore some of our recent works and achievements that showcase our expertise.
          </Typography>
        </Box>

        <Box
          ref={projectsRef}
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 4,
            justifyContent: "center",
            opacity: projectsVisible ? 1 : 0,
            transform: projectsVisible ? "translateY(0)" : "translateY(40px)",
            transition: "all 1s ease",
          }}
        >
          {projects.map((project, index) => (
            <Box
              key={index}
              sx={{
                flex: "1 1 calc(33.333% - 32px)",
                minWidth: "280px",
                display: "flex",
              }}
            >
              <Card
                sx={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  bgcolor: "rgba(30,41,59,0.5)",
                  backdropFilter: "blur(10px)",
                  overflow: "hidden",
                  transition: "all 0.4s",
                  '&:hover': {
                    transform: "scale(1.03)",
                    bgcolor: "rgba(30,41,59,0.85)",
                  },
                }}
              >
                {project.featured && (
                  <Box
                    sx={{
                      position: "absolute",
                      top: 16,
                      right: 16,
                      px: 2,
                      py: 0.5,
                      borderRadius: "999px",
                      fontSize: "0.75rem",
                      fontWeight: "bold",
                      display: "flex",
                      alignItems: "center",
                      background: "linear-gradient(to right, #facc15, #f97316)",
                      color: "black",
                      zIndex: 1,
                    }}
                  >
                    <Star sx={{ fontSize: 14, mr: 1 }} /> Featured
                  </Box>
                )}

                <Box sx={{ position: "relative" }}>
                  <CardMedia
                    component="img"
                    image={project.image}
                    alt={project.title}
                    sx={{
                      height: 200,
                      objectFit: "cover",
                      transition: "transform 0.7s",
                      '&:hover': {
                        transform: "scale(1.1)",
                      },
                    }}
                  />

                  <Box
                    sx={{
                      position: "absolute",
                      inset: 0,
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "flex-end",
                      opacity: 0,
                      transition: "opacity 0.4s, transform 0.4s",
                      background: "linear-gradient(to top, rgba(15,23,42,0.95), transparent)",
                      '&:hover': {
                        opacity: 1,
                      },
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        gap: 2,
                        transform: "translateY(20px)",
                        transition: "transform 0.4s",
                        '&:hover': {
                          transform: "translateY(0)",
                        },
                      }}
                    >
                      <Button
                        variant="contained"
                        size="small"
                        href={project.liveUrl}
                        startIcon={<ExternalLink />}
                        sx={{
                          bgcolor: "rgba(255,255,255,0.2)",
                          color: "white",
                          backdropFilter: "blur(5px)",
                          '&:hover': { bgcolor: "rgba(255,255,255,0.3)" },
                        }}
                      >
                        Live
                      </Button>
                      <Button
                        variant="contained"
                        size="small"
                        href={project.githubUrl}
                        startIcon={<Github />}
                        sx={{
                          bgcolor: "rgba(255,255,255,0.2)",
                          color: "white",
                          backdropFilter: "blur(5px)",
                          '&:hover': { bgcolor: "rgba(255,255,255,0.3)" },
                        }}
                      >
                        Code
                      </Button>
                    </Box>
                  </Box>
                </Box>

                <CardContent sx={{ px: 3, py: 3, display: "flex", flexDirection: "column", flexGrow: 1 }}>
                  <Typography variant="h6" fontWeight="bold" color="white" gutterBottom>
                    {project.title}
                  </Typography>
                  <Typography variant="body2" color="#94a3b8" paragraph>
                    {project.description}
                  </Typography>

                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: "auto" }}>
                    {project.tags.map((tag, i) => (
                      <Chip
                        key={i}
                        label={tag}
                        size="small"
                        sx={{
                          bgcolor: "rgba(71,85,105,0.5)",
                          color: "#cbd5e1",
                          '&:hover': {
                            bgcolor: "rgba(71,85,105,0.7)",
                            transform: "scale(1.05)",
                          },
                        }}
                      />
                    ))}
                  </Box>
                </CardContent>
              </Card>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  )
}
