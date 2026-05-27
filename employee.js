class Employee{
    constructor(name,age , salary) {
        this.name = name;
        this.age = age;
        this.salary = salary;
    }

    // פונקציית עזר להפיכת העובד לטקסט שיישמר בקובץ
    toString() {
        return `Name: ${this.name}, Age: ${this.age}, Salary: ${this.salary}`;
    }
}
module.exports = Employee;