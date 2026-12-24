// ÚKOL 1 – getLast
//
// Vytvoř generickou funkci getLast.
const getLast = <T>(array: T[]): T | undefined => {
  return array[array.length - 1]
}
// Požadavky:
// - Přijímá pole libovolného typu.
// - Vrací poslední prvek pole.
// - Pokud je pole prázdné, vrátí undefined.
// - Zachovává typ prvků pole.
//
// Testovací příklady:
console.log(getLast([1, 2, 3]));
console.log(getLast(["a", "b", "c"]));
console.log(getLast([true, false]));
console.log(getLast<number>([]));
// getLast([1, 2, 3]);          // 3
// getLast(["a", "b", "c"]);    // "c"
// getLast([true, false]);      // false
// getLast<number>([]);         // undefined

// ÚKOL 2 – wrapInArray
//
// Vytvoř generickou funkci wrapInArray.
//
// Požadavky:
// - Přijímá jednu hodnotu libovolného typu.
// - Vrací pole obsahující tuto hodnotu.
// - Zachovává typ předané hodnoty.
const wrapInArray = <T>(value: T): [T] => {
  return [value];
}
//
// Testovací příklady:
console.log(wrapInArray(10));
console.log(wrapInArray("Hello"));
console.log(wrapInArray(true));
console.log(wrapInArray({ id: 1 }));
// wrapInArray(10);        // [10]
// wrapInArray("Hello");   // ["Hello"]
// wrapInArray(true);      // [true]
// wrapInArray({ id: 1 }); // [{ id: 1 }]


// ÚKOL 3 – createEntry
//
// Vytvoř generickou funkci createEntry.
//
// Požadavky:
// - Používá dva nezávislé generické parametry.
// - Přijímá dva argumenty: key a value.
// - Vrací objekt obsahující properties key a value.
// - Zachovává typ obou argumentů.
const createEntry = <T, U>(key: T, value: U): {key: T, value: U} => {
  return {
    key,
    value
  }
}
//
// Testovací příklady:
console.log(createEntry("age", 28))
// createEntry("age", 28);
// Výsledek: { key: "age", value: 28 }

console.log(createEntry(1, true))
// createEntry(1, true);
// Výsledek: { key: 1, value: true }

console.log(createEntry("user", { name: "Daniel" }))
// createEntry("user", { name: "Daniel" });

// ÚKOL 4 – findById
//
// Vytvoř generickou funkci findById.
//
// Požadavky:
// - Přijímá pole objektů a id.
// - Každý objekt musí mít property id typu string.
// - Použij generic constraint.
// - Vrátí objekt s odpovídajícím id.
// - Pokud objekt neexistuje, vrátí undefined.
// - Zachovává kompletní typ nalezeného objektu.
const findById = <T extends {id: string } >(array: T[], id: string): T | undefined  => {
  return array.find( a => a.id === id)
}
// Testovací data:

const users = [
  { id: "1", name: "Daniel", age: 28 },
  { id: "2", name: "Petr", age: 25 }
];

const tasks = [
  { id: "1", name: "Learn TS", completed: false },
  { id: "2", name: "Learn React", completed: true }
];

console.log(findById(users, "1"))
console.log(findById(tasks, "2"))
console.log(findById(users, "99"))
// console.log(findById([{ name: "Petr" }], "1"))

// findById(users, "1");
// findById(tasks, "2");
// findById(users, "99"); // undefined
//
// findById([{ name: "Petr" }], "1"); // TS Error

// ÚKOL 5 – mergeObjects
//
// Vytvoř generickou funkci mergeObjects.
// Požadavky:
// - Přijímá dva objekty různých typů.
// - Použij dva generické parametry.
// - Oba typy musí být omezené pomocí extends object.
// - Vrátí nový objekt obsahující properties obou objektů.
// - Použij spread operator.
// - Pro návratový typ použij intersection type.
const mergeObjects = <T extends object, U extends object>(obj1:T, obj2:U) : T & U => {
  return {...obj1, ...obj2}
}
// Pro tento úkol předpokládej, že objekty nemají
// společné klíče.
//
// Testovací příklad:

const personalInfo = {
  name: "Daniel",
  age: 28
};

const contactInfo = {
  email: "daniel@example.com",
  phone: "123456789"
};

