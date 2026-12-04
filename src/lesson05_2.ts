// ========================================
// ÚKOL 6 – Task management
// ========================================

// 1. Vytvoř type alias Priority:
//    1 | 2 | 3 | 4 | 5
type Priority = 1 | 2 | 3 | 4 | 5 ;

// 2. Vytvoř interface Task:
//    - id: number (readonly)
//    - name: string
//    - description: string (optional)
//    - completed: boolean
//    - priority: Priority
//    - createdAt: Date
//    - updatedAt: Date
interface Task {
  readonly id: number;
  name: string;
  description?: string;
  completed: boolean;
  priority: Priority;
  createdAt: Date;
  updatedAt: Date;
}

// 3. Vytvoř interface CreateTaskInput:
//    - name: string
//    - description: string (optional)
//    - priority: Priority (optional)
interface CreateTaskInput {
  name: string;
  description?: string;
  priority?: Priority;
}

// 4. Vytvoř interface UpdateTaskInput:
//    - name: string (optional)
//    - description: string (optional)
//    - completed: boolean (optional)
//    - priority: Priority (optional)
interface UpdateTaskInput {
  name?: string;
  description?: string;
  completed?: boolean;
  priority?: Priority;
}

// 5. Vytvoř prázdné pole tasks typu Task[].
const tasks: Task[] = [];

// 6. Vytvoř proměnnou nextTaskId s hodnotou 1.
let nextTaskId = 1;

// 7. Vytvoř funkci createTask:
//    - přijímá CreateTaskInput
//    - vrací Task
//    - automaticky přidělí unikátní id
//    - nastaví completed na false
//    - výchozí priority bude 3
//    - nastaví createdAt a updatedAt
//    - uloží task do pole tasks

const createTask = (input: CreateTaskInput): Task => {
  const now = new Date();

  const task: Task = {
    id: nextTaskId++,
    name: input.name,
    description: input.description,
    completed: false,
    priority: input.priority ?? 3,
    createdAt: now,
    updatedAt: now,
    
  }

  tasks.push(task);

  return task;
}

// 8. Vytvoř funkci getTaskById:
//    - přijímá id typu number
//    - vrací Task nebo undefined
const getTaskById = (id: number): Task | undefined => {
  return tasks.find(task => id === task.id);
};

// 9. Vytvoř funkci updateTask:
//    - přijímá id typu number
//    - přijímá UpdateTaskInput
//    - vrací Task nebo undefined
//    - aktualizuje pouze předané vlastnosti
//    - aktualizuje updatedAt
//    - pokud task neexistuje, vrátí undefined
const updateTask = (
  id: number,
  input: UpdateTaskInput
): Task | undefined => {
  const task = getTaskById(id);

  if(!task) return undefined;

  task.name = input.name ?? task.name;
  task.description = input.description ?? task.description;
  task.completed = input.completed ?? task.completed;
  task.priority = input.priority ?? task.priority;

  task.updatedAt = new Date;

  return task;
}

// 10. Vytvoř funkci deleteTask:
//     - přijímá id typu number
//     - vrací boolean
//     - true, pokud byl task odstraněn
//     - false, pokud task neexistuje
const deleteTask = (
  id: number
): boolean => {
  // const task = getTaskById(id);

  // if (!task) return false;

  // const index = tasks.indexOf(task);
  // tasks.splice(index, 1);
  // return true;

   const index = tasks.findIndex(task => task.id === id);

    if (index === -1) return false;

    tasks.splice(index, 1);

    return true;

};

// 11. Vytvoř funkci getAllTasks:
//     - vrací všechny tasky
const getAllTasks = (): Task[] => {
  return [...tasks];
}

// 12. Otestuj všechny funkce:
//     - vytvoř tři tasky
//     - vyhledej jeden task
//     - aktualizuj jeho completed
//     - aktualizuj priority jiného tasku
//     - odstraň jeden task
//     - vypiš zbývající tasky

createTask({name: "ulkidit", priority: 1})
createTask({name: "uvařit", priority: 2})
createTask({name: "učit se", priority: 5})

console.log(tasks);
console.log(getTaskById(1));
console.log(updateTask(1, {completed: true}));
console.log(updateTask(2, {priority: 4}));
deleteTask(3);
console.log(tasks);