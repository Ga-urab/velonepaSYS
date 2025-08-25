import React, { useState, useEffect } from 'react';
import {
  Paper,
  Box,
  Avatar,
  Typography,
  TextField,
  Button,
  Alert,
  LinearProgress,
} from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { useAuth } from '../hooks/useContext';
import { useRouter } from 'next/router';

const users = [
  { name: 'Bishal Scout', code: 'Bishal 002', password: '002Bishal@321' },
  { name: 'Sushil Scout', code: 'Sushil 001', password: 'Sushil001123@' },
  { name: 'Bimal Ad', code: 'admin', password: 'adminpass' },
  { name: 'Gaurab Dev', code: 'dev', password: 'devpass' },
    { name: 'Customer Service', code: 'customerService', password: 'service@customer' },
        { name: 'Bhawana CS', code: 'customerService', password: 'csBhawana111' },


];

export default function LoginPage() {
  const { isLoggedIn, setIsLoggedIn, setIsAdmin, setIsDev, setUserCode } = useAuth();
  const router = useRouter();

  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loadingRedirect, setLoadingRedirect] = useState(false);

  // Auto-fill from localStorage on load
  useEffect(() => {
    const savedUser = localStorage.getItem('loggedInUser');
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      setIsLoggedIn(true);
      setUserCode(parsedUser.code);
      setIsAdmin(parsedUser.code === 'admin');
      setIsDev(parsedUser.code === 'gaurab');
      router.replace('/');
    }
  }, [setIsLoggedIn, setIsAdmin, setIsDev, setUserCode, router]);

  const handleLogin = (e) => {
    e.preventDefault();

    const foundUser = users.find(
      (user) => user.code === code && user.password === password
    );

    if (foundUser) {
      // Save user without password in localStorage
      const { password, ...userWithoutPassword } = foundUser;
      localStorage.setItem('loggedInUser', JSON.stringify(userWithoutPassword));

      // Update context
      setIsLoggedIn(true);
      setUserCode(foundUser.code);
      setIsAdmin(foundUser.code === 'admin');
      setIsDev(foundUser.code === 'gaurab');

      // Show progress bar and delay redirect for smooth transition
      setLoadingRedirect(true);
      setTimeout(() => {
        if (foundUser.code === 'admin' || foundUser.code === 'gaurab') {
          router.push('/backrooms');
        } else {
          router.push('/contractorTable');
        }
      }, 1500); // 1.5 seconds delay to show progress bar
    } else {
      setLoginError('Invalid code or password');
    }
  };

  return (
    <>
      {loadingRedirect && (
        <LinearProgress
          color="primary"
          sx={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            zIndex: 1300,
          }}
        />
      )}

      <Box
        sx={{
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          bgcolor: 'background.default',
          p: 2,
          opacity: loadingRedirect ? 0.5 : 1,
          pointerEvents: loadingRedirect ? 'none' : 'auto',
          transition: 'opacity 0.3s ease',
        }}
      >
        <Paper elevation={6} sx={{ p: 4, borderRadius: 3, maxWidth: 400, width: '100%' }}>
          <Box textAlign="center" mb={3}>
            <Avatar sx={{ bgcolor: 'primary.main', mx: 'auto' }}>
              <LockOutlinedIcon />
            </Avatar>
            <Typography variant="h5" mt={1}>
              Login to Continue
            </Typography>
          </Box>

          <form onSubmit={handleLogin}>
            <TextField
              fullWidth
              label="User Code"
              variant="outlined"
              margin="normal"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              autoFocus
              required
              disabled={loadingRedirect}
            />

            <TextField
              fullWidth
              label="Password"
              type="password"
              variant="outlined"
              margin="normal"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={loadingRedirect}
            />

            {loginError && (
              <Alert severity="error" sx={{ mt: 2 }}>
                {loginError}
              </Alert>
            )}

            <Button
              fullWidth
              variant="contained"
              size="large"
              sx={{ mt: 3 }}
              type="submit"
              disabled={loadingRedirect}
            >
              Login
            </Button>
          </form>
        </Paper>
      </Box>
    </>
  );
}
