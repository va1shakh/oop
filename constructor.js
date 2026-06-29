//creating object using constructor funciton 
//this is a special type of fucntion in js
function Employee(){ //first letter of function name must be in upperCase
    this.salary = 30000;
    this.bonus = 5000;
    this.tax = 500;
    this.totalSalary = function(){
        return this.salary + this.bonus - this.tax;
    };
}
const result = new Employee(); //calling is different
console.log('Your salary = ' + result.totalSalary());