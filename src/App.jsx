import { useEffect, useState } from "react";
import { OLD_TASKS, NEW_TASKS, OLD_ROOMS, NEW_ROOMS } from "./data";
import TaskTable from "./components/TaskTable";

const TABS = {
  comparison: {
    label: "Comparison",
    subtitle: "",
    notice: "",
  },
  old: {
    label: "Old Linked Task",
    subtitle: `${OLD_TASKS.length} tasks · fonte: RubinOT Wiki`,
    notice: "",
  },
  new: {
    label: "New Linked Task",
    subtitle: `${NEW_TASKS.length} tasks · fonte: RubinOT Wiki`,
    notice: NEW_TASKS.length ? "" : "Ainda não há dados da New Linked Task. Preencha src/data/new-linked-tasks.json.",
  },
};

const tabFromHash = () => {
  const h = window.location.hash.slice(1);
  return TABS[h] ? h : "comparison";
};

const haystack = (t) =>
  [t.task, t.room, ...t.monsters.map((m) => m.name), ...(t.reward || []), ...(t.repeatableReward || [])]
    .join(" ")
    .toLowerCase();

const matches = (t, q, room) => (!room || t.room === room) && (!q || haystack(t).includes(q));

export default function App() {
  const [tab, setTab] = useState(tabFromHash);
  const [search, setSearch] = useState("");
  const [room, setRoom] = useState("");

  useEffect(() => {
    const onHash = () => setTab(tabFromHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // As salas da old e da new são diferentes: limpa o filtro ao trocar de aba.
  useEffect(() => setRoom(""), [tab]);

  useEffect(() => {
    document.title = `${TABS[tab].label} · Linked Tasks`;
  }, [tab]);

  const q = search.trim().toLowerCase();

  const isComparison = tab === "comparison";
  const list = tab === "old" ? OLD_TASKS : NEW_TASKS;

  const current = TABS[tab];

  return (
    <>
      <aside className="sidebar">
        <div className="brand">
          <img src="/assets/rooms/n-zoth-chest.gif" alt="" />
          <span>Linked Tasks</span>
        </div>
        <nav>
          {Object.entries(TABS).map(([id, t]) => (
            <a key={id} href={`#${id}`} className={tab === id ? "active" : ""}>
              {t.label}
            </a>
          ))}
        </nav>
        <footer>
          Dados:{" "}
          <a href="https://wiki.rubinot.com/pt-BR/linked-tasks" target="_blank" rel="noopener">
            RubinOT Wiki
          </a>
        </footer>
      </aside>

      <main>
        <header className="page-header">
          <div>
            <h1>{current.label}</h1>
            {current.subtitle && <p className="subtitle">{current.subtitle}</p>}
          </div>
          {!isComparison && (
          <div className="filters">
            <input
              type="search"
              placeholder="Buscar task, monstro ou recompensa…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select value={room} onChange={(e) => setRoom(e.target.value)}>
              <option value="">Todas as salas</option>
              {Object.keys(tab === "old" ? OLD_ROOMS : NEW_ROOMS).map((r, i) => (
                <option key={r} value={r}>
                  {i + 1} · {r}
                </option>
              ))}
            </select>
          </div>
          )}
        </header>
        {current.notice && <div className="notice">{current.notice}</div>}
        {!isComparison && (
          <div className="table-wrap">
            <TaskTable tasks={list.filter((t) => matches(t, q, room))} />
          </div>
        )}
      </main>
    </>
  );
}
