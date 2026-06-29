//more cleaner way to deal constructor function inside class
class Employee{
    constructor(){
        this.name = "Vaishakh";
        this.salary = 30000;
        this.bonus = 5000;
        this.tax = 500;
    }
    totalSalary(){
        return this.salary + this.bonus - this.tax;
    }
}
const result = new Employee(); //this is where object is stored ( called instance)
console.log(`Name: ${result.name}
Salary: ${result.totalSalary()}`);
//you have to understand factory function and constructor fucntion inorder to understand class 