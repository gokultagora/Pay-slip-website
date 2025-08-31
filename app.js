// Employee Payslip Generator Application
class PayslipGenerator {
    constructor() {
        this.defaultData = {
            company: {
                name: "Your Company Name",
                address: "Company Address Line 1\nCity, State - PIN",
                phone: "+91 XXXXX XXXXX",
                email: "hr@company.com"
            },
            employee: {
                name: "Employee Name",
                id: "EMP001",
                designation: "Software Developer",
                department: "IT Department",
                bankAccount: "XXXX-XXXX-XXXX-1234",
                payPeriod: "January 2025",
                payDate: "2025-01-31"
            },
            earnings: [
                {name: "Basic Salary", amount: 25000, required: true},
                {name: "House Rent Allowance (HRA)", amount: 10000, required: false},
                {name: "Conveyance Allowance", amount: 2000, required: false},
                {name: "Medical Allowance", amount: 1500, required: false},
                {name: "Special Allowance", amount: 5000, required: false},
                {name: "Performance Bonus", amount: 0, required: false},
                {name: "Overtime Pay", amount: 0, required: false}
            ],
            deductions: [
                {name: "Income Tax (TDS)", amount: 3000, required: false},
                {name: "Employee Provident Fund (EPF)", amount: 1800, required: false},
                {name: "Employee State Insurance (ESI)", amount: 200, required: false},
                {name: "Professional Tax", amount: 200, required: false},
                {name: "Loan Deduction", amount: 0, required: false},
                {name: "Other Deductions", amount: 0, required: false}
            ]
        };

        this.init();
    }

    init() {
        this.bindEvents();
        this.initializeForm();
        this.generateEarningsFields();
        this.generateDeductionsFields();
        this.updatePreview();
    }

    bindEvents() {
        // Form input events
        document.getElementById('payslipForm').addEventListener('input', () => this.updatePreview());
        document.getElementById('payslipForm').addEventListener('change', () => this.updatePreview());

        // Button events
        document.getElementById('addEarning').addEventListener('click', () => this.addCustomEarning());
        document.getElementById('addDeduction').addEventListener('click', () => this.addCustomDeduction());
        document.getElementById('printPayslip').addEventListener('click', () => this.printPayslip());
        document.getElementById('resetForm').addEventListener('click', () => this.resetForm());
        document.getElementById('downloadPdf').addEventListener('click', () => this.printPayslip());
    }

    initializeForm() {
        // Initialize company information
        document.getElementById('companyName').value = this.defaultData.company.name;
        document.getElementById('companyAddress').value = this.defaultData.company.address;
        document.getElementById('companyPhone').value = this.defaultData.company.phone;
        document.getElementById('companyEmail').value = this.defaultData.company.email;

        // Initialize employee information
        document.getElementById('employeeName').value = this.defaultData.employee.name;
        document.getElementById('employeeId').value = this.defaultData.employee.id;
        document.getElementById('designation').value = this.defaultData.employee.designation;
        document.getElementById('department').value = this.defaultData.employee.department;
        document.getElementById('bankAccount').value = this.defaultData.employee.bankAccount;
        document.getElementById('payPeriod').value = this.defaultData.employee.payPeriod;
        document.getElementById('payDate').value = this.defaultData.employee.payDate;
    }

    generateEarningsFields() {
        const container = document.getElementById('earningsContainer');
        container.innerHTML = '';

        this.defaultData.earnings.forEach((earning, index) => {
            const earningElement = this.createEarningElement(earning, index);
            container.appendChild(earningElement);
        });
    }

    generateDeductionsFields() {
        const container = document.getElementById('deductionsContainer');
        container.innerHTML = '';

        this.defaultData.deductions.forEach((deduction, index) => {
            const deductionElement = this.createDeductionElement(deduction, index);
            container.appendChild(deductionElement);
        });
    }

    createEarningElement(earning, index) {
        const div = document.createElement('div');
        div.className = 'earning-item';
        div.innerHTML = `
            <div class="form-group">
                <label class="form-label">Earning Name</label>
                <input type="text" class="form-control earning-name" value="${earning.name}" ${earning.required ? 'readonly' : ''}>
            </div>
            <div class="form-group">
                <label class="form-label">Amount (₹)</label>
                <input type="number" class="form-control earning-amount" value="${earning.amount}" min="0" step="0.01">
            </div>
            ${!earning.required ? '<button type="button" class="remove-btn" onclick="this.parentElement.remove(); window.payslipGenerator.updatePreview();">×</button>' : '<div></div>'}
        `;
        return div;
    }

