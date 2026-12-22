import "./App.css";
import { AppHeader } from "./components/AppHeader";
import { AppCalculator } from "./components/AppCalculator";
import { FontProvider } from "./components/FontProvider";

function App() {
  return (
    <FontProvider>
      <AppHeader />
      <AppCalculator />
    </FontProvider>
  );
}

export default App;
