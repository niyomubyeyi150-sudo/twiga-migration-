import { useEffect } from "react";
import { useSelector } from "react-redux";
import LoginPage from "./components/LoginPage";
import Dashboard from "./components/Dashboard";

export default function App() {
  const theme = useSelector((state) => state.ui.theme);
  const isAuthenticated = useSelector(
    (state) => state.auth.isAuthenticated
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  return isAuthenticated ? <Dashboard /> : <LoginPage />;
}