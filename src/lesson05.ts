// ========================================
// ÚKOL 1 – Type aliases
// ========================================

// 1. Vytvoř type alias UserId typu number.
type UserId = number;

// 2. Vytvoř type alias Role, který povoluje:
//    "admin", "user", "moderator".
type Role = "admin" | "user" | "moderator";

// 3. Vytvoř type alias User obsahující:
//    - id: UserId
//    - name: string
//    - email: string
//    - role: Role
//    - isActive: boolean
type User = {
  id: UserId;
  name: string;
  email: string;
  role: Role;
  isActive: boolean;
}

// 4. Vytvoř dva uživatele typu User.
const user1: User = {
  id: 1,
  name: "Petr",
  email: "petr@example.com",
  role: "user",
  isActive: true
};

const user2: User = {
  id: 2,
  name: "Jan",
  email: "Jan@example.com",
  role: "admin",
  isActive: false
};

// 5. Vytvoř pole users obsahující oba uživatele.
const users: User[] = [user1, user2];

// 6. Vytvoř funkci getActiveUsers:
//    - přijímá pole uživatelů
//    - vrací pouze aktivní uživatele
//    - explicitně definuj návratový typ

const getActiveUsers = (users: User[]): User[] => {
  return users.filter(user => user.isActive);
};

// 7. Otestuj funkci pomocí console.log().

console.log(getActiveUsers(users));

// ========================================
// ÚKOL 2 – Interfaces
// ========================================

// 1. Vytvoř interface Product:
//    - id: number (readonly)
//    - name: string
//    - price: number
//    - description: string (optional)
//    - inStock: boolean
interface Product {
  readonly id: number;
  name: string;
  price: number;
  description?: string;
  inStock: boolean;
}

// 2. Vytvoř dva produkty.
//    Jeden s description a druhý bez description.
const product1: Product = {
  id: 1,
  name: "iPhone",
  price: 399,
  description: "new Iphone 18",
  inStock: true
}
const product2: Product = {
  id: 2,
  name: "MacBook",
  price: 899,
  inStock: false
}
// 3. Zkus změnit cenu produktu.
product1.price = 499;

// 4. Zkus změnit id produktu.
//    Sleduj chybu a následně řádek zakomentuj.

// product2.id = 3;

// 5. Vytvoř funkci getProductDescription:
//    - přijímá Product
//    - vrací description
//    - pokud description neexistuje,
//      vrátí "No description available"
//    - návratový typ bude string

const getProductDescription = (product: Product): string => {
  return product.description ? product.description : "No description available";
}

// 6. Otestuj funkci pro oba produkty.

console.log(getProductDescription(product1));
console.log(getProductDescription(product2));

// ========================================
// ÚKOL 3 – Nested types
// ========================================

// 1. Vytvoř interface Address:
//    - street: string
//    - city: string
//    - zipCode: string
interface Address {
  street: string;
  city: string;
  zipCode: string;
}

// 2. Vytvoř interface OrderItem:
//    - productId: number
//    - name: string
//    - price: number
//    - quantity: number
interface OrderItem {
  productId: number;
  name: string;
  price: number;
  quantity: number;
}

// 3. Vytvoř interface Order:
//    - id: number (readonly)
//    - customerName: string
//    - address: Address
//    - items: pole OrderItem
//    - createdAt: Date

interface Order {
  readonly id: number;
  customerName: string;
  address: Address;
  items: OrderItem[];
  createdAt: Date;
}

// 4. Vytvoř objednávku se třemi položkami.
const order: Order = {
  id: 1,
  customerName: "Tomas",
  address: {
    street: "Long street",
    city: "London",
    zipCode: "12345"
  },
  items: [
    {
      productId: 1, name: "iPhone", price: 399, quantity: 1
    },
    {
      productId: 2, name: "Kabel", price: 49, quantity: 2
    },
    {
      productId: 3, name: "AC Adapter", price: 29, quantity: 1
    },
  ],
  createdAt: new Date()
}

