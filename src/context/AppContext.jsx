import { createContext } from "react";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const a = "Value A";
  const b = "Value B";
  const c = "Value C";
  const d = "Value D";
  const e = "Value E";
  const f = "Value F";

  return (
    <AppContext.Provider value={{ a, b, c, d, e, f }}>
      {children}
    </AppContext.Provider>
  );
};
