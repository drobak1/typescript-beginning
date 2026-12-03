let productName : string = "iPhone";
let productPrice : number = 399;
let productStock : number = 20;
let isAvailable : boolean = true;

let totalValue : number = productPrice * productStock;

console.log(totalValue);

// ÚKOL 1

// Vytvoř následující proměnné s explicitními typy:
//
// productName - string
// productPrice - number
// productStock - number
// isAvailable - boolean
//
// Přiřaď jim libovolné validní hodnoty.
//
// Vypočítej celkovou hodnotu zboží na skladě
// jako productPrice * productStock.
//
// Výsledek ulož do proměnné totalValue
// s explicitně definovaným typem.
//
// Vypiš totalValue do konzole.

let taskName = "Learn TypeScript";
let taskPriority = 3;
let taskCompleted = false;

// taskName = 15;
// taskPriority = false;
// taskCompleted = "true";

// ÚKOL 2

// Vytvoř následující proměnné pomocí let,
// ale bez explicitního definování typů:
//
// taskName = "Learn TypeScript"
// taskPriority = 3
// taskCompleted = false
//
// Změň jejich hodnoty na jiné validní hodnoty.
//
// Vyzkoušej přiřadit každé proměnné nesprávný typ.
//
// Zkontroluj odvozené typy najetím myší
// na názvy proměnných ve VS Code.
//
// Nesprávná přiřazení následně zakomentuj.

let selectedTaskId : number | null = null;

selectedTaskId = 15

selectedTaskId = null;

//selectedTaskId = "test"
//nefunguje protože "test" je type string a ne number nebo null

// ÚKOL 3

// Vytvoř proměnnou selectedTaskId,
// která může obsahovat number nebo null.
//
// Počáteční hodnota bude null.
//
// Následně jí přiřaď hodnotu 15.
//
// Potom jí opět přiřaď null.
//
// Vyzkoušej jí přiřadit string "15"
// a vysvětli, proč to nebude fungovat.

let taskStatus : "pending" | "in-progress" | "completed" = "pending"

taskStatus = "in-progress";
taskStatus = "completed";

// taskStatus = "deleted";

// ÚKOL 4

// Vytvoř proměnnou taskStatus, která může
// obsahovat pouze následující hodnoty:
//
// "pending"
// "in-progress"
// "completed"
//
// Počáteční hodnota bude "pending".
//
// Změň stav na "in-progress" a poté na "completed".
//
// Vyzkoušej přiřadit hodnotu "deleted".
//
// Nesprávné přiřazení zakomentuj.

const calculateTotal = (price : number, quantity : number, discount : number ) => {
  const total = price * quantity;
  const discountAmmount = (total / 100) * discount;
  return  total - discountAmmount;
}

const total = calculateTotal( 100, 5, 20 );
console.log(total);


// ÚKOL 5

// Vytvoř arrow function calculateTotal.
//
// Funkce přijímá tři parametry:
// price - number
// quantity - number
// discount - number (sleva v procentech)
//
// Funkce vypočítá celkovou cenu po slevě.
//
// NEDEFINUJ explicitně návratový typ.
// Nech TypeScript, aby ho odvodil.
//
// Zavolej funkci s hodnotami 100, 5, 20.
//
// Výsledek ulož do proměnné total.
//
// Vypiš výsledek a zjisti odvozený typ
// funkce i proměnné total.
//
// Očekávaný výsledek: 400