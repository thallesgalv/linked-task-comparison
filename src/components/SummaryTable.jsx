import { fmt, short, Delta } from "./cells";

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
