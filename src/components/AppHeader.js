import { useContext } from "react";
import { FontContext } from "./FontProvider";

export function AppHeader() {
  const { setFontSize } = useContext(FontContext);

  return (
    <header>
      <div>Szymon Kotuła</div>
      <div>
        {/* trzy przyciski zmieniające rozmiar czcionki */}
        <button
          style={{ fontSize: "12px" }}
          onClick={() => setFontSize("12px")}
        >
          A
        </button>
        <button
          style={{ fontSize: "16px" }}
          onClick={() => setFontSize("16px")}
        >
          A
        </button>
        <button
          style={{ fontSize: "24px" }}
          onClick={() => setFontSize("24px")}
        >
          A
        </button>
      </div>
    </header>
  );
}
