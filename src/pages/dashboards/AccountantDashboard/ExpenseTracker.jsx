import React, { useState } from 'react'
import { TrendingDown, Receipt, Calendar, Filter, Download, Plus, Search } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@components/common/Card'
import { Button } from '@components/common/Button'
import { Input } from '@components/common/Input'
import { Badge } from '@components/common/Badge'
import { Table } from '@components/common/Table'

const ExpenseTracker = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('current-month')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  
  // Mock expense data
  const expenseStats = {
    totalExpenses: 45000,
    thisMonth: 12500,
    lastMonth: 11800,
    budgetRemaining: 15000,
    categories: {
      infrastructure: 18000,
      salaries: 15000,
      utilities: 8000,
      supplies: 4000
    }
  }

  const expenseData = [
    {
      id: 1,
      description: 'New Computer Lab Setup',
      category: 'Infrastructure',
      amount: 8500,
      date: '2024-01-20',
      vendor: 'TechCorp Solutions',
      status: 'approved',
      receipt: 'RCP001'
    },
    {
      id: 2,
      description: 'Monthly Electricity Bill',
      category: 'Utilities',
      amount: 2500,
      date: '2024-01-18',
      vendor: 'City Electric Co.',
      status: 'paid',
      receipt: 'RCP002'
    },
    {
      id: 3,
      description: 'Science Lab Equipment',
      category: 'Supplies',
      amount: 3200,
      date: '2024-01-15',
      vendor: 'LabTech Inc.',
      status: 'approved',
      receipt: 'RCP003'
    },
    {
      id: 4,
      description: 'Mathematics Textbooks',
      category: 'Supplies',
      amount: 1800,
      date: '2024-01-12',
      vendor: 'Education Books Ltd.',
      status: 'paid',
      receipt: 'RCP004'
    },
    {
      id: 5,
      description: 'Internet and Phone Services',
      category: 'Utilities',
      amount: 850,
      date: '2024-01-10',
      vendor: 'ComNet Services',
      status: 'paid',
      receipt: 'RCP005'
    }
  ]

  const categories = ['all', 'Infrastructure', 'Utilities', 'Supplies', 'Salaries', 'Maintenance']

  const budgetAllocation = [
    { category: 'Infrastructure', budget: 25000, spent: 18000, remaining: 7000, percentage: 72 },
    { category: 'Salaries', budget: 20000, spent: 15000, remaining: 5000, percentage: 75 },
    { category: 'Utilities', budget: 12000, spent: 8000, remaining: 4000, percentage: 67 },
    { category: 'Supplies', budget: 8000, spent: 4000, remaining: 4000, percentage: 50 }
  ]

  const filteredData = expenseData.filter(expense => {
    const matchesCategory = selectedCategory === 'all' || expense.category === selectedCategory
    const matchesSearch = expense.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         expense.vendor.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const tableColumns = [
    { key: 'date', label: 'Date', sortable: true, render: (value) => (
      new Date(value).toLocaleDateString()
    )},
    { key: 'description', label: 'Description', sortable: true },
    { key: 'category', label: 'Category', sortable: true, render: (value) => (
      <Badge variant="info">{value}</Badge>
    )},
    { key: 'amount', label: 'Amount', sortable: true, render: (value) => `$${value.toLocaleString()}` },
    { key: 'vendor', label: 'Vendor', sortable: true },
    { key: 'status', label: 'Status', sortable: true, render: (value) => (
      <Badge variant={value === 'paid' ? 'success' : value === 'approved' ? 'warning' : 'default'}>
        {value}
      </Badge>
    )},
    { key: 'receipt', label: 'Receipt', sortable: false },
  ]

  const handleAddExpense = () => {
    console.log('Adding new expense')
  }

  const handleGenerateReport = () => {
    console.log('Generating expense report')
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gradient">Expense Tracker</h1>
          <p className="text-dark-300 mt-2">Monitor and manage school expenses and budget allocation</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="secondary" onClick={handleGenerateReport}>
            <Download className="w-4 h-4 mr-2" />
            Generate Report
          </Button>
          <Button onClick={handleAddExpense}>
            <Plus className="w-4 h-4 mr-2" />
            Add Expense
          </Button>
        </div>
      </div>

      {/* Expense Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-red-500/20">
              <TrendingDown className="w-6 h-6 text-red-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Total Expenses</p>
              <p className="text-2xl font-bold text-white">${expenseStats.totalExpenses.toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-blue-500/20">
              <Calendar className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">This Month</p>
              <p className="text-2xl font-bold text-white">${expenseStats.thisMonth.toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-green-500/20">
              <Receipt className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Last Month</p>
              <p className="text-2xl font-bold text-white">${expenseStats.lastMonth.toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-purple-500/20">
              <TrendingDown className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Budget Remaining</p>
              <p className="text-2xl font-bold text-white">${expenseStats.budgetRemaining.toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <div className="flex items-center space-x-4">
        <div className="flex-1">
          <Input
            placeholder="Search expenses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            icon="search"
          />
        </div>
        
        <select
          value={selectedPeriod}
          onChange={(e) => setSelectedPeriod(e.target.value)}
          className="bg-dark-800/50 border border-white/20 rounded-xl px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="current-month">Current Month</option>
          <option value="last-month">Last Month</option>
          <option value="current-quarter">Current Quarter</option>
          <option value="current-year">Current Year</option>
        </select>
        
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="bg-dark-800/50 border border-white/20 rounded-xl px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          {categories.map(category => (
            <option key={category} value={category}>
              {category === 'all' ? 'All Categories' : category}
            </option>
          ))}
        </select>
        
        <Button variant="ghost">
          <Filter className="w-4 h-4 mr-2" />
          More Filters
        </Button>
      </div>

      {/* Budget Allocation */}
      <Card>
        <CardHeader>
          <CardTitle>Budget Allocation & Spending</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {budgetAllocation.map((budget) => (
              <div key={budget.category} className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-white font-medium">{budget.category}</h4>
                  <span className="text-dark-400">
                    ${budget.spent.toLocaleString()} / ${budget.budget.toLocaleString()}
                  </span>
                </div>
                <div className="w-full bg-dark-700 rounded-full h-3">
                  <div
                    className={`h-3 rounded-full transition-all duration-500 ${
                      budget.percentage > 90 ? 'bg-red-500' :
                      budget.percentage > 75 ? 'bg-yellow-500' : 'bg-green-500'
                    }`}
                    style={{ width: `${Math.min(budget.percentage, 100)}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-sm text-dark-400">
                  <span>Remaining: ${budget.remaining.toLocaleString()}</span>
                  <span>{budget.percentage}% used</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Expenses Table */}
      <Card>
        <CardHeader>
          <CardTitle>Expense Records</CardTitle>
        </CardHeader>
        <CardContent>
          <Table
            data={filteredData}
            columns={tableColumns}
            searchable={false}
            sortable={true}
            emptyMessage="No expenses found"
          />
        </CardContent>
      </Card>
    </div>
  )
}

export default ExpenseTracker