const merged = mergeObjects(personalInfo, contactInfo);
console.log(merged);
//
// merged.name;  // OK
// merged.email; // OK
//
// mergeObjects(123, contactInfo); // TS Error


// ÚKOL 6 – updateProperty
//
// Vytvoř generickou funkci updateProperty.
//
// Přijímá tři argumenty:
// - obj: objekt
// - key: klíč objektu
// - value: nová hodnota dané property

const updateProperty = <T extends object, K extends keyof T>(obj: T, key: K, value: T[K]): T => {
  return {...obj, [key]: value}
}
//
// Požadavky:
// - Použij dva generické parametry.
// - Použij keyof.
// - Použij indexed access type T[K].
// - Klíč musí existovat v objektu.
// - Nová hodnota musí odpovídat typu vybrané property.
// - Neměň původní objekt.
// - Vrať nový aktualizovaný objekt.
//
// Testovací data:

const profile = {
  name: "Daniel",
  age: 28,
  active: true
};

// updateProperty(profile, "name", "Petr"); // OK
// updateProperty(profile, "age", 30);      // OK
// updateProperty(profile, "active", false); // OK
//
// updateProperty(profile, "age", "30");    // TS Error
// updateProperty(profile, "email", "a@b.cz"); // TS Error


// ÚKOL 7 – PaginatedResponse
//
// Vytvoř generický interface PaginatedResponse.
//
// Properties:
// - data: pole generického typu
// - page: number
// - limit: number
// - totalItems: number
// - totalPages: number
//
interface PaginatedResponse<T> {
  data: T[];
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number
}
// Následně vytvoř generickou funkci paginate.
//
const paginate = <T>(items: T[], page: number, limit: number): PaginatedResponse<T> => {
  if (!Number.isInteger(page) || page <= 0) throw new Error("invalid page");
  if (!Number.isInteger(limit) || limit <= 0) throw new Error("invalid limit");

  const totalItems = items.length;

  const skip = (page - 1) * limit;

  const data = items.slice(skip, (skip + limit));
  const totalPages = Math.ceil( totalItems / limit);

  return {
    data,
    page,
    limit,
    totalItems,
    totalPages
  }

}
// Parametry:
// - items: pole libovolného typu
// - page: number
// - limit: number
//
// Návratový typ:
// - PaginatedResponse s odpovídajícím generickým typem.
//
// Požadavky:
// - page a limit musí být kladná celá čísla.
// - Při neplatném page nebo limit vyhoď Error.
// - Vypočítej offset.
// - Použij slice pro výběr položek.
// - Vypočítej totalPages pomocí Math.ceil.
// - Neměň původní pole.
//
// Testovací data:

const numbers = [10, 20, 30, 40, 50];

 console.log(paginate(numbers, 2, 2));
//
// Očekávaný výsledek:
// {
//   data: [30, 40],
//   page: 2,
//   limit: 2,
//   totalItems: 5,
//   totalPages: 3
// }
//
// paginate(numbers, 3, 2); // data: [50]
console.log(paginate(numbers, 4, 2)); // data: []
// paginate(numbers, 0, 2); // Error


// ÚKOL 8 – Result a narrowing
//
// Vytvoř generický type alias Result<TData, TError>.
// TError má výchozí typ string.
//
// Result je discriminated union:
//
// Varianta 1:
// - success: true
// - data: TData
//
// Varianta 2:
// - success: false
// - error: TError
type Result<TData, TError = string> =
  | {
      success: true,
      data: TData
    }
  | {
      success: false,
      error: TError
    };
// Následně vytvoř generickou funkci getResultData.
//
// Požadavky:
// - Přijímá Result.
// - Pokud success === true, vrátí data.
// - Pokud success === false, vrátí undefined.
// - Použij narrowing.
// - Zachovává typ data.
const getResultData = <TData, TError>(
  result: Result<TData, TError>
): TData | undefined => {

  if(!result.success) return undefined;

  return result.data
}
// Testovací data:

const successResult: Result<number> = {
  success: true,
  data: 100
};

const errorResult: Result<number> = {
  success: false,
  error: "Something went wrong"
};

getResultData(successResult); // 100
getResultData(errorResult);   // undefined