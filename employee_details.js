const employees = [
    { id: 1, name: 'John Doe', age: 30, department: 'IT', salary: 50000,specialization:'Javascript' }, // Corrected salary for a more realistic value
    // FIX: Changed 'Salary' to 'salary' for consistency. This is the most critical fix.
    { id: 2, name: 'Alice Smith', age: 28, department: 'HR', salary: 45000,specialization:'Python' },
    { id: 3, name: 'Bob Johnson', age: 35, department: 'Finance', salary: 60000 ,specialization:'Java'},
];

// Function to display all employees
function displayEmployees() {
    const totalEmployees = employees.map(employee =>
        `<p>${employee.id}: ${employee.name} - ${employee.department} - $${employee.salary}</p>`
    ).join('');
    document.getElementById('employeesDetails').innerHTML = totalEmployees;
}

// Function to calculate total salaries
function calculateTotalSalaries() {
    const totalSalaries = employees.reduce((acc, employee) => acc + employee.salary, 0);
    // FIX: Corrected the template literal from '$$' to '$'
    alert(`Total Salaries: $${totalSalaries}`);
}

// Function to display HR employees
function displayHREmployees() {
    const hrEmployees = employees.filter(employee => employee.department === 'HR');
    // FIX: Removed the duplicate employee.name
    const hrEmployeesDisplay = hrEmployees.map(employee =>
        `<p>${employee.id}: ${employee.name} - ${employee.department} - $${employee.salary}</p>`
    ).join('');
    // FIX: Corrected the typo from 'employeeDetails' to 'employeesDetails'
    document.getElementById('employeesDetails').innerHTML = hrEmployeesDisplay;
}

// Function to find an employee by their ID
function findEmployeeByID(employeeId) {
    const foundEmployee = employees.find(employee => employee.id === employeeId);
    if (foundEmployee) {
        // FIX: Removed the duplicate foundEmployee.name
        document.getElementById('employeesDetails').innerHTML = `<p>${foundEmployee.id}: ${foundEmployee.name} - ${foundEmployee.department} - $${foundEmployee.salary}</p>`;
    } else {
        // FIX: Corrected the typo from 'employeeDetails' to 'employeesDetails'
        document.getElementById('employeesDetails').innerHTML = '<p>No employee has been found with this ID.</p>';
    }
}
function findEmployeeByskill(){
    const skilledEmployee = employees.find(employee => employee.specialization === 'Javascript')
    if(skilledEmployee){
        document.getElementById('employeesDetails').innerHTML=`<p>${skilledEmployee.id}: ${skilledEmployee.name} - ${skilledEmployee.department} - $${skilledEmployee.salary}</p>`;
    }
    else{
        document.getElementById('employeesDetails').innerHTML=`<p>No emplyee has been foundwith this specialisation.</p>`;
    }
}