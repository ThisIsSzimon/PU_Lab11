export function AppCalculationHistory({ history, onRestore }) {
  return (
    <table>
      <thead>
        <tr>
          <th>A</th>
          <th>Operacja</th>
          <th>B</th>
          <th>Wynik</th>
          <th>Akcja</th>
        </tr>
      </thead>
      <tbody>
        {history.map((item, index) => (
          <tr key={index}>
            <td>{item.a}</td>
            <td>{item.operation}</td>
            <td>{item.b}</td>
            <td>{item.result}</td>
            <td>
              <button onClick={() => onRestore(index)}>Przywróć</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
