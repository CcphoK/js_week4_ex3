// TODO: Create a global variable called globalCount
let globalCount = 10;

// TODO: Create a function that demonstrates local scope
function showLocalScope() {
    let localCount = 5;
    console.log("Inside function - localCount:", localCount);
}

// TODO: Create a function that tries to modify both variables
function modifyVariables() {
    globalCount = 20; // Modifies global variable
    let localCount = 15; // Creates new local variable
    console.log("Modified globalCount:", globalCount);
    console.log("Local localCount:", localCount);
}

// TODO: Create a Student constructor function
function Student(name, age, grade) {
    this.name = name;
    this.age = age;
    this.grade = grade;
}

// TODO: Create several student instances
const student1 = new Student("Amohelang", 20, "A");
const student2 = new Student("Thina", 22, "B");
const student3 = new Student("Abdul", 19, "A-");

// TODO: Create an object literal with nested properties
const school = {
    name: "Camps Bay High",
    address: {
        street: "314 Imam Haron Rd",
        city: "Cape Town",
        zipCode: "7750"
    },
    departments: {
        math: ["Algebra", "Geometry"],
        science: ["Biology", "Chemistry"]
    }
};

// Test the code
console.log("=== Scope Demonstration ===");
console.log("Initial globalCount:", globalCount);
showLocalScope();
modifyVariables();
console.log("Final globalCount:", globalCount);

console.log("\n=== Student Objects ===");
console.log(student1);
console.log(student2);
console.log(student3);

console.log("\n=== Nested Object ===");
console.log(school);
console.log("School city:", school.address.city);
console.log("Math courses:", school.departments.math);