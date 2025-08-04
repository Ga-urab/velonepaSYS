'use client'

import { useEffect, useState } from 'react'
import { Box, Typography, Button, Stack, Container, GlobalStyles } from '@mui/material'
import { ChevronDown, Code, Zap, Globe, Sparkles, TrendingUp, Target, Megaphone } from 'lucide-react'

export function Hero() {
  const [mounted, setMounted] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    setMounted(true)
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <>
      {/* Global keyframes for twinkle animation */}
      <GlobalStyles
        styles={{
          '@keyframes twinkle': {
            '0%, 100%': { opacity: 0.6 },
            '50%': { opacity: 0.2 },
          },
        }}
      />

      <Box
        component="section"
        id="home"
        sx={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Background */}
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            backgroundColor: '#0f172a',
            zIndex: 0,
            overflow: 'hidden',
          }}
        >
          {/* Starry Background */}
 <Box
  sx={{
    position: 'absolute',
    width: '100%',
    height: '100%',
    backgroundImage: `
      radial-gradient(2px 2px at 5% 10%, white 100%, transparent 0),
      radial-gradient(2px 2px at 10% 20%, white 100%, transparent 0),
      radial-gradient(2px 2px at 15% 70%, white 100%, transparent 0),
      radial-gradient(2px 2px at 20% 40%, white 100%, transparent 0),
      radial-gradient(2px 2px at 25% 80%, white 100%, transparent 0),
      radial-gradient(2px 2px at 30% 30%, white 100%, transparent 0),
      radial-gradient(2px 2px at 35% 90%, white 100%, transparent 0),
      radial-gradient(2px 2px at 40% 60%, white 100%, transparent 0),
      radial-gradient(2px 2px at 45% 15%, white 100%, transparent 0),
      radial-gradient(2px 2px at 50% 50%, white 100%, transparent 0),
      radial-gradient(2px 2px at 55% 70%, white 100%, transparent 0),
      radial-gradient(2px 2px at 60% 10%, white 100%, transparent 0),
      radial-gradient(2px 2px at 65% 40%, white 100%, transparent 0),
      radial-gradient(2px 2px at 70% 30%, white 100%, transparent 0),
      radial-gradient(2px 2px at 75% 90%, white 100%, transparent 0),
      radial-gradient(2px 2px at 80% 60%, white 100%, transparent 0),
      radial-gradient(2px 2px at 85% 20%, white 100%, transparent 0),
      radial-gradient(2px 2px at 90% 70%, white 100%, transparent 0),
      radial-gradient(2px 2px at 95% 40%, white 100%, transparent 0),
      radial-gradient(2px 2px at 98% 85%, white 100%, transparent 0),
      radial-gradient(2px 2px at 88% 10%, white 100%, transparent 0),
      radial-gradient(2px 2px at 78% 50%, white 100%, transparent 0),
      radial-gradient(2px 2px at 68% 75%, white 100%, transparent 0),
      radial-gradient(2px 2px at 58% 35%, white 100%, transparent 0),
      radial-gradient(2px 2px at 48% 90%, white 100%, transparent 0),
      radial-gradient(2px 2px at 38% 20%, white 100%, transparent 0),
      radial-gradient(2px 2px at 28% 65%, white 100%, transparent 0),
      radial-gradient(2px 2px at 18% 45%, white 100%, transparent 0),
      radial-gradient(2px 2px at 8% 75%, white 100%, transparent 0),
      radial-gradient(2px 2px at 95% 95%, white 100%, transparent 0),
      radial-gradient(2px 2px at 50% 5%, white 100%, transparent 0),
      radial-gradient(2px 2px at 5% 95%, white 100%, transparent 0)
    `,
    backgroundRepeat: 'no-repeat',
    backgroundSize: 'cover',
    opacity: 0.6,
    animation: 'twinkle 5s infinite',
  }}
