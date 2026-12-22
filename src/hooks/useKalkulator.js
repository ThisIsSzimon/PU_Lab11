import { useState, useEffect } from "react";

// odczytuje historię zapisaną w sessionStorage
export function loadHistory() {
  const saved = sessionStorage.getItem("history");
  if (saved === null) {
    return [];
  }
  return JSON.parse(saved);
}

// własny hook z logiką działań i historii obliczeń
export function useKalkulator(a, b) {
  const [history, setHistory] = useState(loadHistory);
  // po odświeżeniu wynik pochodzi z najnowszego wpisu
  const [result, setResult] = useState(() => {
    const last = loadHistory().at(-1);
    if (last) {
      return last.result;
    }
    return "";
  });

  // zapis historii po każdej zmianie
  useEffect(() => {
    sessionStorage.setItem("history", JSON.stringify(history));
  }, [history]);

  // zapisuje wynik i dodaje wpis do historii
  const saveResult = (operation, calcResult) => {
    setResult(calcResult);
    setHistory([...history, { a, b, operation, result: calcResult }]);
  };

  const add = () => {
    saveResult("+", Number(a) + Number(b));
  };

  const subtract = () => {
    saveResult("-", Number(a) - Number(b));
  };

  const multiply = () => {
    saveResult("*", Number(a) * Number(b));
  };

  const divide = () => {
    if (Number(b) === 0) {
      setResult("Nie można dzielić przez 0");
      return;
    }
    saveResult("/", Number(a) / Number(b));
  };

  // przywraca wynik i ucina historię, zwraca wybrany wpis
  const restore = (index) => {
    const item = history[index];
    setResult(item.result);
    setHistory(history.slice(0, index + 1));
    return item;
  };

  return { result, history, add, subtract, multiply, divide, restore };
}
