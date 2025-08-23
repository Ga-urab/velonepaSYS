import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'dark',
    background: {
      default: 'hsl(222.2, 84%, 4.9%)',
      paper: 'hsl(222.2, 84%, 4.9%)',
    },
    primary: {
      main: 'hsl(217.2, 91.2%, 59.8%)',
      contrastText: 'hsl(222.2, 84%, 4.9%)',
    },
    secondary: {
      main: 'hsl(217.2, 32.6%, 17.5%)',
      contrastText: 'hsl(210, 40%, 98%)',
    },
    
    text: {
      primary: 'hsl(210, 40%, 98%)',
      secondary: 'hsl(215, 20.2%, 65.1%)',
    },
  },
  shape: {
    borderRadius: 8, // 0.5rem
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: `
        html {
          scroll-behavior: smooth;
          scroll-padding-top: 80px;
        }

        ::selection {
          background: rgba(59, 130, 246, 0.3);
          color: white;
        }

        ::-webkit-scrollbar {
          width: 12px;
        }

        ::-webkit-scrollbar-track {
          background: #0f172a; /* slate-900 */
          border-radius: 6px;
        }

        ::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #3b82f6, #8b5cf6);
          border-radius: 6px;
          border: 2px solid transparent;
          background-clip: content-box;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #60a5fa, #a78bfa);
          transform: scale(1.1);
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(180deg);
          }
        }

        @keyframes pulse-glow {
          0%, 100% {
            opacity: 1;
            transform: scale(1);
            filter: brightness(1);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.05);
            filter: brightness(1.2);
          }
        }

        @keyframes gradient-shift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }

        @keyframes loading-dots {
          0%, 20% { content: ""; }
          40% { content: "."; }
          60% { content: ".."; }
          80%, 100% { content: "..."; }
        }
      `,
    },
  },
});

export default theme;
