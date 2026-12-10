import oldTasks from "./old-linked-tasks.json";
import newTasks from "./new-linked-tasks.json";

// Formato de cada task:
// { id, task, gif, qty, monsters: [{ name, gif }], reward: [], repeatableReward: [], room }
export const OLD_TASKS = oldTasks;
export const NEW_TASKS = newTasks;

export const ROOMS = {
  "Lothlorien's Room": "/assets/rooms/lothlorien-chest.gif",
  "Executioner's Room": "/assets/rooms/executioner-chest.gif",
  "Morgul's Room": "/assets/rooms/morguls-chest.gif",
  "Corrupted's Room": "/assets/rooms/corrupted-chest-static.gif",
  "N'Zoth's Room": "/assets/rooms/n-zoth-chest.gif",
};
