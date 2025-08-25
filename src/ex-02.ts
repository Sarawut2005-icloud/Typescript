const students: string[] = [
    "พศวีร์", "มาร์คคริส", "ขุนพล", "ชุติวัฒน์",
    "คิมจินวุค", "ชญานนท์", "ณัฐกิตติ์", "ภูธัชชัย",
    "เดชาวัต", "อชิรกรณ์", "จั๋งธีร์", "ภีมวสุ"
];

console.log("=== Using forEach ===");
students.forEach(name => {
    console.log("Student:", name);
});
console.log("Total Students:", students.length);

console.log("\n=== Using map ===");
students.map(name => console.log("Student:", name));
console.log("Total Students:", students.length);

console.log("\n=== Using map + Total in one line ===");
console.log("Students:");
students.map(name => console.log("-", name));
console.log("Total Students:", students.length);
