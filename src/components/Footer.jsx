import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
} from '@mui/material';

const Footer = () => {
  return (
    <AppBar position="static" color="primary" sx={{ top: 'auto', bottom: 0 }}>
      <Container maxWidth="md">
        <Toolbar>
          <Typography variant="body1" color="inherit" sx={{ flexGrow: 1 }}>
            &copy; {new Date().getFullYear()} MyApp
          </Typography>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Footer;