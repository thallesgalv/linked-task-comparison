import { ROOMS } from "../data";

export const fmt = (n) => (n == null ? "—" : Number(n).toLocaleString("pt-BR"));

export const Empty = () => <span className="empty">—</span>;

// 5.000 -> 5k · 1.300.000 -> 1.3kk
export function short(n) {
  const [div, suffix] = n >= 1e6 ? [1e6, "kk"] : n >= 1e3 ? [1e3, "k"] : [1, ""];
  return `${+(n / div).toFixed(2)}${suffix}`;
}

const REWARD_ICONS = {
  "EXP x Rate": "/assets/icons/xp-boost.gif",
  "Gold Coins": "/assets/icons/gold-coin.gif",
};

// Abrevia EXP e Gold Coins ("5.000 EXP x Rate" -> { text: "5k EXP x Rate", icon }).
export function parseReward(r) {
  const m = r.match(/^([\d.]+) (EXP x Rate|Gold Coins)$/);
  if (!m) return { text: r, icon: null };
  return { text: `${short(Number(m[1].replaceAll(".", "")))} ${m[2]}`, icon: REWARD_ICONS[m[2]] };
}

export function TaskCell({ task }) {
  return (
    <div className="task">
      <img src={task.gif} alt={task.task} loading="lazy" />
      {task.task}
    </div>
  );
}

export function MonstersCell({ monsters }) {
  return <span className="monsters">{monsters.map((m) => m.name).join(", ")}</span>;
}

export function RewardList({ items, kind }) {
  if (!items?.length) return <Empty />;
  return (
    <span className={`rewards reward-${kind}`}>
      {items.map((r, i) => {
        const { text, icon } = parseReward(r);
        return (
          <span key={r} className="reward">
            {icon && <img src={icon} alt="" />}
            {text}
            {i < items.length - 1 && ", "}
          </span>
        );
      })}
    </span>
  );
}

const ROOM_NUMBER = Object.fromEntries(Object.keys(ROOMS).map((r, i) => [r, i + 1]));

export function RoomCell({ room }) {
  if (!room) return <Empty />;
  return (
    <span className="room" title={room}>
      {ROOM_NUMBER[room] ?? room}
    </span>
  );
}

export function Diff({ old, next, changed }) {
  return (
    <div className={`diff ${changed ? "changed" : ""}`}>
      <div className="old">{old}</div>
      <div className="new">{next}</div>
    </div>
  );
}
