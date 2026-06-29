//function paradigm
const totalSalary = (basicSalary, bonus, tax) => {
    return basicSalary + bonus - tax;
}
const total = totalSalary(30000, 5000, 500);
console.log("Your salary =" + total);