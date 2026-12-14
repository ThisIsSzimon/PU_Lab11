//
export function AppHeader({ onFontSizeChange }) {
  return (
    <header>
      <div>Szymon Kotuła</div>
      <div>
        {/* trzy przyciski zmieniające rozmiar czcionki */}
        <button
          style={{ fontSize: "12px" }}
          onClick={() => onFontSizeChange("12px")}
        >
          A
        </button>
        <button
          style={{ fontSize: "16px" }}
          onClick={() => onFontSizeChange("16px")}
        >
          A
        </button>
        <button
          style={{ fontSize: "24px" }}
          onClick={() => onFontSizeChange("24px")}
        >
          A
        </button>
      </div>
    </header>
  );
}
