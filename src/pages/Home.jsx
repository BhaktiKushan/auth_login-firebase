import React from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  CssBaseline,
} from '@mui/material';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <>
      <CssBaseline />
      <Box
        className="hero-section"
        sx={{
          height: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          color: 'white',
        }}
      >
        <Container maxWidth="md">
          <Typography
            variant="h1"
            component="h1"
            gutterBottom
            sx={{ fontFamily: 'Jost, sans-serif', fontWeight: 700 }}
          >
            Welcome to MyApp
          </Typography>
          <Typography
            variant="h5"
            component="p"
            gutterBottom
            sx={{ fontFamily: 'Jost, sans-serif' }}
          >
            The best place to manage your projects and tasks.
          </Typography>
          <Box sx={{ mt: 4 }}>
            <Button
              variant="contained"
              color="primary"
              size="large"
              component={Link}
              to="/register"
              sx={{ mr: 2 }}
            >
              Get Started
            </Button>
            <Button
              variant="outlined"
              color="inherit"
              size="large"
              component={Link}
              to="/login"
            >
              Login
            </Button>
          </Box>
        </Container>
      </Box>
    </>
  );
};

export default Home;