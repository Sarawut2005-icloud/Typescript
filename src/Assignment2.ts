class Course {
    name: string;
    grade: number;

    constructor(name: string, grade: number) {
        this.name = name;
        this.grade = grade;
    }
}

class Student {
    studentID: number;
    name: string;
    courses: Course[];

    constructor(studentID: number, name: string, courses: Course[]) {
        this.studentID = studentID;
        this.name = name;
        this.courses = courses;
    }

    addCourse(course: Course): void {
        this.courses.push(course);
    }

    getAverage(): number {
        if (this.courses.length === 0) return 0;
        const total = this.courses.reduce((sum, c) => sum + c.grade, 0);
        return total / this.courses.length;
    }

    getCourseData(): { [key: string]: number } {
        const data: { [key: string]: number } = {};
        this.courses.forEach(c => {
            data[c.name] = c.grade;
        });
        data["Average"] = parseFloat(this.getAverage().toFixed(2));
        return data;
    }
}


const student1 = new Student(1, "Jack", [
    new Course("Web Designer", 85),
    new Course("English For Science and Innovation", 90),
    new Course("Software Engineering", 80),
    new Course("Math for Computer Science", 75)
]);

const student2 = new Student(2, "Mhok", [
    new Course("Web Designer", 80),
    new Course("English For Science and Innovation", 75),
    new Course("Software Engineering", 80),
    new Course("Math for Computer Science", 85)
]);

const student3 = new Student(3, "Beer", [
    new Course("Web Designer", 95),
    new Course("English For Science and Innovation", 88),
    new Course("Software Engineering", 92),
    new Course("Math for Computer Science", 90)
]);

const students: Student[] = [student1, student2, student3];

function printStudents(title: string, students: Student[]) {
    console.log(`\n=== ${title} ===`);
    students.forEach(s => {
        console.log(`Student ID: ${s.studentID}, Name: ${s.name}`);
        console.table(s.getCourseData());
    });
}

printStudents("สถานะเริ่มต้นของข้อมูล", students);

student1.addCourse(new Course("Data Structure and Algorithm", 88));
student2.addCourse(new Course("Data Structure and Algorithm", 82));
student3.addCourse(new Course("Data Structure and Algorithm", 90));

printStudents("หลังจากเพิ่มรายวิชาให้นักศึกษา", students);
