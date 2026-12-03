const createTaskName = (
  name: string,
  category?: string,
  uppercase = false
 ) : string => {
  // if (category) {
  //   if (!uppercase) {
  //     return `${category} ${name}`;
  //   } else {
  //     return `${category} ${name}`.toUpperCase();
  //   }
  // } else {
  //   if(!uppercase) {
  //     return name;
  //   } else {
  //     return name.toUpperCase();
  //   }
  // }
  const result = category ? `[${category}] ${name}` : name;

  return uppercase ? result.toUpperCase() : result;
 }
console.log(createTaskName("Learn TypeScript"))
console.log(createTaskName("Learn TypeScript", "IT"))
console.log(createTaskName("Learn TypeScript", "IT", true))
console.log(createTaskName("Learn TypeScript", undefined, true))

const calculateAverage = (...numbers : number[]) : number => {
  if (numbers.length === 0) return 0;

  return numbers.reduce((sum, num) => sum + num, 0) / numbers.length;
}

console.log(calculateAverage(1, 2, 3, 4, 5))
console.log(calculateAverage(10, 20))
console.log(calculateAverage())
// console.log(calculateAverage(1, 2, "test"))

let operation: (a: number, b: number) => number;

operation = (a, b) => a + b;
console.log(operation(20,5));

operation = (a, b) => a - b;
console.log(operation(20,5));

operation = (a, b) => a * b;
console.log(operation(20,5));

operation = (a, b) => a / b;
console.log(operation(20,5));

// operation = (a, b) => `${a} + ${b}`;

const filterNumbers = (
  numbers : number[],
  condition: (a: number) => boolean
): number[] => {
  const filter: number[] = [];
  for (const num of numbers) {
    if (condition(num)) {
      filter.push(num)
    }
  }
  return filter;
}

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const evenNumbers = filterNumbers(numbers, (a) => a % 2 === 0);
const oddNumbers = filterNumbers(numbers, (a) => a % 2 !== 0);
const greaterThanFive = filterNumbers(numbers, (a) => a > 5);

console.log(evenNumbers);
console.log(oddNumbers);
console.log(greaterThanFive);

const tasks: {
  id: number;
  name: string;
  completed: boolean;
  priority: number;
}[] = [
  { id: 1, name: "Learn TypeScript", completed: false, priority: 5 },
  { id: 2, name: "Learn React", completed: true, priority: 3 },
  { id: 3, name: "Create REST API", completed: false, priority: 4 }
];

const getTaskById = (id: number) => {
  return tasks.find(task => id === task.id);
};

const addTask = (
  name: string,
  priority = 3,
  completed = false
) => {
    const task = {
      id: Date.now(),
      name,
      priority,
      completed
    }
    tasks.push(task);
    return task;
}

console.log(addTask("testííííík"))

const updateTaskCompleted = (
  id: number,
  completed: boolean
) => {
  const task = getTaskById(id);

  if (!task) return null;

  task.completed = completed;
  return task;

}

console.log(updateTaskCompleted(1, true));

const deleteTask = (
  id: number,
): boolean => {
  const task = getTaskById(id);
  if (task) {
    const index = tasks.indexOf(task);
    tasks.splice(index, 1);
    return true;
  }
  return false;
};

console.log(deleteTask(3));
console.log(tasks);

const getTaskNames = (): string[] => {
  return tasks.map((task) => task.name);
};

console.log(getTaskNames());

const printTasks = (): void => {
  tasks.forEach(task => console.log(task));
};

printTasks();

const getTasksAsync = async () => {
  return tasks;
}

const tasksWithAwait = await getTasksAsync(); //type arr of tasks
const tasksWithou = getTasksAsync(); //typ promise

const isTaskExists = async (id: number): Promise<boolean> => {
  return !!getTaskById(id);
}

console.log(isTaskExists(1));
console.log(isTaskExists(100));
console.log(await isTaskExists(1));
console.log(await isTaskExists(100));


function combine(firstValue: number, secondValue: number): number;

function combine(firstValue: string, secondValue: string): string;

function combine(firstValue: number | string, secondValue: number | string): number | string {
  if (typeof firstValue === "number" && typeof secondValue === "number") {
    return firstValue + secondValue
  }
  if (typeof firstValue === "string" && typeof secondValue === "string") {
    return firstValue + secondValue;
  }
   throw new Error("Both parameters must be numbers or both must be strings.")
}

const a = combine(10, 20); // type number
const b = combine("Hello", "World"); //type string
// const c = combine(10, "20")


const getName = async () => "Petr";

const ab = getName;
const bc = getName();
const c = await getName();