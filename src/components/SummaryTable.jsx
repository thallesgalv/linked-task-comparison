import { fmt, short } from "./cells";

const METRICS = [
  ["tasks", "Tasks"],
  ["rooms", "Salas"],
  ["kills", "Kills totais (todas as tasks)", short],
  ["avgKills", "Média de kills por task", short],
  ["maxKills", "Maior task (kills)", short],
  ["exp", "EXP total na 1ª conclusão", short],
  ["repeatExp", "EXP total nas repetições", short],
  ["gold", "Gold total na 1ª conclusão", short],
  ["repeatGold", "Gold total nas repetições", short],
];

function Delta({ before, after, format }) {
  if (!before) return <span className="empty">{after ? `novo (+${format(after)})` : "—"}</span>;
  const diff = after - before;
  const pct = (diff / before) * 100;
  const sign = diff > 0 ? "+" : "";
  return (
    <span className={`delta ${diff > 0 ? "pos" : diff < 0 ? "neg" : ""}`}>
      {sign}
      {pct.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}% <span className="raw">({sign}{format(diff)})</span>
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
        {METRICS.map(([k, label, format = fmt]) => (
          <tr key={k}>
            <td>{label}</td>
            <td className="qty">{format(before[k])}</td>
            <td className="qty">{format(after[k])}</td>
            <td className="qty"><Delta before={before[k]} after={after[k]} format={format} /></td>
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
