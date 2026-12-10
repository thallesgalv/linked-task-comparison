import oldTasks from "./old-linked-tasks.json";
import newTasks from "./new-linked-tasks.json";

// Formato de cada task:
// { id, task, gif, qty, monsters: [{ name, gif }], reward: [], repeatableReward: [], room }
export const OLD_TASKS = oldTasks;
export const NEW_TASKS = newTasks;

export const OLD_ROOMS = {
  "Lothlorien's Room": "/assets/rooms/lothlorien-chest.gif",
  "Executioner's Room": "/assets/rooms/executioner-chest.gif",
  "Morgul's Room": "/assets/rooms/morguls-chest.gif",
  "Corrupted's Room": "/assets/rooms/corrupted-chest-static.gif",
  "N'Zoth's Room": "/assets/rooms/n-zoth-chest.gif",
};

export const NEW_ROOMS = {
  "Wayfarer Room": "/assets/rooms/wayfarer-chest.gif",
  "Trailblazer Room": "/assets/rooms/trailblazer-chest.gif",
  "Veteran Room": "/assets/rooms/veteran-chest.gif",
  "Conqueror Room": "/assets/rooms/conqueror-chest.gif",
  "Paragon Room": "/assets/rooms/paragon-chest.gif",
};

export const ROOMS = { ...OLD_ROOMS, ...NEW_ROOMS };

// Número da sala dentro do próprio sistema (1–5).
export const ROOM_NUMBER = Object.fromEntries(
  [OLD_ROOMS, NEW_ROOMS].flatMap((g) => Object.keys(g).map((r, i) => [r, i + 1]))
);
