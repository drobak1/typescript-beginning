const createTaskName = (
  name: string,
  category?: string,
  uppercase = false
 ) : string => {
  if (category) {
    if (!uppercase) {
      return `${category} ${name}`;
    } else {
      return `${category} ${name}`.toUpperCase();
    }
  } else {
    if(!uppercase) {
      return name;
    } else {
      return name.toUpperCase();
    }
  }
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
  for (let num of numbers) {
    if (condition(num)) {
      filter.push(num)
    }
  }
  return filter;
}

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const evenNumbers = filterNumbers(numbers, (a) => a % 2 === 0);
const oddNumbers = filterNumbers(numbers, (a) => a % 2 === 1);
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
  if (task) {
    task.completed = completed;
    return task;
  } else {
    return null;
  }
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
