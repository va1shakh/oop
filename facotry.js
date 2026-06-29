function employee(){
    return {
        salary: 30000,
        bonus: 5000,
        tax: 500,
        totalSalary(){
            return this.salary + this.bonus - this.tax;
        }
    };
}
const result = employee();
console.log('Your salary = ' + result.totalSalary());
//this is factory way to create an object , in simple term: a function which returns an object