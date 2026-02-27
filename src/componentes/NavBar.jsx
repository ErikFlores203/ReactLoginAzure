import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Button,
} from '@mui/material';
import { Brightness4, Brightness7, Menu as MenuIcon } from '@mui/icons-material';
import LogoutIcon from '@mui/icons-material/Logout';

export default function Navbar({ mode, handleMode, onLogout }) {
  return (
    <AppBar position="static" color="default" enableColorOnDark>
      <Toolbar>
        {/* Menú hamburguesa (opcional) */}
        <IconButton edge="start" color="inherit" aria-label="menu" sx={{ mr: 2 }}>
          <MenuIcon />
        </IconButton>

        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Mi App
        </Typography>

        {/* Botones de navegación */}
        <Button color="inherit">Inicio</Button>
        <Button color="inherit">Acerca</Button>
        <Button color="inherit">Contacto</Button>

        {/* Botón de cambio de tema */}
        <IconButton onClick={handleMode} color="inherit">
          {mode === 'dark' ? <Brightness7 /> : <Brightness4 />}
        </IconButton>
        {/* Botón de Logout */}
        <IconButton onClick={onLogout} color="inherit">
          {<LogoutIcon />}
        </IconButton>
      </Toolbar>
    </AppBar>
  );
}