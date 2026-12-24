// ÚKOL 1 – formatInput
//
// Vytvoř funkci formatInput, která přijímá:
// string | number | boolean | null

const formatInput = (input: string | number | boolean | null): string => {
  if(typeof input === "string") return input.trim().toUpperCase();
  if(typeof input === "number") return input.toFixed(2);
  if(typeof input === "boolean") {
    if(input) return "Yes";
    return "No";
  }
  return "No value"
}
//
// Návratový typ: string
//
// Požadavky:
// - string: odstraň mezery na začátku a konci
//           a převeď na velká písmena
// - number: vrať číslo se dvěma desetinnými místy
// - boolean: vrať "Yes" nebo "No"
// - null: vrať "No value"
//
// Použij type narrowing.
// Nepoužívej any ani as.
console.log(formatInput(" hello "));
console.log(formatInput(12.345));
console.log(formatInput(true));
console.log(formatInput(false));
console.log(formatInput(null));


// ÚKOL 2 – validatePriority
//
// Vytvoř funkci validatePriority, která přijímá
// value typu unknown a vrací number.
const validatePriority = (value: unknown): number => {
  if (
      typeof value !== "number"
      || !Number.isInteger(value)
      || value < 0
      || value > 5
    ) throw new Error("invalid priority");
  return value
}
// Požadavky:
// - hodnota musí být number
// - musí být celé číslo
// - povolený rozsah je 0 až 5 včetně
// - při neplatné hodnotě vyhoď Error
// - při platné hodnotě vrať value
//
// Použij early throw.
// Nepoužívej any ani as.
// Pozor: 0 je platná hodnota.

type EmailNotification = {
  recipient: string;
  subject: string;
  body: string;
};

type SmsNotification = {
  phoneNumber: string;
  message: string;
};

type PushNotification = {
  deviceId: string;
  title: string;
  message: string;
};

// ÚKOL 3 – sendNotification
//
// Vytvoř funkci sendNotification, která přijímá
// jednu ze tří výše uvedených notifikací.
const sendNotification = (
  notification:
      EmailNotification
    | SmsNotification
    | PushNotification
    // Návratový typ: void
  ): void => {
    if ("recipient" in notification ) {
      const {recipient, subject, body} = notification;
      return console.log(`Email: ${recipient} - ${subject}: ${body}`);
    } else if("phoneNumber" in notification ) {
      const {phoneNumber, message} = notification;
      return console.log(`SMS: ${phoneNumber} - ${message}`);
    } else {
      const {deviceId, title, message} = notification;
      return console.log(`Push: ${deviceId} - ${title}: ${message}`)
    }
  }

//
// Pomocí operátoru in zjisti typ notifikace.
//
// Vypiš do konzole:
// Email: {recipient} - {subject}: {body}
// SMS: {phoneNumber} - {message}
// Push: {deviceId} - {title}: {message}
//
// Neupravuj definice typů.
// Nepoužívej any ani as.

type Task = {
  id: number;
  name: string;
  completed: boolean;
  priority: number;
};

// ÚKOL 4 – isTask
//
// Vytvoř vlastní type guard isTask.
// Parametr: value typu unknown
// Návratový typ: value is Task
//
// Ověř:
// - value je objekt a není null
// - id je number, kladné celé číslo
// - name je string a po trim není prázdný
// - completed je boolean
// - priority je celé číslo od 1 do 5
const isTask = (value: unknown): value is Task => {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    typeof value.id === "number" &&
    Number.isInteger(value.id) &&
    value.id > 0 &&
    "name" in value &&
    typeof value.name === "string" &&
    value.name.trim().length > 0 &&
    "completed" in value &&
    typeof value.completed === "boolean" &&
    "priority" in value &&
    typeof value.priority === "number" &&
    [1, 2, 3, 4, 5].includes(value.priority)
  );
}

// Následně vytvoř funkci processTask,
// která přijímá unknown.
const processTask = (task: unknown): void => {
  // Pokud data nejsou validní Task, vyhoď Error.
  // Jinak vypiš name a priority do konzole.
  if (!isTask(task)) throw new Error("invalid task");
  return console.log(task.name, task.priority);
}

const validTask = {
  id: 1,
  name: "Learn TypeScript",
  completed: false,
  priority: 3
};

const invalidTask = {
  id: 2,
  name: "Learn React",
  completed: "false",
  priority: 10
};

console.log(isTask(validTask));   // true
console.log(isTask(invalidTask)); // false
console.log(isTask(null));        // false
console.log(isTask({}));          // false
console.log(isTask("task"));      // false


// ÚKOL 5 – assertTask
//
// Použij typ Task a funkci isTask z úkolu 4.
//
// Vytvoř assertion function assertTask.
// Parametr: value typu unknown
// Návratový typ: asserts value is Task
// Pokud value není validní Task, vyhoď Error.
function assertTask(value: unknown): asserts value is Task {
  if (!isTask(value)) throw new Error("ivalid task");
}

// Následně vytvoř funkci completeTask,
// která přijímá unknown a vrací Task.
const completeTask = (value: unknown): Task => {
  assertTask(value);
  return {
    ...value,
    completed: true
  }
}
// Požadavky:
// - použij assertTask pro validaci
// - vytvoř kopii tasku pomocí spread operátoru
// - nastav completed na true
// - vrať upravenou kopii
// - neměň původní objekt
// - nepoužívej any ani as


type ApiResult =
  | { status: "loading" }
  | { status: "success"; data: string[] }
  | { status: "error"; message: string }
  | { status: "idle" };

// ÚKOL 6 – handleApiResult
//
// Vytvoř funkci assertNever:
// - přijímá never
// - vrací never
// - vyhodí Error

function assertNever(value: never): never {
  throw new Error(`Unexpected value ${value}`)
}
//
// Vytvoř funkci handleApiResult,
// která přijímá ApiResult a vrací string.

const handleApiResult = (value: ApiResult): string => {
  switch(value.status) {
    // - loading: vrať "Loading..."
    case "loading":
      return "Loading...";
    //  - success: vrať data spojená pomocí ", "
    case "success":
      return value.data.join(", ");
    // - error: vrať chybovou zprávu
    case "error":
      return value.message;
    //oprava
    case "idle":
      return "idle"
    // - default: použij assertNever
    default :
      return assertNever(value)
  }
}
// Po dokončení přidej do ApiResult variantu:
// { status: "idle" }
//
// Sleduj, kde TypeScript vyhodí chybu,
// a následně ji oprav.
