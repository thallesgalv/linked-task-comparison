import { TaskCell, RewardList, RoomCell, Diff, fmt } from "./cells";

const STATUS = {
  same: "Igual",
  changed: "Alterada",
  "old-only": "Só na Old",
  "new-only": "Nova",
};

const sameList = (a = [], b = []) => a.length === b.length && a.every((x, i) => x === b[i]);

// Renderiza o valor de um lado só, ou Old/New lado a lado quando a task existe nas duas.
function Compare({ row, render, equal }) {
  const { old: o, new: n } = row;
  if (!o || !n) return render(o || n);
  return <Diff old={render(o)} next={render(n)} changed={!equal(o, n)} />;
}

export default function ComparisonTable({ rows }) {
  return (
    <table>
      <thead>
        <tr>
          {["#", "Task", "Qtd", "Reward", "Repeatable Reward", "Room", "Status"].map((h) => (
            <th key={h}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.length === 0 && (
          <tr className="no-rows">
            <td colSpan={7}>Nenhuma task encontrada.</td>
          </tr>
        )}
        {rows.map((row, i) => (
          <tr key={row.key}>
            <td className="num">{i + 1}</td>
            <td><TaskCell task={row.old || row.new} /></td>
            <td className="qty">
              <Compare row={row} render={(t) => fmt(t.qty)} equal={(a, b) => a.qty === b.qty} />
            </td>
            <td>
              <Compare row={row} render={(t) => <RewardList items={t.reward} kind="first" />} equal={(a, b) => sameList(a.reward, b.reward)} />
            </td>
            <td>
              <Compare row={row} render={(t) => <RewardList items={t.repeatableReward} kind="repeat" />} equal={(a, b) => sameList(a.repeatableReward, b.repeatableReward)} />
            </td>
            <td>
              <Compare row={row} render={(t) => <RoomCell room={t.room} />} equal={(a, b) => a.room === b.room} />
            </td>
            <td><span className={`badge ${row.status}`}>{STATUS[row.status]}</span></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
