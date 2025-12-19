import { AppProvider } from "../context/AppContext.jsx";
import Component2 from "./Component2.jsx";

const Component1 = () => {
  return (
    <AppProvider>
      <Component2 />
    </AppProvider>
  );
};

export default Component1;
