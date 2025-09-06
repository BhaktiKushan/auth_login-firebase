import React, { useState } from 'react';
import {
  Typography,
  Container,
  TextField,
  Button,
  Card,
  CardContent,
  Grid,
} from '@mui/material';
import { useAuthState } from 'react-firebase-hooks/auth';
import { getAuth } from 'firebase/auth';

const User = () => {
  const auth = getAuth();
  const [user] = useAuthState(auth);
  const [name, setName] = useState(user?.displayName || '');
  const [email, setEmail] = useState(user?.email || '');
  const [isEditing, setIsEditing] = useState(false);

  const handleUpdate = () => {
    // Implement user details update logic here
    console.log('Updating user details...');
    setIsEditing(false);
  };

  return (
    <Container>
      <Typography variant="h4" component="h1" gutterBottom>
        User Profile
      </Typography>
      <Card>
        <CardContent>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                label="Name"
                fullWidth
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={!isEditing}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="Email"
                fullWidth
                value={email}
                disabled
              />
            </Grid>
          </Grid>
          {isEditing ? (
            <Button
              variant="contained"
              color="primary"
              onClick={handleUpdate}
              sx={{ mt: 2 }}
            >
              Save
            </Button>
          ) : (
            <Button
              variant="outlined"
              color="primary"
              onClick={() => setIsEditing(true)}
              sx={{ mt: 2 }}
            >
              Edit
            </Button>
          )}
        </CardContent>
      </Card>
    </Container>
  );
};

export default User;
