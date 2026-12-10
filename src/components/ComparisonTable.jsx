import { norm } from "../comparison";
import { TaskCell, RewardList, RoomCell, Empty, Delta, fmt } from "./cells";

// Task Coins ficam de fora da comparação.
const isTaskCoin = (r) => /^\d+x .*Task Coin$/.test(r);

function Rewards({ task, field, kind }) {
  if (!task) return <Empty />;
  return <RewardList items={task[field].filter((r) => !isTaskCoin(r))} kind={kind} />;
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
            <td className="qty"><Delta before={o?.qty} after={n.qty} /></td>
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
