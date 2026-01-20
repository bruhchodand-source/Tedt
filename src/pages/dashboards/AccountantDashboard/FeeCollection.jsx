import React, { useState } from 'react'
import { DollarSign, TrendingUp, Users, CreditCard, Download, Plus, Filter, Calendar } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@components/common/Card'
import { Button } from '@components/common/Button'
import { Badge } from '@components/common/Badge'
import { Table } from '@components/common/Table'

const FeeCollection = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('current-month')
  const [filterStatus, setFilterStatus] = useState('all')
  
  // Mock fee collection data
  const collectionStats = {
    totalCollected: 125000,
    totalExpected: 150000,
    collectionRate: 83.3,
    pendingPayments: 25000,
    overdueAmount: 15000,
    thisMonth: 45000
  }

  const feeCollectionData = [
    {
      id: 1,
      studentName: 'John Doe',
      studentId: 'STD001',
      class: '10th Grade A',
      totalFee: 1200,
      paidAmount: 900,
      pendingAmount: 300,
      dueDate: '2024-02-15',
      status: 'pending',
      lastPayment: '2024-01-15',
      paymentMethod: 'Credit Card'
    },
    {
      id: 2,
      studentName: 'Sarah Smith',
      studentId: 'STD002',
      class: '11th Grade B',
      totalFee: 1200,
      paidAmount: 1200,
      pendingAmount: 0,
      dueDate: '2024-01-15',
      status: 'paid',
      lastPayment: '2024-01-10',
      paymentMethod: 'Bank Transfer'
    },
    {
      id: 3,
      studentName: 'Alex Johnson',
      studentId: 'STD003',
      class: '9th Grade C',
      totalFee: 1000,
      paidAmount: 700,
      pendingAmount: 300,
      dueDate: '2024-02-28',
      status: 'pending',
      lastPayment: '2024-01-05',
      paymentMethod: 'Cash'
    },
    {
      id: 4,
      studentName: 'Emma Wilson',
      studentId: 'STD004',
      class: '12th Grade A',
      totalFee: 1300,
      paidAmount: 1300,
      pendingAmount: 0,
      dueDate: '2024-01-10',
      status: 'paid',
      lastPayment: '2024-01-08',
      paymentMethod: 'Credit Card'
    },
    {
      id: 5,
      studentName: 'Michael Brown',
      studentId: 'STD005',
      class: '10th Grade B',
      totalFee: 1200,
      paidAmount: 800,
      pendingAmount: 400,
      dueDate: '2024-01-20',
      status: 'overdue',
      lastPayment: '2024-01-01',
      paymentMethod: 'Bank Transfer'
    }
  ]

  const paymentMethods = [
    { method: 'Credit Card', count: 45, amount: 54000 },
    { method: 'Bank Transfer', count: 32, amount: 38400 },
    { method: 'Cash', count: 18, amount: 21600 },
    { method: 'Cheque', count: 5, amount: 11000 }
  ]

  const overdueStudents = [
    { id: 1, name: 'Michael Brown', amount: 400, daysOverdue: 5, lastContact: '2024-01-18' },
    { id: 2, name: 'Lisa Anderson', amount: 300, daysOverdue: 3, lastContact: '2024-01-19' },
    { id: 3, name: 'David Wilson', amount: 250, daysOverdue: 7, lastContact: '2024-01-16' }
  ]

  const filteredData = feeCollectionData.filter(record => {
    if (filterStatus === 'all') return true
    return record.status === filterStatus
  })

  const tableColumns = [
    { key: 'studentName', label: 'Student Name', sortable: true },
    { key: 'studentId', label: 'Student ID', sortable: true },
    { key: 'class', label: 'Class', sortable: true },
    { key: 'totalFee', label: 'Total Fee', sortable: true, render: (value) => `$${value}` },
    { key: 'paidAmount', label: 'Paid Amount', sortable: true, render: (value) => `$${value}` },
    { key: 'pendingAmount', label: 'Pending', sortable: true, render: (value) => `$${value}` },
    { key: 'dueDate', label: 'Due Date', sortable: true, render: (value) => (
      <span className={new Date(value) < new Date() ? 'text-red-400' : 'text-white'}>
        {new Date(value).toLocaleDateString()}
      </span>
    )},
    { key: 'status', label: 'Status', sortable: true, render: (value) => (
      <Badge variant={
        value === 'paid' ? 'success' :
        value === 'pending' ? 'warning' :
        value === 'overdue' ? 'danger' : 'default'
      }>
        {value}
      </Badge>
    )},
  ]

  const handleGenerateReport = () => {
    console.log('Generating fee collection report')
  }

  const handleSendReminders = () => {
    console.log('Sending payment reminders')
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gradient">Fee Collection</h1>
          <p className="text-dark-300 mt-2">Manage student fee payments and track collection metrics</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="secondary" onClick={handleGenerateReport}>
            <Download className="w-4 h-4 mr-2" />
            Generate Report
          </Button>
          <Button onClick={handleSendReminders}>
            <Plus className="w-4 h-4 mr-2" />
            Send Reminders
          </Button>
        </div>
      </div>

      {/* Collection Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-green-500/20">
              <DollarSign className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Total Collected</p>
              <p className="text-2xl font-bold text-white">${collectionStats.totalCollected.toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-blue-500/20">
              <TrendingUp className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Collection Rate</p>
              <p className="text-2xl font-bold text-white">{collectionStats.collectionRate}%</p>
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
              <p className="text-2xl font-bold text-white">${collectionStats.thisMonth.toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-yellow-500/20">
              <Users className="w-6 h-6 text-yellow-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Pending</p>
              <p className="text-2xl font-bold text-white">${collectionStats.pendingPayments.toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-red-500/20">
              <CreditCard className="w-6 h-6 text-red-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Overdue</p>
              <p className="text-2xl font-bold text-white">${collectionStats.overdueAmount.toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-cyan-500/20">
              <DollarSign className="w-6 h-6 text-cyan-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Total Expected</p>
              <p className="text-2xl font-bold text-white">${collectionStats.totalExpected.toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex items-center space-x-4">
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
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="bg-dark-800/50 border border-white/20 rounded-xl px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="all">All Status</option>
          <option value="paid">Paid</option>
          <option value="pending">Pending</option>
          <option value="overdue">Overdue</option>
        </select>
        
        <Button variant="ghost">
          <Filter className="w-4 h-4 mr-2" />
          More Filters
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Payment Methods */}
        <Card>
          <CardHeader>
            <CardTitle>Payment Methods</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {paymentMethods.map((method) => (
                <div key={method.method} className="flex items-center justify-between p-3 rounded-lg bg-dark-800/30 border border-white/5">
                  <div>
                    <h4 className="text-white font-medium">{method.method}</h4>
                    <p className="text-sm text-dark-400">{method.count} payments</p>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-bold">${method.amount.toLocaleString()}</p>
                    <p className="text-sm text-dark-400">
                      {((method.amount / collectionStats.totalCollected) * 100).toFixed(1)}%
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Overdue Students */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <CreditCard className="w-5 h-5 mr-2 text-red-400" />
              Overdue Payments
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {overdueStudents.map((student) => (
                <div key={student.id} className="p-3 rounded-lg bg-red-500/10 border border-red-500/20">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-white font-medium">{student.name}</h4>
                    <Badge variant="danger">${student.amount}</Badge>
                  </div>
                  <div className="text-sm text-dark-400">
                    <p>{student.daysOverdue} days overdue</p>
                    <p>Last contact: {new Date(student.lastContact).toLocaleDateString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Collection Progress */}
        <Card>
          <CardHeader>
            <CardTitle>Collection Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-white font-medium">Monthly Target</span>
                  <span className="text-dark-400">{collectionStats.collectionRate}%</span>
                </div>
                <div className="w-full bg-dark-700 rounded-full h-3">
                  <div
                    className="h-3 rounded-full bg-gradient-to-r from-green-500 to-blue-500 transition-all duration-500"
                    style={{ width: `${collectionStats.collectionRate}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-sm text-dark-400 mt-1">
                  <span>${collectionStats.totalCollected.toLocaleString()}</span>
                  <span>${collectionStats.totalExpected.toLocaleString()}</span>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="text-center p-3 rounded-lg bg-dark-800/50">
                  <p className="text-lg font-bold text-white">{Math.round(collectionStats.totalCollected / 1000)}K</p>
                  <p className="text-xs text-dark-400">Collected</p>
                </div>
                <div className="text-center p-3 rounded-lg bg-dark-800/50">
                  <p className="text-lg font-bold text-white">{Math.round(collectionStats.pendingPayments / 1000)}K</p>
                  <p className="text-xs text-dark-400">Remaining</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Fee Collection Table */}
      <Card>
        <CardHeader>
          <CardTitle>Fee Collection Details</CardTitle>
        </CardHeader>
        <CardContent>
          <Table
            data={filteredData}
            columns={tableColumns}
            searchable={true}
            sortable={true}
            emptyMessage="No fee records found"
          />
        </CardContent>
      </Card>
    </div>
  )
}

export default FeeCollection