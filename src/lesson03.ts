

const taskNames : string[] = ["Uklidit", "Učit se", "Nakoupit"];
const taskPriorities : number[] = [1, 5, 2];
const taskStatuses : boolean[] = [false, true, true];

taskNames.push("jít spát");
taskPriorities.push(5);
taskStatuses.push(false);

// taskNames.push(5);
// taskPriorities.push(true);
// taskStatuses.push("ok");

const taskNamesLengths = taskNames.map(name => name.length);

const identifiers : (number | string)[] = [1, "abc123", 2, "xyz456"];
let homogeneousIds : number[] | string[] = ["a", "b", "c"];
homogeneousIds = [1, 2, 3]
// homogeneousIds = [1, "abc"]

const user : {
  id : number,
  name: string,
  email: string,
  role: "admin" | "user",
  isActive: boolean,
  settings : {
    darkMode : boolean,
    language : "cs" | "en"
  }
} = {
  id : 1,
  name: "Petr",
  email: "petr@email.com",
  role: "user",
  isActive: true,
  settings: {
    darkMode: true,
    language: "cs"
  }
};

user.role = "admin";
user.settings.language = "en";
user.settings.darkMode = !user.settings.darkMode;
// user.role = "moderator";
// user.settings.language = "de";
// user.settings.darkMode = !user.settings.darkMode;

const tasks: {
  id: number,
  name: string,
  completed: boolean,
  priority: number,
  description: string | null
}[] = [
  {
    id: 1,
    name: "učit se",
    completed: false,
    priority: 5,
    description: null
  },
  {
    id: 2,
    name: "uklidit",
    completed: true,
    priority: 5,
    description: null
  },
  {
    id: 3,
    name: "vysát",
    completed: false,
    priority: 4,
    description: "vysát pokoj"
  },
  {
    id: 4,
    name: "Nakrmit psa",
    completed: true,
    priority: 5,
    description: "nakrmit alíka"
  },
  {
    id: 5,
    name: "jít spát",
    completed: false,
    priority: 1,
    description: null
  }
]

const completedTasks = tasks.filter(task => task.completed);
const activeTasks = tasks.filter(task => !task.completed);
const tasksNames = tasks.map(task => task.name);
const highPriorityTasks = tasks.filter(task => task.priority >= 4);
const completedCount = tasks.reduce((sum, task) => task.completed ? sum + 1 : sum, 0)
const averagePriority = tasks.length === 0
  ? 0
  : tasks.reduce((sum, task) => sum + task.priority, 0) / tasks.length;

console.log(completedTasks);
console.log(activeTasks);
console.log(tasksNames);
console.log(highPriorityTasks);
console.log(completedCount);
console.log(averagePriority);

let foundTask = tasks.find(task => task.id === 3);



if (foundTask !== undefined ) {
  console.log(foundTask.name)
} else {
  console.log("Task not found")
}

foundTask = tasks.find(task => task.id === 10);

if (foundTask !== undefined ) {
  console.log(foundTask.name)
} else {
  console.log("Task not found")
}


const coordinates: [number, number] = [10, 20];

const [ x, y ] = coordinates;

const userEntry: [number, string, "admin" | "user"] = [7, "Jan", "admin"];
const [ id, name, role ] = userEntry;

const allowedPriorities: readonly number[] = [1, 2, 3, 4, 5];
// allowedPriorities.push(6);

const doubleAllowedPriorities = allowedPriorities.map(priority => priority * 2);

const config = {
  port: 3000,
  environment: "development",
  debug: true
} as const

// config.port = 5000;
//nedovolí protože port je nastaveno na readonly
