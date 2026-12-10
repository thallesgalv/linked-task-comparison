import { fmt } from "./cells";

const METRICS = [
  ["tasks", "Tasks"],
  ["rooms", "Salas"],
  ["kills", "Kills totais (todas as tasks)"],
  ["avgKills", "Média de kills por task"],
  ["maxKills", "Maior task (kills)"],
  ["exp", "EXP total na 1ª conclusão"],
  ["repeatExp", "EXP total nas repetições"],
  ["gold", "Gold total na 1ª conclusão"],
];

function Delta({ before, after }) {
  if (!before) return <span className="empty">—</span>;
  const diff = after - before;
  const pct = (diff / before) * 100;
  const sign = diff > 0 ? "+" : "";
  return (
    <span className={`delta ${diff > 0 ? "pos" : diff < 0 ? "neg" : ""}`}>
      {sign}
      {pct.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}% <span className="raw">({sign}{fmt(diff)})</span>
    </span>
  );
}

export default function SummaryTable({ before, after, counts }) {
  return (
    <table className="summary">
      <thead>
        <tr>
          <th>Métrica</th>
          <th>Antes (Old)</th>
          <th>Depois (New)</th>
          <th>Diferença</th>
        </tr>
      </thead>
      <tbody>
        {METRICS.map(([k, label]) => (
          <tr key={k}>
            <td>{label}</td>
            <td className="qty">{fmt(before[k])}</td>
            <td className="qty">{fmt(after[k])}</td>
            <td className="qty"><Delta before={before[k]} after={after[k]} /></td>
          </tr>
        ))}
        <tr>
          <td>Tasks mantidas · inéditas · removidas</td>
          <td colSpan={3} className="qty">
            {counts.kept} mantidas · <span className="tag-new">{counts.unprecedented} inéditas</span> · {counts.removed} da Old sem correspondente
          </td>
        </tr>
      </tbody>
    </table>
  );
}