/>


          {/* Grid Overlay */}
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              backgroundImage: "url('/grid.svg')",
              backgroundPosition: 'center',
              maskImage: 'linear-gradient(180deg, white, rgba(255,255,255,0))',
              WebkitMaskImage: 'linear-gradient(180deg, white, rgba(255,255,255,0))',
            }}
          />

          {/* Cursor Glow */}
          <Box
            sx={{
              position: 'absolute',
              width: 384,
              height: 384,
              background: 'linear-gradient(to right, rgba(59,130,246,0.2), rgba(168,85,247,0.2))',
              borderRadius: '50%',
              filter: 'blur(48px)',
              transition: 'all 1s ease-out',
              left: mousePosition.x - 192,
              top: mousePosition.y - 192,
            }}
          />
        </Box>

        {/* Foreground Content */}
        <Container sx={{ zIndex: 2, textAlign: 'center' }}>
          <Stack spacing={4} sx={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateY(0)' : 'translateY(40px)',
            transition: 'all 1.5s ease',
          }}>
            {/* Icons */}
            <Stack direction="row" spacing={4} justifyContent="center">
              {[TrendingUp, Target, Megaphone].map((Icon, i) => (
                <Box
                  key={i}
                  sx={{
                    p: 2,
                    borderRadius: 4,
                    bgcolor: 'rgba(30,41,59,0.5)',
                    backdropFilter: 'blur(6px)',
                    border: '1px solid rgba(51,65,85,0.5)',
                    transition: 'all 0.5s',
                    '&:hover': {
                      borderColor: 'rgba(100,116,139,1)',
                      transform: 'scale(1.1) rotate(6deg)',
                    },
                  }}
                >
                  <Icon size={40} color={['#3b82f6', '#facc15', '#10b981'][i]} />
                </Box>
              ))}
            </Stack>

            {/* Title */}
<Box
  sx={{
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    flexWrap: 'wrap',
    position: 'relative',
  }}
>
  <Typography
    variant="h2"
    sx={{
      fontSize: { xs: '2.5rem', md: '4.5rem' },
      fontWeight: 'bold',
      color: 'white',
    }}
  >
    We are
  </Typography>

  <Box
    component="img"
    src="/herologo.png"
    alt="VeloNepa Logo"
    sx={{
      height: { xs: 50, md: 80 },
      objectFit: 'contain',
    }}
  />

  <Sparkles style={{ position: 'absolute', top: -20, right: -20 }} color="#facc15" />
</Box>

<Box
  sx={{
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 1,
    mt: 2,
    flexWrap: 'wrap',
  }}
>
  <Typography variant="h5" sx={{ color: 'text.secondary' }}>
    An Official Partner of
  </Typography>

  <Box
    component="img"
    src="/yango.png"
    alt="Yango Logo"
    sx={{
      height: { xs: 30, md: 40 },
      objectFit: 'contain',
    }}
  />
</Box>


          

            {/* Buttons */}
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} justifyContent="center">
              <Button
                onClick={scrollToAbout}
                size="large"
                sx={{
                  px: 5,
                  py: 2,
                  borderRadius: '16px',
                  fontSize: '1.1rem',
                  color: 'white',
                  background: 'linear-gradient(to right, #3b82f6, #8b5cf6)',
                  boxShadow: '0 10px 20px rgba(59,130,246,0.3)',
                  '&:hover': {
                    background: 'linear-gradient(to right, #2563eb, #7c3aed)',
                    boxShadow: '0 10px 30px rgba(59,130,246,0.4)',
                    transform: 'scale(1.05)',
                  },
                }}
              >
                Explore Our Work →
              </Button>

              <Button
                variant="outlined"
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                size="large"
                sx={{
                  px: 5,
                  py: 2,
                  borderRadius: '16px',
                  fontSize: '1.1rem',
                  color: 'text.secondary',
                  borderColor: 'rgba(148,163,184,0.5)',
                  backdropFilter: 'blur(4px)',
                  '&:hover': {
                    backgroundColor: 'rgba(51,65,85,0.5)',
                    borderColor: 'rgba(148,163,184,0.8)',
                    transform: 'scale(1.05)',
                  },
                }}
              >
                Get In Touch ✨
              </Button>
            </Stack>
          </Stack>
        </Container>

        {/* Scroll Indicator */}
        <Box
          onClick={scrollToAbout}
          sx={{
            position: 'absolute',
            bottom: 32,
            left: '50%',
            transform: 'translateX(-50%)',
            cursor: 'pointer',
            animation: 'bounce 2s infinite',
          }}
        >
          <Box
            sx={{
              p: 1.5,
              borderRadius: '50%',
              bgcolor: 'rgba(30,41,59,0.5)',
              backdropFilter: 'blur(6px)',
              border: '1px solid rgba(51,65,85,0.5)',
              transition: 'all 0.3s',
              '&:hover': {
                borderColor: 'rgba(100,116,139,1)',
                transform: 'scale(1.1)',
              },
            }}
          >
            <ChevronDown size={24} color="#94a3b8" />
          </Box>
        </Box>
      </Box>
    </>
  )
}
