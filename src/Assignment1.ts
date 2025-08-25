interface Employee {
    id: number;
    name: string;
    position: string;
    salary: number;
}

const employees: Employee[] = [
    { id: 1, name: "Jack", position: "Manager", salary: 100000 },
    { id: 2, name: "Mhok", position: "Designer", salary: 90000 },
    { id: 3, name: "Beer", position: "Developer", salary: 95000 }
];

function findEmployeeByName(name: string): Employee | undefined {
    return employees.find(emp => emp.name.toLowerCase() === name.toLowerCase());
}

console.log("All Employees:");
employees.forEach(emp => {
    console.log(`${emp.name} - ${emp.position} - ${emp.salary}`);
});

const found = findEmployeeByName("Jack");
console.log("Search result:");
console.log(found);
