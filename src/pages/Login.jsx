import React from 'react';
import { Container, Paper, Box, Typography, Button, CssBaseline, IconButton } from '@mui/material';
import { Brightness4, Brightness7} from '@mui/icons-material';
import MicrosoftIcon from '@mui/icons-material/Microsoft';

const Login = ({handleLogin, mode, handleMode}) => {

  return (
    <Container component="main" maxWidth="xs">
      <CssBaseline />
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Paper
          elevation={3}
          sx={{
            p: 4,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            width: '100%',
          }}
        >
        <IconButton onClick={handleMode} color="inherit">
          {mode === 'dark' ? <Brightness7 /> : <Brightness4 />}
        </IconButton>
          <Typography component="h1" variant="h5" gutterBottom align="center">
            Iniciar Sesión
          </Typography>

          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }} align="center">
            Usa tu cuenta corporativa de Microsoft
          </Typography>

          <Button
            fullWidth
            variant="contained"
            size="large"
            startIcon={<MicrosoftIcon />}
            onClick={handleLogin}
            color='primary'
            sx={{
              py: 1.5,
            }}
          >
            Iniciar sesión con Azure Entr ID
          </Button>
        </Paper>
      </Box>
    </Container>
  );
};

export default Login;