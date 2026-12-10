// TASK 1 – Union types

// 1. Vytvoř typ ID, který může být string nebo number.
type ID = string | number;

// 2. Vytvoř funkci formatId, která přijímá ID
//    a vrací string.

const formatId = (id : ID): string => {
// 3. Pokud je ID typu number, vrať jeho hodnotu
//    převedenou na string s prefixem "NUM-".
  if (typeof id === "number") {
    return `NUM-${id}`;
// 4. Pokud je ID typu string, převeď jej
//    na velká písmena a přidej prefix "STR-".
  } else {
    return `STR-${id.toUpperCase()}`;
  }
}


// 5. Otestuj funkci.
console.log(formatId(123))
console.log(formatId("abc"))
// console.log(formatId(true))



// TASK 2 – Intersection types

// 1. Vytvoř typ BaseEntity:
//    id: string (readonly)
//    createdAt: Date
//    updatedAt: Date

type BaseEntity = {
  readonly id: string;
  createdAt: Date;
  updatedAt: Date;
};

// 2. Vytvoř typ UserData:
//    name: string
//    email: string
type UserData = {
  name: string;
  email: string;
};

// 3. Vytvoř typ AdminData:
//    permissions: string[]
type AdminData = {
  permissions: string[];
}

// 4. Pomocí intersection vytvoř typ User,
//    který kombinuje BaseEntity a UserData.
type User = BaseEntity & UserData;

// 5. Pomocí intersection vytvoř typ Admin,
//    který kombinuje User a AdminData.
type Admin = User & AdminData

// 6. Vytvoř objekt typu User.
const user: User = {
  id: "1",
  name: "David",
  email: "david@email.com",
  createdAt: new Date(),
  updatedAt: new Date(),
}

// 7. Vytvoř objekt typu Admin.
const admin: Admin = {
  id: "1",
  name: "David",
  email: "david@email.com",
  permissions: [],
  createdAt: new Date(),
  updatedAt: new Date(),
}

// 8. Vytvoř funkci printUser, která přijímá
//    typ User a vypisuje jeho id, name a email.
const printUser = (user: User): void => {
  const {id, name, email} = user;
  console.log(id, name, email);
}

// 9. Vyzkoušej předat do funkce printUser
//    objekt typu Admin.
printUser(admin);

// 10. Zkus změnit id vytvořeného uživatele.
// user.id = "4"


// TASK 3 – Literal types

// 1. Vytvoř typ Role:
//    "admin" | "user" | "moderator"
type Role = "admin" | "user" | "moderator";
// 2. Vytvoř typ Priority:
//    1 | 2 | 3 | 4 | 5
type Priority = 1 | 2 | 3 | 4 | 5;
// 3. Vytvoř typ TaskStatus:
//    "pending" | "in-progress" | "completed"
type TaskStatus = "pending" | "in-progress" | "completed";
// 4. Vytvoř interface Task:
//    id: string
//    name: string
//    priority: Priority
//    status: TaskStatus
interface Task {
  readonly id: string,
  name: string,
  priority: Priority,
  status: TaskStatus,
}

// 5. Vytvoř objekt typu Task.
const task: Task = {
  id: "1",
  name: "uklidit",
  priority: 2,
  status: "pending"
}
// 6. Vytvoř funkci updateTaskStatus,
//    která přijímá Task a TaskStatus.
// 7. Funkce vrátí nový objekt typu Task
//    s aktualizovaným statusem.
// 8. Původní objekt nesmí být změněn.
const updateTaskStatus = (task: Task, status: TaskStatus): Task => {
  return {
    ...task,
    status,
  };
}

// 9. Vytvoř funkci canDeleteTask,
//    která přijímá Role a vrací boolean.
const canDeleteTask = (role: Role): boolean => {
  // 10. Mazat úkol může pouze admin nebo moderator.
  if (role === "admin" || role === "moderator") return true;
  return false;
}


// 11. Otestuj všechny funkce.
console.log(updateTaskStatus(task, "completed"));
// console.log(updateTaskStatus(task, "done"));
// console.log(updateTaskStatus(task));
console.log(canDeleteTask("admin"));
console.log(canDeleteTask("user"));
// console.log(canDeleteTask("boss"));


// TASK 4 – Literal inference

type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";

function sendRequest(method: HttpMethod): void {
  console.log(method);
}
// 3. Oprav problém pomocí explicitního typu objektu.
type ApiRequest = {
  url: string;
  method: HttpMethod,
}
const request: ApiRequest = {
  url: "/api/tasks",
  method: "GET"
};

const method = request.method

// 1. Zjisti, jaký typ TypeScript odvodil
//    pro request.method.
//string

// 2. Vysvětli, proč následující volání
//    způsobí chybu.

sendRequest(request.method);
//protože čeká typ "GET" | "POST" | "PUT" | "DELETE" ale dostane typ string

// 4. Vytvoř druhý objekt request2 se stejnými
//    atributy, ale tentokrát použij as const.
const request2 = {
  url: "/api/tasks",
  method: "PUT"
} as const;

// 5. Vyzkoušej změnit method na "POST"
//    u obou objektů.

request.method = "POST";
// request2.method = "POST"

// 6. Vysvětli rozdíl v jejich chování.
//když použiju as const tak nastaví že parematry objektu jsou jen readonly a zachová to litarel typy takže to muže být jen PUT



// TASK 5 – Discriminated unions


// 1. Vytvoř typ PaymentMethod jako union
//    následujících tří objektových typů:
type CardPayment = {
  type: "card";
  lastFourDigits: string;
};

type BankPayment = {
  type: "bank";
  accountNumber: string;
}

type CashPayment = {
  type: "cash";
}

type PaymentMethod = CardPayment | BankPayment | CashPayment;

// 2. Vytvoř funkci describePayment,
//    která přijímá PaymentMethod a vrací string.
const describePayment = (paymentMethod : PaymentMethod): string => {
  // 3. Pomocí switch rozliš jednotlivé druhy plateb.
  switch (paymentMethod.type){
        // 4. Pro platbu kartou vrať:
        //    "Card ending with 1234"
        case "card":
          return `Card ending with ${paymentMethod.lastFourDigits}`;
        // 5. Pro bankovní převod vrať:
        //    "Bank transfer to 123456789"
        case "bank":
          return `Bank transfer to ${paymentMethod.accountNumber}`;
        // 6. Pro hotovost vrať:
        //    "Cash payment"
        case "cash":
          return "Cash payment"
  }
}

// 7. Vytvoř objekt pro každý druh platby.
const payment1: PaymentMethod = {
  type: "card",
  lastFourDigits: "1234"
}

const payment2: PaymentMethod = {
  type: "bank",
  accountNumber: "123456789"
}

const payment3: PaymentMethod = {
  type: "cash",
}

// 8. Otestuj funkci se všemi objekty.
console.log(describePayment(payment1))
console.log(describePayment(payment2))
console.log(describePayment(payment3))


