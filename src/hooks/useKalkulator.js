import { useState } from "react";

// własny hook z logiką działań i historii obliczeń
export function useKalkulator(a, b) {
  const [result, setResult] = useState("");
  const [history, setHistory] = useState([]);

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
