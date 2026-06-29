//same salary finding but with OOP concept ( simple example of oop)
const employee = {
    basicSalary: 30000,
    bonus: 5000,
    tax: 500,
    totalSalary: function () {
        return this.basicSalary + this.bonus - this.tax;
    } //do not use => arrow function
};
const result = employee.totalSalary();
console.log('Your salary = ' + result);
// this is a way to create object litrals we know traditional way

