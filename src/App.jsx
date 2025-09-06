import React, { useState, useEffect } from 'react';
import {
  CssBaseline,
  ThemeProvider,
  Box,
} from '@mui/material';
import { auth } from './firebase';
import { onAuthStateChanged } from 'firebase/auth';
import Navbar from './components/Navbar';
import AppRouter from './components/AppRouter';
import Footer from './components/Footer';
import theme from './theme';

const App = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
    });
    return () => unsubscribe();
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar user={user} />
        <Box component="main" sx={{ flexGrow: 1 }}>
          <AppRouter user={user} />
        </Box>
        <Footer />
      </Box>
    </ThemeProvider>
  );
};

export default App;