// 5. Vytvoř funkci calculateOrderTotal:
//    - přijímá Order
//    - vypočítá celkovou cenu objednávky
//    - zohledňuje price i quantity
//    - vrací number

const calculateOrderTotal = (order : Order): number => {
  const orderItems = order.items;
  return orderItems.reduce(
    (total, item) => total + (item.price * item.quantity), 0);
}

// 6. Vytvoř funkci getOrderItemNames:
//    - přijímá Order
//    - vrací pole názvů všech položek

const getOrderItemNames = (order: Order): string[] => {
  const orderItems = order.items;
  return orderItems.map(item => item.name)
}

// 7. Otestuj obě funkce.
console.log(calculateOrderTotal(order));
console.log(getOrderItemNames(order));

// ========================================
// ÚKOL 4 – Interface extends
// ========================================

// 1. Vytvoř interface BaseEntity:
//    - id: number (readonly)
//    - createdAt: Date
//    - updatedAt: Date
interface BaseEntity {
  readonly id: number;
  createdAt: Date;
  updatedAt: Date;
}

// 2. Vytvoř interface Person,
//    který rozšiřuje BaseEntity:
//    - name: string
//    - email: string
interface Person extends BaseEntity {
  name: string;
  email: string;
}

// 3. Vytvoř interface Employee,
//    který rozšiřuje Person:
//    - salary: number
//    - department: string
interface Employee extends Person {
  salary: number;
  department: string;
}

// 4. Vytvoř interface Manager,
//    který rozšiřuje Employee:
//    - teamSize: number
interface Manager extends Employee {
  teamSize: number;
}

// 5. Vytvoř objekt typu Manager.
const manager: Manager = {
  id: 1,
  name: "Jim",
  email: "jim@example.com",
  salary: 1500,
  department: "IT",
  teamSize: 15,
  createdAt: new Date(2022),
  updatedAt: new Date(2025)
}

// 6. Vytvoř funkci printPerson:
//    - přijímá Person
//    - vypíše name a email
//    - vrací void
const printPerson = (person: Person): void => {
  console.log(person.name, person.email);
}

// 7. Předej funkci printPerson objekt Manager.
printPerson(manager);

// 8. Vysvětli, proč to funguje.
// funguje to protože Manager rozšiřuje Person,
// to znamená že Manager bude mít atributy Persona.

// ========================================
// ÚKOL 5 – Intersection types
// ========================================

// 1. Vytvoř type alias Identifiable:
//    - id: number
type Identifiable = {
  id: number;
};

// 2. Vytvoř type alias Timestamped:
//    - createdAt: Date
//    - updatedAt: Date
type Timestamped = {
  createdAt: Date;
  updatedAt: Date;
};

// 3. Vytvoř type alias PostContent:
//    - title: string
//    - content: string
//    - published: boolean
type PostContent = {
  title: string;
  content: string;
  published: boolean;
};

// 4. Pomocí operátoru & vytvoř typ Post,
//    který kombinuje všechny tři typy.
type Post = Identifiable & Timestamped & PostContent;

// 5. Vytvoř objekt typu Post.
let id = 1;
const post: Post = {
  id: id++,
  createdAt: new Date("2025"),
  updatedAt: new Date("2026"),
  title: "testík",
  content: "obsah obsah",
  published: false
}

// 6. Vytvoř funkci publishPost:
//    - přijímá Post
//    - vrací nový objekt typu Post
//    - nastaví published na true
//    - aktualizuje updatedAt
//    - nesmí změnit původní objekt
const publishPost = (post: Post): Post => {
  return {
    ...post,
    id: id++,
    published: true,
    updatedAt: new Date
  }
}

// 7. Otestuj funkci a vypiš původní
//    i upravený objekt.
const publishedPost = publishPost(post);

console.log(post);
console.log(publishedPost);
