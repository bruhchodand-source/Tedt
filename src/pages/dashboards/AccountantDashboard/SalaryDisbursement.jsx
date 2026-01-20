import React, { useState } from 'react'
import { Users, DollarSign, Calendar, TrendingUp, Download, Plus, CheckCircle, Clock } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@components/common/Card'
import { Button } from '@components/common/Button'
import { Badge } from '@components/common/Badge'
import { Table } from '@components/common/Table'

const SalaryDisbursement = () => {
  const [selectedMonth, setSelectedMonth] = useState('2024-01')
  const [selectedDepartment, setSelectedDepartment] = useState('all')
  
  // Mock salary data
  const salaryStats = {
    totalStaff: 85,
    totalSalary: 125000,
    thisMonth: 125000,
    pendingPayments: 0,
    processedPayments: 85,
    averageSalary: 1471
  }

  const salaryData = [
    {
      id: 1,
      employeeName: 'Mrs. Sarah Johnson',
      employeeId: 'EMP001',
      department: 'Teaching',
      position: 'Mathematics Teacher',
      baseSalary: 3500,
      allowances: 500,
      deductions: 200,
      netSalary: 3800,
      status: 'paid',
      paymentDate: '2024-01-30',
      accountNumber: '****1234'
    },
    {
      id: 2,
      employeeName: 'Mr. Michael Wilson',
      employeeId: 'EMP002',
      department: 'Teaching',
      position: 'Science Teacher',
      baseSalary: 3200,
      allowances: 400,
      deductions: 150,
      netSalary: 3450,
      status: 'paid',
      paymentDate: '2024-01-30',
      accountNumber: '****5678'
    },
    {
      id: 3,
      employeeName: 'Ms. Emily Davis',
      employeeId: 'EMP003',
      department: 'Administration',
      position: 'Administrative Assistant',
      baseSalary: 2800,
      allowances: 300,
      deductions: 100,
      netSalary: 3000,
      status: 'paid',
      paymentDate: '2024-01-30',
      accountNumber: '****9012'
    },
    {
      id: 4,
      employeeName: 'Mr. James Brown',
      employeeId: 'EMP004',
      department: 'Maintenance',
      position: 'Maintenance Supervisor',
      baseSalary: 2200,
      allowances: 200,
      deductions: 80,
      netSalary: 2320,
      status: 'pending',
      paymentDate: null,
      accountNumber: '****3456'
    },
    {
      id: 5,
      employeeName: 'Mrs. Lisa Anderson',
      employeeId: 'EMP005',
      department: 'Teaching',
      position: 'English Teacher',
      baseSalary: 3400,
      allowances: 450,
      deductions: 175,
      netSalary: 3675,
      status: 'paid',
      paymentDate: '2024-01-30',
      accountNumber: '****7890'
    }
  ]

  const departmentStats = [
    { department: 'Teaching', staff: 65, totalSalary: 105000, avgSalary: 1615 },
    { department: 'Administration', staff: 12, totalSalary: 15000, avgSalary: 1250 },
    { department: 'Maintenance', staff: 8, totalSalary: 5000, avgSalary: 625 }
  ]

  const payrollSummary = {
    grossPay: 127500,
    totalDeductions: 2500,
    netPay: 125000,
    taxDeduction: 1500,
    insuranceDeduction: 1000
  }

  const filteredData = salaryData.filter(employee => {
    if (selectedDepartment === 'all') return true
    return employee.department.toLowerCase() === selectedDepartment.toLowerCase()
  })

  const tableColumns = [
    { key: 'employeeName', label: 'Employee Name', sortable: true },
    { key: 'employeeId', label: 'Employee ID', sortable: true },
    { key: 'department', label: 'Department', sortable: true, render: (value) => (
      <Badge variant="info">{value}</Badge>
    )},
    { key: 'position', label: 'Position', sortable: true },
    { key: 'baseSalary', label: 'Base Salary', sortable: true, render: (value) => `$${value.toLocaleString()}` },
    { key: 'allowances', label: 'Allowances', sortable: true, render: (value) => `$${value.toLocaleString()}` },
    { key: 'deductions', label: 'Deductions', sortable: true, render: (value) => `$${value.toLocaleString()}` },
    { key: 'netSalary', label: 'Net Salary', sortable: true, render: (value) => (
      <span className="font-bold text-primary-400">${value.toLocaleString()}</span>
    )},
    { key: 'status', label: 'Status', sortable: true, render: (value) => (
      <Badge variant={value === 'paid' ? 'success' : 'warning'}>{value}</Badge>
    )},
  ]

  const handleProcessPayroll = () => {
    console.log('Processing payroll')
  }

  const handleGenerateReport = () => {
    console.log('Generating salary report')
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gradient">Salary Disbursement</h1>
          <p className="text-dark-300 mt-2">Manage staff salaries and payroll processing</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="secondary" onClick={handleGenerateReport}>
            <Download className="w-4 h-4 mr-2" />
            Generate Report
          </Button>
          <Button onClick={handleProcessPayroll}>
            <DollarSign className="w-4 h-4 mr-2" />
            Process Payroll
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center space-x-4">
        <select
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
          className="bg-dark-800/50 border border-white/20 rounded-xl px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="2024-01">January 2024</option>
          <option value="2023-12">December 2023</option>
          <option value="2023-11">November 2023</option>
        </select>
        
        <select
          value={selectedDepartment}
          onChange={(e) => setSelectedDepartment(e.target.value)}
          className="bg-dark-800/50 border border-white/20 rounded-xl px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="all">All Departments</option>
          <option value="teaching">Teaching</option>
          <option value="administration">Administration</option>
          <option value="maintenance">Maintenance</option>
        </select>
      </div>

      {/* Salary Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-blue-500/20">
              <Users className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Total Staff</p>
              <p className="text-2xl font-bold text-white">{salaryStats.totalStaff}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-green-500/20">
              <DollarSign className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Total Salary</p>
              <p className="text-2xl font-bold text-white">${salaryStats.totalSalary.toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-purple-500/20">
              <Calendar className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">This Month</p>
              <p className="text-2xl font-bold text-white">${salaryStats.thisMonth.toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-yellow-500/20">
              <Clock className="w-6 h-6 text-yellow-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Pending</p>
              <p className="text-2xl font-bold text-white">{salaryStats.pendingPayments}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-green-500/20">
              <CheckCircle className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Processed</p>
              <p className="text-2xl font-bold text-white">{salaryStats.processedPayments}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-cyan-500/20">
              <TrendingUp className="w-6 h-6 text-cyan-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Avg Salary</p>
              <p className="text-2xl font-bold text-white">${salaryStats.averageSalary}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Department Statistics */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Department Statistics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {departmentStats.map((dept) => (
                <div key={dept.department} className="p-4 rounded-lg bg-dark-800/30 border border-white/5">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-white font-medium">{dept.department}</h4>
                    <Badge variant="info">{dept.staff} staff</Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-dark-400">Total Salary</p>
                      <p className="text-lg font-bold text-white">${dept.totalSalary.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-dark-400">Avg Salary</p>
                      <p className="text-lg font-bold text-primary-400">${dept.avgSalary}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Payroll Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Payroll Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-dark-300">Gross Pay</span>
                <span className="text-white font-medium">${payrollSummary.grossPay.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-dark-300">Tax Deduction</span>
                <span className="text-red-400">-${payrollSummary.taxDeduction}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-dark-300">Insurance</span>
                <span className="text-red-400">-${payrollSummary.insuranceDeduction}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-dark-300">Other Deductions</span>
                <span className="text-red-400">-${payrollSummary.totalDeductions - payrollSummary.taxDeduction - payrollSummary.insuranceDeduction}</span>
              </div>
              <hr className="border-white/10" />
              <div className="flex justify-between items-center">
                <span className="text-white font-medium">Net Pay</span>
                <span className="text-primary-400 font-bold text-lg">${payrollSummary.netPay.toLocaleString()}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Salary Data Table */}
      <Card>
        <CardHeader>
          <CardTitle>Salary Records - {selectedMonth}</CardTitle>
        </CardHeader>
        <CardContent>
          <Table
            data={filteredData}
            columns={tableColumns}
            searchable={true}
            sortable={true}
            emptyMessage="No salary records found"
          />
        </CardContent>
      </Card>

      {/* Recent Payments */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <CheckCircle className="w-5 h-5 mr-2 text-primary-400" />
            Recent Payments
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {salaryData.filter(emp => emp.status === 'paid').slice(0, 3).map((employee) => (
              <div key={employee.id} className="p-4 rounded-lg bg-dark-800/30 border border-white/5">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-white font-medium">{employee.employeeName}</h4>
                  <Badge variant="success" size="sm">Paid</Badge>
                </div>
                <p className="text-sm text-dark-400">{employee.position}</p>
                <p className="text-lg font-bold text-primary-400 mt-2">${employee.netSalary.toLocaleString()}</p>
                <p className="text-xs text-dark-500 mt-1">
                  Paid on {employee.paymentDate ? new Date(employee.paymentDate).toLocaleDateString() : 'N/A'}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default SalaryDisbursement