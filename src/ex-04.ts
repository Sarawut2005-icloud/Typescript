function filterByKeyEquals<T, K extends keyof T>(items: T[], key: K, value: T[K]): T[] {
    return items.filter(item => item[key] === value);
}


type Employee = { id: number; name: string; role: "dev" | "designer" | "manager" };

const employees: Employee[] = [
    { id: 1, name: "Alice", role: "dev" },
    { id: 2, name: "Bob", role: "designer" },
    { id: 3, name: "Charlie", role: "dev" },
];

const devs = filterByKeyEquals(employees, "role", "dev");
console.log("Employees (role=dev):", devs);


type Product = { id: number; title: string; category: "laptop" | "phone" };

const products: Product[] = [
    { id: 101, title: "UltraBook", category: "laptop" },
    { id: 102, title: "Pocket", category: "phone" },
];

const laptops = filterByKeyEquals(products, "category", "laptop");
console.log("Products (category=laptop):", laptops);
