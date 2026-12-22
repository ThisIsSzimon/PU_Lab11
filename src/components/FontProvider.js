import { createContext, useState } from "react";

// sposob na udostępnienie danych komponentom
export const FontContext = createContext(null);

// funkcja trzyma w stanie rozmiar czcionki i przez FontContext.Provider
// udostepnia fontSize oraz setFontSize wszystkim komponentom w srodku
// AppHeader pobiera font  const { setFontSize } = useContext(FontContext);
// i wywołuje je po kliknieciu przycisku
export function FontProvider({ children }) {
  const [fontSize, setFontSize] = useState("16px");

  return (
    <FontContext.Provider value={{ fontSize, setFontSize }}>
      <div style={{ fontSize: fontSize }}>{children}</div>
    </FontContext.Provider>
  );
}
