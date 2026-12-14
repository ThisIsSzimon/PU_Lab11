import { useState, useEffect } from "react";
import { AppActionButton } from "./AppActionButton";
import { AppCalculationHistory } from "./AppCalculationHistory";

export function AppCalculator() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [result, setResult] = useState("");
  const [comparison, setComparison] = useState("");
  const [history, setHistory] = useState([]);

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

  const calculate = (operation) => {
    if (isEmpty) return;

    const numA = Number(a);
    const numB = Number(b);
    let calcResult;

    if (operation === "+") {
      calcResult = numA + numB;
    }
    if (operation === "-") {
      calcResult = numA - numB;
    }
    if (operation === "*") {
      calcResult = numA * numB;
    }
    if (operation === "/") {
      if (numB === 0) {
        setResult("Nie można dzielić przez 0");
        return;
      }
      calcResult = numA / numB;
    }

    setResult(calcResult);
    setHistory([
      ...history,
      { a, b, operation, result: calcResult, comparison },
    ]);
  };

  const restoreHistory = (index) => {
    const item = history[index];
    setA(item.a);
    setB(item.b);
    setResult(item.result);
    setComparison(item.comparison);
    setHistory(history.slice(0, index + 1));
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
          onClick={() => calculate("+")}
          disabled={isEmpty}
        />
        <AppActionButton
          label="-"
          onClick={() => calculate("-")}
          disabled={isEmpty}
        />
        <AppActionButton
          label="*"
          onClick={() => calculate("*")}
          disabled={isEmpty}
        />
        <AppActionButton
          label="/"
          onClick={() => calculate("/")}
          disabled={isEmpty}
        />
      </div>
      <AppCalculationHistory history={history} onRestore={restoreHistory} />
    </div>
  );
}
