import { TaskCell, MonstersCell, RewardList, RoomCell, short } from "./cells";

export default function TaskTable({ tasks }) {
  return (
    <table>
      <thead>
        <tr>
          {["#", "Room", "Task", "Qtd", "Monsters", "Reward", "Repeatable Reward"].map((h) => (
            <th key={h}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {tasks.length === 0 && (
          <tr className="no-rows">
            <td colSpan={7}>Nenhuma task encontrada.</td>
          </tr>
        )}
        {tasks.map((t) => (
          <tr key={`${t.room}-${t.id}`}>
            <td className="num">{t.id}</td>
            <td><RoomCell room={t.room} /></td>
            <td><TaskCell task={t} /></td>
            <td className="qty">{short(t.qty)}</td>
            <td><MonstersCell monsters={t.monsters} /></td>
            <td><RewardList items={t.reward} kind="first" /></td>
            <td><RewardList items={t.repeatableReward} kind="repeat" /></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
