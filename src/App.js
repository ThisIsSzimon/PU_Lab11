import { useState } from "react";
import "./App.css";
import { AppHeader } from "./components/AppHeader";
import { AppCalculator } from "./components/AppCalculator";

function App() {
  const [fontSize, setFontSize] = useState("16px");

  return (
    <div style={{ fontSize: fontSize }}>
      <AppHeader onFontSizeChange={setFontSize} />
      <AppCalculator />
    </div>
  );
}

export default App;
