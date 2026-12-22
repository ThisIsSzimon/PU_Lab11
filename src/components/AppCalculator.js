import { useState, useEffect } from "react";
import { AppActionButton } from "./AppActionButton";
import { AppCalculationHistory } from "./AppCalculationHistory";
import { useKalkulator } from "../hooks/useKalkulator";

export function AppCalculator() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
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

  const restoreHistory = (index) => {
    const item = restore(index);
    setA(item.a);
    setB(item.b);
  };

  return (
    <div>
      <div>
        <label>A: </label>
        <input type="number" value={a} onChange={(e) => setA(e.target.value)} />
      </div>
      <div>
        <label>B: </label>
        <input type="number" value={b} onChange={(e) => setB(e.target.value)} />
      </div>
      <div>
        <label>Wynik: </label>
        <input type="text" value={result} readOnly />
      </div>
      <div>
        <label>Porównanie: </label>
        <input type="text" value={comparison} readOnly />
      </div>
      <div>
        <AppActionButton
          label="+"
          onClick={add}
          disabled={isEmpty}
        />
        <AppActionButton
          label="-"
          onClick={subtract}
          disabled={isEmpty}
        />
        <AppActionButton
          label="*"
          onClick={multiply}
          disabled={isEmpty}
        />
        <AppActionButton
          label="/"
          onClick={divide}
          disabled={isEmpty}
        />
      </div>
      <AppCalculationHistory history={history} onRestore={restoreHistory} />
    </div>
  );
}
