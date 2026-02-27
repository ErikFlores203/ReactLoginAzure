import React, { useState, useMemo } from "react";
import { RouterProvider } from "react-router-dom";
//Auth provider
import { useMsal } from "@azure/msal-react";
import { loginRequest } from "./authConfig";
//Styles
import { ThemeProvider, createTheme, CssBaseline, Box} from "@mui/material";
//Componentes
import Navbar from "./componentes/NavBar";
import Login from "./pages/Login";
//Routes
import router from "./routes"

export default function App() {
  const {instance, accounts} = useMsal();

  const [mode, setMode] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    if (!savedTheme) {
      localStorage.setItem("theme", "light");
      return "light";
    }
    return savedTheme;
  });

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
        },
      }),
    [mode]
  );

  const handleMode = () => {
    const newMode = mode === "dark" ? "light" : "dark";
    setMode(newMode);
    localStorage.setItem("theme", newMode);
  };

  const handleLogin = () =>{
    instance.loginRedirect(loginRequest)
  }
  const handleLogout = () =>{
    instance.setActiveAccount(null);
    instance.logoutRedirect({
      postLogoutRedirectUri: window.location.origin
    })
  }
  const isAuth = accounts.length > 0;

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {isAuth ? (
        <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <Navbar mode={mode} handleMode={handleMode} onLogout={handleLogout} />
          <Box component="main" sx={{ flexGrow: 1 }}>
            <RouterProvider router={router} />
          </Box>
        </Box>
      ) :  (
        <Login handleLogin={handleLogin} mode={mode} handleMode={handleMode} />
      )}
    </ThemeProvider>
  );
}