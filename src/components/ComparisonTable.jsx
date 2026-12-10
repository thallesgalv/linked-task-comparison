import { norm } from "../comparison";
import { TaskCell, RewardList, RoomCell, Empty, fmt } from "./cells";

// "+50% (+1.000)" — mais kills em vermelho, menos em verde.
function KillDiff({ now, before }) {
  if (before == null) return <Empty />;
  const diff = now - before;
  const pct = (diff / before) * 100;
  const sign = diff > 0 ? "+" : "";
  const cls = diff > 0 ? "up" : diff < 0 ? "down" : "";
  return (
    <span className={`kill-diff ${cls}`}>
      {sign}
      {pct.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%{" "}
      <span className="raw">({sign}{fmt(diff)})</span>
    </span>
  );
}

function Rewards({ task, field, kind }) {
  if (!task) return <Empty />;
  return <RewardList items={task[field]} kind={kind} />;
}

const HEADERS = ["#", "Room", "Task", "Qtd", "Qtd anterior", "Diferença", "Recompensa atual", "Recompensa anterior", "Repetível atual", "Repetível anterior"];

export default function ComparisonTable({ rows }) {
  return (
    <table className="comparison">
      <thead>
        <tr>
          {HEADERS.map((h) => (
            <th key={h}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.length === 0 && (
          <tr className="no-rows">
            <td colSpan={HEADERS.length}>Nenhuma task encontrada.</td>
          </tr>
        )}
        {rows.map(({ new: n, old: o }) => (
          <tr key={`${n.room}-${n.id}`} className={o ? "" : "unprecedented"}>
            <td className="num">{n.id}</td>
            <td><RoomCell room={n.room} /></td>
            <td>
              <TaskCell task={n} />
              {!o && <span className="tag-new">inédita</span>}
              {o && norm(o.task) !== norm(n.task) && <span className="was">antes: {o.task}</span>}
            </td>
            <td className="qty">{fmt(n.qty)}</td>
            <td className="qty muted">{o ? fmt(o.qty) : <Empty />}</td>
            <td className="qty"><KillDiff now={n.qty} before={o?.qty} /></td>
            <td><Rewards task={n} field="reward" kind="first" /></td>
            <td className="muted-rewards"><Rewards task={o} field="reward" kind="first" /></td>
            <td><Rewards task={n} field="repeatableReward" kind="repeat" /></td>
            <td className="muted-rewards"><Rewards task={o} field="repeatableReward" kind="repeat" /></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
