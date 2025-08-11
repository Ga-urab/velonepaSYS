import React, { useState, useEffect } from 'react';
import {
  Paper,
  Box,
  Avatar,
  Typography,
  TextField,
  Button,
  Alert,
} from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { useAuth } from '../hooks/useContext'; // adjust path
import { useRouter } from 'next/router';

const users = [
  { name: 'Bishal', code: 'Bishal 002', password: '002Bishal@321' },
  { name: 'Sushil', code: 'Sushil 001', password: 'Sushil001123@' },
  { name: 'Admin', code: 'admin', password: 'adminpass' },
  { name: 'Gaurab', code: 'gaurab', password: 'devpass' },
];

export default function LoginPage() {
  const { isLoggedIn, setIsLoggedIn, setIsAdmin, setIsDev, setUserCode } = useAuth();
  const router = useRouter();

  // Redirect logged-in user immediately
  useEffect(() => {
    if (isLoggedIn) {
      router.replace('/');
    }
  }, [isLoggedIn, router]);

  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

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

      // Redirect based on role
      if (foundUser.code === 'admin' || foundUser.code === 'gaurab') {
        router.push('/backrooms');
      } else {
        router.push('/contractorTable');
      }
    } else {
      setLoginError('Invalid code or password');
    }
  };

  return (
    <Box
      sx={{
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'background.default',
        p: 2,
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
          >
            Login
          </Button>
        </form>
      </Paper>
    </Box>
  );
}
