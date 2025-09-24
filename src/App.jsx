import styled, { ThemeProvider } from "styled-components";
import {
  AuthContextProvider,
  Dark,
  GlobalStyles,
  Light,
  MyRoutes,
  useThemeStore,
  useUsuariosStore,
} from "./index";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

function App() {
  const { setTheme } = useThemeStore();
  const { datausuarios } = useUsuariosStore();
  const location = useLocation();

  // 🔹 Siempre empieza en Light por defecto
  const themeStyle = datausuarios?.tema === "dark" ? Dark : Light;

  useEffect(() => {
    if (location.pathname === "/login") {
      setTheme({
        tema: "light",
        style: Light,
      });
    } else {
      if (datausuarios) {
        const style = datausuarios?.tema === "dark" ? Dark : Light;
        setTheme({
          tema: datausuarios?.tema ?? "light",
          style,
        });
      } else {
        // 🔹 Si no hay usuario todavía, forzamos Light
        setTheme({
          tema: "light",
          style: Light,
        });
      }
    }
  }, [datausuarios, location.pathname, setTheme]);

  return (
    <ThemeProvider theme={themeStyle}>
      <AuthContextProvider>
        <GlobalStyles />
        <MyRoutes />
        <ReactQueryDevtools initialIsOpen={true} />
      </AuthContextProvider>
    </ThemeProvider>
  );
}

export default App;