    createDeductionElement(deduction, index) {
        const div = document.createElement('div');
        div.className = 'deduction-item';
        div.innerHTML = `
            <div class="form-group">
                <label class="form-label">Deduction Name</label>
                <input type="text" class="form-control deduction-name" value="${deduction.name}" ${deduction.required ? 'readonly' : ''}>
            </div>
            <div class="form-group">
                <label class="form-label">Amount (₹)</label>
                <input type="number" class="form-control deduction-amount" value="${deduction.amount}" min="0" step="0.01">
            </div>
            ${!deduction.required ? '<button type="button" class="remove-btn" onclick="this.parentElement.remove(); window.payslipGenerator.updatePreview();">×</button>' : '<div></div>'}
        `;
        return div;
    }

    addCustomEarning() {
        const container = document.getElementById('earningsContainer');
        const newEarning = this.createEarningElement({name: 'Custom Earning', amount: 0, required: false}, -1);
        container.appendChild(newEarning);
        this.updatePreview();
    }

    addCustomDeduction() {
        const container = document.getElementById('deductionsContainer');
        const newDeduction = this.createDeductionElement({name: 'Custom Deduction', amount: 0, required: false}, -1);
        container.appendChild(newDeduction);
        this.updatePreview();
    }

    updatePreview() {
        this.updateCompanyInfo();
        this.updateEmployeeInfo();
        this.updateEarningsPreview();
        this.updateDeductionsPreview();
        this.calculateTotals();
    }

    updateCompanyInfo() {
        document.getElementById('previewCompanyName').textContent = 
            document.getElementById('companyName').value || this.defaultData.company.name;
        
        const address = document.getElementById('companyAddress').value || this.defaultData.company.address;
        document.getElementById('previewCompanyAddress').innerHTML = address.replace(/\n/g, '<br>');
        
        document.getElementById('previewCompanyPhone').textContent = 
            document.getElementById('companyPhone').value || this.defaultData.company.phone;
        
        document.getElementById('previewCompanyEmail').textContent = 
            document.getElementById('companyEmail').value || this.defaultData.company.email;
    }

    updateEmployeeInfo() {
        document.getElementById('previewEmployeeName').textContent = 
            document.getElementById('employeeName').value || this.defaultData.employee.name;
        
        document.getElementById('previewEmployeeId').textContent = 
            document.getElementById('employeeId').value || this.defaultData.employee.id;
        
        document.getElementById('previewDesignation').textContent = 
            document.getElementById('designation').value || this.defaultData.employee.designation;
        
        document.getElementById('previewDepartment').textContent = 
            document.getElementById('department').value || this.defaultData.employee.department;
        
        document.getElementById('previewBankAccount').textContent = 
            document.getElementById('bankAccount').value || this.defaultData.employee.bankAccount;
        
        document.getElementById('previewPayPeriod').textContent = 
            document.getElementById('payPeriod').value || this.defaultData.employee.payPeriod;
        
        const payDate = document.getElementById('payDate').value;
        if (payDate) {
            const date = new Date(payDate);
            document.getElementById('previewPayDate').textContent = date.toLocaleDateString('en-IN');
        } else {
            document.getElementById('previewPayDate').textContent = '31/01/2025';
        }
    }

    updateEarningsPreview() {
        const earningsContainer = document.getElementById('previewEarnings');
        earningsContainer.innerHTML = '';

        const earningItems = document.querySelectorAll('.earning-item');
        earningItems.forEach(item => {
            const name = item.querySelector('.earning-name').value;
            const amount = parseFloat(item.querySelector('.earning-amount').value) || 0;

            if (name && amount > 0) {
                const earningDiv = document.createElement('div');
                earningDiv.className = 'breakdown-item';
                earningDiv.innerHTML = `
                    <span class="name">${name}</span>
                    <span class="amount">₹${amount.toLocaleString('en-IN')}</span>
                `;
                earningsContainer.appendChild(earningDiv);
            }
        });

        if (earningsContainer.children.length === 0) {
            earningsContainer.innerHTML = '<div class="empty-breakdown">No earnings added</div>';
        }
    }

    updateDeductionsPreview() {
        const deductionsContainer = document.getElementById('previewDeductions');
        deductionsContainer.innerHTML = '';

        const deductionItems = document.querySelectorAll('.deduction-item');
        deductionItems.forEach(item => {
            const name = item.querySelector('.deduction-name').value;
            const amount = parseFloat(item.querySelector('.deduction-amount').value) || 0;

            if (name && amount > 0) {
                const deductionDiv = document.createElement('div');
                deductionDiv.className = 'breakdown-item';
                deductionDiv.innerHTML = `
                    <span class="name">${name}</span>
                    <span class="amount">₹${amount.toLocaleString('en-IN')}</span>
                `;
                deductionsContainer.appendChild(deductionDiv);
            }
        });

        if (deductionsContainer.children.length === 0) {
            deductionsContainer.innerHTML = '<div class="empty-breakdown">No deductions added</div>';
        }
    }

