import { 
  ThemeProvider, createTheme, CssBaseline, Box, AppBar, Toolbar, Typography, Container, Link, IconButton, Grid
} from '@mui/material';
import { Security as SecurityIcon, GitHub as GitHubIcon } from '@mui/icons-material';
import AnalyzerDashboard from './components/AnalyzerDashboard';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#4f46e5',
      light: '#818cf8',
      dark: '#3730a3',
    },
    secondary: {
      main: '#0f766e',
    },
    background: {
      default: '#f8fafc',
      paper: '#ffffff',
    },
    text: {
      primary: '#1e293b',
      secondary: '#64748b',
    },
    success: { main: '#059669' },
    warning: { main: '#d97706' },
    error: { main: '#dc2626' },
    info: { main: '#0284c7' },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontFamily: '"Outfit", sans-serif', fontWeight: 800, letterSpacing: 0 },
    h2: { fontFamily: '"Outfit", sans-serif', fontWeight: 700 },
    h3: { fontFamily: '"Outfit", sans-serif', fontWeight: 700 },
    h4: { fontFamily: '"Outfit", sans-serif', fontWeight: 600 },
    h5: { fontFamily: '"Outfit", sans-serif', fontWeight: 600 },
    h6: { fontFamily: '"Outfit", sans-serif', fontWeight: 600 },
    subtitle1: { fontWeight: 500 },
    subtitle2: { fontWeight: 600 },
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(255, 255, 255, 0.86)',
          backdropFilter: 'blur(18px)',
          color: '#1e293b',
          borderBottom: '1px solid rgba(148, 163, 184, 0.2)',
          boxShadow: '0 12px 30px -26px rgba(15, 23, 42, 0.4)',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          borderRadius: 8,
          fontFamily: '"Outfit", sans-serif',
          transition: 'transform 180ms ease, box-shadow 180ms ease, background 180ms ease',
        },
        containedPrimary: {
          background: 'linear-gradient(135deg, #2563eb 0%, #4f46e5 55%, #0f766e 100%)',
          color: '#ffffff',
          boxShadow: '0 14px 28px -18px rgba(79, 70, 229, 0.75)',
          '&:hover': {
            background: 'linear-gradient(135deg, #1d4ed8 0%, #4338ca 55%, #0d9488 100%)',
            boxShadow: '0 18px 32px -16px rgba(79, 70, 229, 0.85)',
            transform: 'translateY(-1px)',
          }
        }
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          border: '1px solid rgba(148, 163, 184, 0.24)',
          boxShadow: '0 18px 40px -34px rgba(15, 23, 42, 0.45)',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8,
            backgroundColor: '#ffffff',
            '& fieldset': {
              borderColor: '#e2e8f0',
            },
            '&:hover fieldset': {
              borderColor: '#cbd5e1',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#4f46e5',
            },
          },
        },
      },
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      
      {/* Header */}
      <AppBar position="sticky" elevation={0}>
        <Container maxWidth="xl">
          <Toolbar disableGutters sx={{ minHeight: { xs: 64, sm: 72 } }}>
            <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
              <Box sx={{ display: 'grid', placeItems: 'center', width: 40, height: 40, borderRadius: 2, mr: 1.5, color: '#fff', background: 'linear-gradient(135deg, #2563eb, #4f46e5 55%, #0f766e)' }}>
                <SecurityIcon sx={{ fontSize: 24 }} />
              </Box>
              <Typography variant="h5" component="div" sx={{ fontWeight: 800 }} className="gradient-text">
                CyberShield
              </Typography>
            </Box>
            
            <Box sx={{ display: { xs: 'none', sm: 'flex' }, alignItems: 'center', gap: 3 }}>
              <Link href="#" color="text.secondary" underline="none" sx={{ fontWeight: 500, '&:hover': { color: 'primary.main' } }}>
                Features
              </Link>
              <Link href="#" color="text.secondary" underline="none" sx={{ fontWeight: 500, '&:hover': { color: 'primary.main' } }}>
                Documentation
              </Link>
              <IconButton color="inherit" sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main' } }}>
                <GitHubIcon />
              </IconButton>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Main Content Area */}
      <Box sx={{ flex: '1 0 auto', background: 'linear-gradient(180deg, #f8fafc 0%, #eef6ff 42%, #f8fafc 100%)' }}>
        <AnalyzerDashboard />
      </Box>

      {/* Footer */}
      <Box component="footer" sx={{ bgcolor: '#ffffff', borderTop: '1px solid rgba(148, 163, 184, 0.22)', py: 5, mt: 'auto' }}>
        <Container maxWidth="lg">
          <Grid container spacing={4} justifyContent="space-between" alignItems="center">
            <Grid item xs={12} md={6}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <SecurityIcon sx={{ color: 'text.secondary', mr: 1 }} />
                <Typography variant="h6" color="text.primary">
                  CyberShield
                </Typography>
              </Box>
              <Typography variant="body2" color="text.secondary">
                Designed for advanced web performance profiling and technical health intelligence.
              </Typography>
            </Grid>
            <Grid item xs={12} md={6} sx={{ textAlign: { xs: 'left', md: 'right' } }}>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                <Link href="#" color="inherit" underline="hover" sx={{ mr: 2 }}>Privacy Policy</Link>
                <Link href="#" color="inherit" underline="hover">Terms of Service</Link>
              </Typography>
              <Typography variant="body2" color="text.secondary">
                © {new Date().getFullYear()} CyberShield Platform. All rights reserved.
              </Typography>
            </Grid>
          </Grid>
        </Container>
      </Box>

    </ThemeProvider>
  );
}

export default App;
