export const norm = (s) => s.trim().toLowerCase().replace(/(e?s)$/, "");

// Tasks da New que correspondem a uma task da Old com outro nome.
// Divisões apontam várias tasks da New pra mesma da Old (ex.: Warzone 7, 8 e 9 → "Warzone 7 8 9").
const RENAMED = {
  "Elves": "Elf",
  "Classic Minotaurs": "Minotaur",
  "Mutated": "Mutated Humans",
  "Cult & Hero": "Cult",
  "Were Creatures": "Wereboar",
  "Kilmaresh Ogres": "Kilmaresh Mountains",
  "Buried Cathedral": "Spectre",
  "Warzone 1, 2 and 3": "Warzone 1 2 3",
  "Warzone 4, 5 and 6": "Warzone 4 5 6",
  "Warzone 7": "Warzone 7 8 9",
  "Warzone 8": "Warzone 7 8 9",
  "Warzone 9": "Warzone 7 8 9",
  "Summer Court": "Winter & Summer",
  "Winter Court": "Winter & Summer",
  "Sphinx / Crypt Warden": "Issavi",
  "Issavi / Goanna": "Goanna",
};

// Uma linha por task da New, com a task correspondente da Old (ou null se for inédita).
export function buildComparison(oldTasks, newTasks) {
  const oldByKey = new Map(oldTasks.map((t) => [norm(t.task), t]));
  return newTasks.map((n) => ({
    new: n,
    old: oldByKey.get(norm(RENAMED[n.task] ?? n.task)) ?? null,
  }));
}

// Soma os valores de recompensas no formato "1.000 EXP" / "1.000 Gold Coins".
function sumReward(tasks, field, re) {
  let total = 0;
  for (const t of tasks)
    for (const r of t[field] ?? []) {
      const m = r.match(re);
      if (m) total += Number(m[1].replaceAll(".", ""));
    }
  return total;
}
const EXP = /^([\d.]+) EXP/;
const GOLD = /^([\d.]+) Gold Coins$/;

export function summarize(tasks, rooms) {
  const kills = tasks.reduce((s, t) => s + t.qty, 0);
  return {
    tasks: tasks.length,
    rooms: Object.keys(rooms).length,
    kills,
    avgKills: Math.round(kills / tasks.length),
    maxKills: Math.max(...tasks.map((t) => t.qty)),
    exp: sumReward(tasks, "reward", EXP),
    repeatExp: sumReward(tasks, "repeatableReward", EXP),
    gold: sumReward(tasks, "reward", GOLD),
    repeatGold: sumReward(tasks, "repeatableReward", GOLD),
  };
}