    calculateTotals() {
        let totalEarnings = 0;
        let totalDeductions = 0;

        // Calculate total earnings
        document.querySelectorAll('.earning-amount').forEach(input => {
            totalEarnings += parseFloat(input.value) || 0;
        });

        // Calculate total deductions
        document.querySelectorAll('.deduction-amount').forEach(input => {
            totalDeductions += parseFloat(input.value) || 0;
        });

        const netPay = totalEarnings - totalDeductions;

        // Update preview
        document.getElementById('totalEarnings').textContent = `₹${totalEarnings.toLocaleString('en-IN')}`;
        document.getElementById('totalDeductions').textContent = `₹${totalDeductions.toLocaleString('en-IN')}`;
        document.getElementById('netPay').textContent = `₹${netPay.toLocaleString('en-IN')}`;
        document.getElementById('amountInWords').textContent = this.numberToWords(netPay);
    }

    numberToWords(amount) {
        if (amount === 0) return 'Zero Only';

        const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
        const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
        const teens = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];

        function convertHundreds(num) {
            let result = '';
            
            if (num >= 100) {
                result += ones[Math.floor(num / 100)] + ' Hundred ';
                num %= 100;
            }
            
            if (num >= 20) {
                result += tens[Math.floor(num / 10)] + ' ';
                num %= 10;
            } else if (num >= 10) {
                result += teens[num - 10] + ' ';
                return result;
            }
            
            if (num > 0) {
                result += ones[num] + ' ';
            }
            
            return result;
        }

        let words = '';
        let crores = Math.floor(amount / 10000000);
        amount %= 10000000;
        
        let lakhs = Math.floor(amount / 100000);
        amount %= 100000;
        
        let thousands = Math.floor(amount / 1000);
        amount %= 1000;
        
        let hundreds = amount;

        if (crores > 0) {
            words += convertHundreds(crores) + 'Crore ';
        }
        
        if (lakhs > 0) {
            words += convertHundreds(lakhs) + 'Lakh ';
        }
        
        if (thousands > 0) {
            words += convertHundreds(thousands) + 'Thousand ';
        }
        
        if (hundreds > 0) {
            words += convertHundreds(hundreds);
        }

        return words.trim() + ' Only';
    }

    printPayslip() {
        window.print();
    }

    resetForm() {
        if (confirm('Are you sure you want to reset the form? All data will be lost.')) {
            document.getElementById('payslipForm').reset();
            this.initializeForm();
            this.generateEarningsFields();
            this.generateDeductionsFields();
            this.updatePreview();
        }
    }

    validateForm() {
        const requiredFields = [
            'companyName',
            'companyAddress',
            'employeeName',
            'employeeId',
            'payPeriod',
            'payDate'
        ];

        let isValid = true;
        requiredFields.forEach(fieldId => {
            const field = document.getElementById(fieldId);
            if (!field.value.trim()) {
                field.classList.add('error');
                isValid = false;
            } else {
                field.classList.remove('error');
            }
        });

        return isValid;
    }
}

// Initialize the application when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.payslipGenerator = new PayslipGenerator();
});

// Additional utility functions
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 0
    }).format(amount);
}

// Handle form validation on submit
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('payslipForm');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (window.payslipGenerator.validateForm()) {
            window.payslipGenerator.printPayslip();
        } else {
            alert('Please fill in all required fields marked with *');
        }
    });
});

// Handle keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl+P for print
    if (e.ctrlKey && e.key === 'p') {
        e.preventDefault();
        window.payslipGenerator.printPayslip();
    }
    
    // Ctrl+R for reset (with confirmation)
    if (e.ctrlKey && e.key === 'r') {
        e.preventDefault();
        window.payslipGenerator.resetForm();
    }
});

// Auto-save functionality (without using localStorage)
let autoSaveTimeout;
function autoSave() {
    clearTimeout(autoSaveTimeout);
    autoSaveTimeout = setTimeout(() => {
        // Could implement auto-save to server here if needed
        console.log('Auto-save triggered');
    }, 2000);
}

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('payslipForm');
    form.addEventListener('input', autoSave);
});

// Responsive handling
function handleResize() {
    const appContainer = document.querySelector('.app-container');
    if (window.innerWidth <= 1024) {
        appContainer.classList.add('mobile-layout');
    } else {
        appContainer.classList.remove('mobile-layout');
    }
}

window.addEventListener('resize', handleResize);
document.addEventListener('DOMContentLoaded', handleResize);