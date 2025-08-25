type Member = {
    nameTH: string;
    nameEN: string;
    heightCm: number;
    age: number;
};

const BUS_MEMBERS: Member[] = [
    { nameTH: "อลัน พศวีร์ ศรีอรุโณทัย", nameEN: "Alan", heightCm: 185, age: 23 },
    { nameTH: "มาร์ค กฤษณ์ กัญจนาทิพย์", nameEN: "Marckris", heightCm: 172, age: 22 },
    { nameTH: "ขุนพล ปองพล ปัญญามิตร", nameEN: "Khunpol", heightCm: 179, age: 22 },
    { nameTH: "ฮาร์ท ชุติวัฒน์ จันเคน", nameEN: "Heart", heightCm: 174, age: 22 },
    { nameTH: "จินวุค คิม", nameEN: "Jinwook", heightCm: 178, age: 21 },
    { nameTH: "ไทย ชญานนท์ ภาคฐิน", nameEN: "Thai", heightCm: 178, age: 20 },
    { nameTH: "เน็กซ์ ณัฐกิตติ์ แช่มดารา", nameEN: "Nex", heightCm: 180, age: 20 },
    { nameTH: "ภู ธัชชัย ลิ้มปัญญากุล", nameEN: "Phu", heightCm: 180, age: 20 },
    { nameTH: "คอปเปอร์ เดชาวัต พรเดชาพิพัฒ", nameEN: "Copper", heightCm: 173, age: 19 },
    { nameTH: "เอเอ อชิรกรณ์ สุวิทยะเสถียร", nameEN: "AA", heightCm: 178, age: 19 },
    { nameTH: "จั๋ง ธีร์ บุญเสริมสุวงศ์", nameEN: "Jungt", heightCm: 173, age: 19 },
    { nameTH: "ภีม วสุพล พรพนานุรักษ์", nameEN: "Peem", heightCm: 187, age: 19 }
];

function addMember(member: Member): void {
    BUS_MEMBERS.push(member);
}

function findByName(name: string): Member | undefined {
    const q = name.trim().toLowerCase();
    return BUS_MEMBERS.find(m =>
        m.nameTH.toLowerCase() === q || m.nameEN.toLowerCase() === q
    );
}

function findByAge(age: number): Member[] {
    return BUS_MEMBERS.filter(m => m.age >= age);
}

function removeMember(name: string): boolean {
    const q = name.trim().toLowerCase();
    const index = BUS_MEMBERS.findIndex(m =>
        m.nameTH.toLowerCase() === q || m.nameEN.toLowerCase() === q
    );
    if (index !== -1) {
        BUS_MEMBERS.splice(index, 1);
        return true;
    }
    return false;
}

console.log("สมาชิกทั้งหมด:");
BUS_MEMBERS.forEach(m => {
    console.log(`- ${m.nameTH} (${m.nameEN}), สูง ${m.heightCm} ซม., อายุ ${m.age} ปี`);
});

addMember({ nameTH: "อรรถวิท", nameEN: "Attawit", heightCm: 160, age: 47 });

const memberJoe = findByName("Joe");
console.log(memberJoe ? `พบสมาชิกชื่อ Joe: ${memberJoe.nameTH} (${memberJoe.nameEN})` : "ไม่พบสมาชิกชื่อ Joe");

const membersByAge = findByAge(20);
console.log("สมาชิกที่มีอายุ 20 ปีขึ้นไป:");
membersByAge.forEach(m => {
    console.log(`- ${m.nameTH} (${m.nameEN}), สูง ${m.heightCm} ซม., อายุ ${m.age} ปี`);
});

const removed = removeMember("Thai");
console.log(removed ? "ลบสมาชิกสำเร็จ" : "ไม่พบสมาชิกที่จะลบ");

console.log("สมาชิกหลังลบ:");
BUS_MEMBERS.forEach(m => {
    console.log(`- ${m.nameTH} (${m.nameEN}), สูง ${m.heightCm} ซม., อายุ ${m.age} ปี`);
});
