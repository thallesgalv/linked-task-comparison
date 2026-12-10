const key = (t) => t.task.trim().toLowerCase();
const sameList = (a = [], b = []) => a.length === b.length && a.every((x, i) => x === b[i]);

function isChanged(o, n) {
  return (
    o.qty !== n.qty ||
    o.room !== n.room ||
    !sameList(o.reward, n.reward) ||
    !sameList(o.repeatableReward, n.repeatableReward) ||
    !sameList(o.monsters.map((m) => m.name), n.monsters.map((m) => m.name))
  );
}

// Junta old e new pelo nome da task.
export function buildComparison(oldTasks, newTasks) {
  const newByKey = new Map(newTasks.map((t) => [key(t), t]));
  const oldKeys = new Set(oldTasks.map(key));

  const rows = oldTasks.map((o) => {
    const n = newByKey.get(key(o)) || null;
    return { key: key(o), old: o, new: n, status: !n ? "old-only" : isChanged(o, n) ? "changed" : "same" };
  });
  for (const n of newTasks) {
    if (!oldKeys.has(key(n))) rows.push({ key: key(n), old: null, new: n, status: "new-only" });
  }
  return rows;
}
