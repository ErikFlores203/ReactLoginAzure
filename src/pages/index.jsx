import React from 'react';
import { Container, Typography, Paper, Grid } from '@mui/material';
// Datos de Azure
import { useMsal } from '@azure/msal-react';

export default function Home() {
  const {accounts} = useMsal()
  const data = accounts[0]
  
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Grid container spacing={3}>
        {/* Título principal */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3, textAlign: 'center' }}>
            <Typography variant="h3" gutterBottom>
              Bienvenido a mi aplicación {data?.name}
            </Typography>
            <Typography variant="subtitle1" color="text.secondary">
              Este es un ejemplo básico con React, MUI y modo oscuro/claro
            </Typography>
          </Paper>
        </Grid>

        {/* Tarjetas de contenido */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 2, height: '100%' }}>
            <Typography variant="h5" gutterBottom>
              Característica 1
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Descripción de la primera característica. Puedes poner aquí cualquier texto de ejemplo.
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 2, height: '100%' }}>
            <Typography variant="h5" gutterBottom>
              Característica 2
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Otra característica interesante. Observa cómo el tema cambia los colores automáticamente.
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 2, height: '100%' }}>
            <Typography variant="h5" gutterBottom>
              Característica 3
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Y una tercera para completar. Todo respeta el modo oscuro/claro.
            </Typography>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}
