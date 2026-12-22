import { useState, useEffect, useReducer } from "react";
import { AppActionButton } from "./AppActionButton";
import { AppCalculationHistory } from "./AppCalculationHistory";
import { useKalkulator, loadHistory } from "../hooks/useKalkulator";

// reducer komunikatu o ostatniej czynności
function statusReducer(status, action) {
  switch (action.type) {
    case "CHANGE_A":
      return "Zmodyfikowano wartość liczby A";
    case "CHANGE_B":
      return "Zmodyfikowano wartość liczby B";
    case "CALCULATE":
      return "Wykonano obliczenia";
    case "RESTORE":
      return "Przywrócono historyczny stan";
    default:
      return status;
  }
}

export function AppCalculator() {
  const [status, dispatch] = useReducer(statusReducer, "Brak");
  // po odświeżeniu A i B pochodzą z najnowszego wpisu
  const [a, setA] = useState(() => {
    const last = loadHistory().at(-1);
    if (last) {
      return last.a;
    }
    return "";
  });
  const [b, setB] = useState(() => {
    const last = loadHistory().at(-1);
    if (last) {
      return last.b;
    }
    return "";
  });
  const [comparison, setComparison] = useState("");
  const { result, history, add, subtract, multiply, divide, restore } =
    useKalkulator(a, b);

  const isEmpty = a === "" || b === "";

  useEffect(() => {
    if (isEmpty) {
      setComparison("");
    } else if (Number(a) > Number(b)) {
      setComparison("A > B");
    } else if (Number(a) < Number(b)) {
      setComparison("A < B");
    } else {
      setComparison("A == B");
    }
  }, [a, b, isEmpty]);

  const changeA = (e) => {
    setA(e.target.value);
    dispatch({ type: "CHANGE_A" });
  };

  const changeB = (e) => {
    setB(e.target.value);
    dispatch({ type: "CHANGE_B" });
  };

  const calculate = (operation) => {
    operation();
    dispatch({ type: "CALCULATE" });
  };

  const restoreHistory = (index) => {
    const item = restore(index);
    setA(item.a);
    setB(item.b);
    dispatch({ type: "RESTORE" });
  };

  return (
    <div>
      <div>
        <label>A: </label>
        <input type="number" value={a} onChange={changeA} />
      </div>
      <div>
        <label>B: </label>
        <input type="number" value={b} onChange={changeB} />
      </div>
      <div>
        <label>Wynik: </label>
        <input type="text" value={result} readOnly />
      </div>
      <div>
        <label>Porównanie: </label>
        <input type="text" value={comparison} readOnly />
      </div>
      <div>Ostatnia czynność: {status}</div>
      <div>
        <AppActionButton
          label="+"
          onClick={() => calculate(add)}
          disabled={isEmpty}
        />
        <AppActionButton
          label="-"
          onClick={() => calculate(subtract)}
          disabled={isEmpty}
        />
        <AppActionButton
          label="*"
          onClick={() => calculate(multiply)}
          disabled={isEmpty}
        />
        <AppActionButton
          label="/"
          onClick={() => calculate(divide)}
          disabled={isEmpty}
        />
      </div>
      <AppCalculationHistory history={history} onRestore={restoreHistory} />
    </div>
  );
}
