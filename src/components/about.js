import { Users, Award, Clock, Target } from "lucide-react"
import { Box, Typography, Grid, Paper, useTheme } from "@mui/material"
import { useScrollAnimation } from "../hooks/useScrollAnimation"

export function About() {
  const theme = useTheme()
  const { elementRef: titleRef, isVisible: titleVisible } = useScrollAnimation()
  const { elementRef: statsRef, isVisible: statsVisible } = useScrollAnimation()
  const { elementRef: contentRef, isVisible: contentVisible } = useScrollAnimation()

  const stats = [
    { icon: Users, label: "Happy Clients", value: "150+", color: theme.palette.primary.light },
    { icon: Award, label: "Trips Completed", value: "2000+", color: theme.palette.success.light },
    { icon: Clock, label: "Days Experience", value: "10+", color: theme.palette.secondary.light },
    { icon: Target, label: "Success Rate", value: "98%", color: theme.palette.warning.light },
  ]

  return (
<Box
  component="section"
  id="about"
  sx={{
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: 'rgba(15,23,42,0.5)',
    px: 2,
  }}
>
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to bottom, transparent, rgba(59,130,246,0.05), transparent)',
          zIndex: 0,
        }}
      />

      <Box sx={{ maxWidth: '1280px', mx: 'auto', px: { xs: 2, sm: 3, lg: 4 }, position: 'relative', zIndex: 1 }}>
        <Box ref={titleRef} textAlign="center" mb={8}>
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '2rem', md: '3.5rem' },
              fontWeight: 'bold',
              mb: 3,
              background: 'linear-gradient(to right, #60a5fa, #a78bfa, #f472b6)',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
              opacity: titleVisible ? 1 : 0,
              transform: titleVisible ? 'translateY(0)' : 'translateY(40px)',
              transition: 'all 1s ease'
            }}
          >
            About VeloNepa
          </Typography>
          <Typography
            variant="body1"
            sx={{
              maxWidth: '900px',
              mx: 'auto',
              color: 'rgb(148,163,184)',
              fontSize: '1.25rem',
              lineHeight: 1.75,
              opacity: titleVisible ? 1 : 0,
              transform: titleVisible ? 'translateY(0)' : 'translateY(40px)',
              transition: 'all 1s ease 0.3s'
            }}
          >
At Velonepa, we are building a trusted platform that connects people, purpose, and progress. As a growing service provider in Nepal’s mobility space, we proudly support reliable transportation solutions through our valued partnership with Yango — a global champion in ride-hailing.          </Typography>
        </Box>

<Grid
  ref={statsRef}
  container
  spacing={4}
  mb={8}
  justifyContent="center"
  alignItems="center"
>
          {stats.map((stat, index) => (
            <Grid item xs={12} md={6} lg={3} key={index}>
              <Paper
                elevation={4}
                sx={{
                  position: 'relative',
                  backdropFilter: 'blur(6px)',
                  px: 3,
                  py: 5,
                  width: 250,
                  textAlign: 'center',
                  cursor: 'pointer',
                  transform: statsVisible ? 'translateY(0)' : 'translateY(40px)',
                  opacity: statsVisible ? 1 : 0,
                  transition: 'all 0.5s ease',
                  transitionDelay: `${index * 150}ms`,
                  backgroundColor: 'rgba(30,41,59,0.5)',
                  '&:hover': {
                    transform: 'scale(1.05) translateY(-8px)',
                    backgroundColor: 'rgba(30,41,59,0.7)',
                  },
                }}
              >
                <Box
                  sx={{
                    p: 1.5,
                    mb: 2,
                    display: 'inline-flex',
                    borderRadius: 4,
                    backgroundColor: 'rgba(51,65,85,0.5)',
                    transition: 'transform 0.3s',
                    '&:hover': { transform: 'scale(1.1)' },
                  }}
                >
                  <stat.icon size={32} color={stat.color} />
                </Box>
                <Typography variant="h4" fontWeight="bold" color="white" mb={1}>{stat.value}</Typography>
                <Typography variant="body2" sx={{ color: 'rgb(148,163,184)' }}>{stat.label}</Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>

   <Box
  ref={contentRef}
  sx={{
    display: 'flex',
    flexDirection: { xs: 'column', md: 'row' },  // stack on small screens, side-by-side on md+
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,  // space between left and right
    opacity: contentVisible ? 1 : 0,
    transition: 'opacity 1s ease',
  }}
>
  {/* Left Side: Our Mission */}
  <Box
    sx={{
      flex: 1,
      maxWidth: 600,
      textAlign: 'left',
      transform: contentVisible ? 'translateX(0)' : 'translateX(-40px)',
      transition: 'transform 1s ease',
      color: 'white',
    }}
  >
    <Typography variant="h4" fontWeight="bold" mb={3}>
      Our Mission
    </Typography>
    <Typography color="rgb(203,213,225)" mb={3} lineHeight={1.8}>
To revolutionize mobility in Nepal by delivering smart, scalable fleet management and driver solutions in partnership with Yango. We are committed to building a reliable driver network, optimizing operations through technology, and driving sustainable growth for the future of urban transportation.    </Typography>
    <Typography color="rgb(203,213,225)" lineHeight={1.8}>
      Our team combines experienced management professionals, technical experts with creative vision to deliver solutions that are not just functional, but exceptional. We're committed to pushing the boundaries of what's possible in the digital and physical realm.
    </Typography>
  </Box>

  {/* Right Side: Stats Grid */}
<Box
  sx={{
    flex: 1,
    maxWidth: 600,
    transform: contentVisible ? 'translateX(0)' : 'translateX(40px)',
    transition: 'transform 1s ease',
  }}
>
  <Paper
    sx={{
      borderRadius: 6,
      p: 4,
      background:
        'linear-gradient(to bottom right, rgba(59,130,246,0.2), rgba(168,85,247,0.2))',
      backdropFilter: 'blur(6px)',
      border: '1px solid rgba(100,116,139,0.4)',
      transition: 'transform 0.5s ease',
      '&:hover': {
        transform: 'scale(1.05)',
      },
      display: 'flex',
      flexWrap: 'wrap',
      gap: 2,
      justifyContent: 'center',
    }}
  >
    {[
      { value: '24/7', label: 'Customer Service', color: theme.palette.primary.light },
      { value: 'Peak', label: 'Agility', color: theme.palette.success.light },
      { value: 'Maximum', label: 'Growth', color: theme.palette.secondary.light },
      { value: '100%', label: 'Trust', color: theme.palette.warning.light },
    ].map((item, index) => (
      <Paper
        key={index}
        elevation={1}
        sx={{
          flexBasis: 'calc(50% - 8px)', // two items per row with gap accounted
          backgroundColor: 'rgba(30,41,59,0.5)',
          textAlign: 'center',
          p: 2,
          borderRadius: 4,
          transition: 'all 0.3s ease',
          '&:hover': {
            transform: 'scale(1.05)',
            backgroundColor: 'rgba(30,41,59,0.7)',
          },
        }}
      >
        <Typography variant="h6" fontWeight="bold" color={item.color}>
          {item.value}
        </Typography>
        <Typography variant="body2" sx={{ color: 'rgb(148,163,184)' }}>
          {item.label}
        </Typography>
      </Paper>
    ))}
  </Paper>
</Box>

</Box>


      </Box>
    </Box>
  )
}
