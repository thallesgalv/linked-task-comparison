import { ROOM_NUMBER } from "../data";
import ICON_BOUNDS from "../data/icon-bounds.json";

// Caminhos "/assets/..." relativos à base do site (no GitHub Pages fica em /<repo>/).
export const asset = (p) => import.meta.env.BASE_URL + p.replace(/^\//, "");

export const fmt = (n) => (n == null ? "—" : Number(n).toLocaleString("pt-BR"));

export const Empty = () => <span className="empty">—</span>;

// 5.000 -> 5k · 1.300.000 -> 1.3kk · 6.821.641.000 -> 6.82kkk
export function short(n) {
  const a = Math.abs(n);
  const [div, suffix] = a >= 1e9 ? [1e9, "kkk"] : a >= 1e6 ? [1e6, "kk"] : a >= 1e3 ? [1e3, "k"] : [1, ""];
  return `${+(n / div).toFixed(2)}${suffix}`;
}

const REWARD_ICONS = {
  "EXP x Rate": "/assets/icons/xp-boost.gif",
  EXP: "/assets/icons/xp-boost.gif",
  "Gold Coins": "/assets/icons/gold-coin.gif",
};

// Abrevia EXP e Gold Coins ("5.000 EXP x Rate" -> { text: "5k EXP x Rate", icon }).
export function parseReward(r) {
  const m = r.match(/^([\d.]+) (EXP x Rate|EXP|Gold Coins)$/);
  if (!m) return { text: r, icon: null };
  return { text: `${short(Number(m[1].replaceAll(".", "")))} ${m[2]}`, icon: REWARD_ICONS[m[2]] };
}

const ICON = 32;

// Os sprites vêm em telas de 32 ou 64px com o desenho em posições variadas.
// Enquadra cada ícone pela área desenhada (icon-bounds.json) pra todos ficarem do mesmo tamanho.
function iconStyle(src) {
  const b = ICON_BOUNDS[src];
  if (!b) return { width: ICON, height: ICON, left: 0, top: 0 };
  const [nw, nh, x, y, w, h] = b;
  const s = Math.min(ICON / w, ICON / h, 2);
  return {
    width: nw * s,
    height: nh * s,
    left: (ICON - w * s) / 2 - x * s,
    top: (ICON - h * s) / 2 - y * s,
  };
}

export function TaskCell({ task, children }) {
  return (
    <div className="task">
      <span className="task-icon">
        <img src={asset(task.gif)} alt={task.task} loading="lazy" style={iconStyle(task.gif)} />
      </span>
      {task.task}
      {children}
    </div>
  );
}

export function MonstersCell({ monsters }) {
  return <span className="monsters">{monsters.map((m) => m.name).join(", ")}</span>;
}

const SOULBOUND = " (Soulbound)";

// Ícone de corrente no lugar do texto "(Soulbound)".
const SoulboundIcon = () => (
  <svg className="soulbound" viewBox="0 0 24 24" aria-label="Soulbound" role="img">
    <title>Soulbound</title>
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
  </svg>
);

// compact: troca "(Soulbound)" pelo ícone.
export function RewardList({ items, kind, compact = false }) {
  if (!items?.length) return <Empty />;
  return (
    <span className={`rewards reward-${kind}`}>
      {items.map((r) => {
        const soulbound = compact && r.endsWith(SOULBOUND);
        const { text, icon } = parseReward(soulbound ? r.slice(0, -SOULBOUND.length) : r);
        return (
          <span key={r} className="reward">
            {icon && <img src={asset(icon)} alt="" />}
            {text}
            {soulbound && <SoulboundIcon />}
          </span>
        );
      })}
    </span>
  );
}

export function RoomCell({ room }) {
  if (!room) return <Empty />;
  return (
    <span className="room" title={room}>
      {ROOM_NUMBER[room] ?? room}
    </span>
  );
}

// Diferença entre antes e depois: "▲ 50% (+1.000)", "▼ 25% (-100)" ou "Igual".
// Mais → vermelho, menos → verde.
export function Delta({ before, after, format = fmt }) {
  if (before == null) return <Empty />;
  const diff = after - before;
  if (diff === 0) return <span className="delta same">Igual</span>;
  if (!before) return <span className="delta up">▲ novo (+{format(after)})</span>;
  const up = diff > 0;
  const pct = Math.abs((diff / before) * 100).toLocaleString("pt-BR", { maximumFractionDigits: 1 });
  return (
    <span className={`delta ${up ? "up" : "down"}`}>
      {up ? "▲" : "▼"} {pct}% <span className="raw">({up ? "+" : "-"}{format(Math.abs(diff))})</span>
    </span>
  );
}
