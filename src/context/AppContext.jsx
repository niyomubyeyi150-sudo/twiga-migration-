import { createContext, useEffect, useReducer } from "react";
import { initialState, loadFromStorage } from "../data/initialState";
import { appReducer } from "./appReducer";

export const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(
    appReducer,
    initialState,
    loadFromStorage
  );

  useEffect(() => {
    localStorage.setItem("twiga", JSON.stringify(state));
  }, [state]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}