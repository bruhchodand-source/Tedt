import React, { useState } from 'react'
import { DollarSign, CreditCard, AlertTriangle, CheckCircle, Clock, Download, Plus, Calendar } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@components/common/Card'
import { Button } from '@components/common/Button'
import { Badge } from '@components/common/Badge'
import { Table } from '@components/common/Table'

const FeesStatus = () => {
  const [selectedChild, setSelectedChild] = useState('john-doe')
  const [paymentMethod, setPaymentMethod] = useState('card')
  
  // Mock fees data
  const children = [
    { id: 'john-doe', name: 'John Doe', grade: '10th Grade', studentId: 'STD001' },
    { id: 'jane-doe', name: 'Jane Doe', grade: '8th Grade', studentId: 'STD002' }
  ]

  const feeStats = {
    totalFees: 1200,
    paidAmount: 900,
    pendingAmount: 300,
    overdueAmount: 0,
    lastPayment: '2024-01-15'
  }

  const feeStructure = [
    {
      id: 1,
      category: 'Tuition Fee',
      amount: 800,
      paidAmount: 600,
      dueDate: '2024-02-15',
      status: 'pending',
      description: 'Monthly tuition fee'
    },
    {
      id: 2,
      category: 'Laboratory Fee',
      amount: 150,
      paidAmount: 150,
      dueDate: '2024-01-15',
      status: 'paid',
      description: 'Science lab equipment and materials'
    },
    {
      id: 3,
      category: 'Library Fee',
      amount: 100,
      paidAmount: 100,
      dueDate: '2024-01-10',
      status: 'paid',
      description: 'Annual library membership'
    },
    {
      id: 4,
      category: 'Sports Fee',
      amount: 150,
      paidAmount: 50,
      dueDate: '2024-02-28',
      status: 'pending',
      description: 'Sports activities and equipment'
    }
  ]

  const paymentHistory = [
    {
      id: 1,
      date: '2024-01-15',
      amount: 300,
      method: 'Credit Card',
      reference: 'TXN123456789',
      status: 'completed',
      description: 'Partial tuition payment'
    },
    {
      id: 2,
      date: '2024-01-10',
      amount: 250,
      method: 'Bank Transfer',
      reference: 'TXN123456788',
      status: 'completed',
      description: 'Laboratory fee payment'
    },
    {
      id: 3,
      date: '2024-01-05',
      amount: 100,
      method: 'Cash',
      reference: 'CSH001',
      status: 'completed',
      description: 'Library fee payment'
    },
    {
      id: 4,
      date: '2024-01-01',
      amount: 250,
      method: 'Credit Card',
      reference: 'TXN123456787',
      status: 'completed',
      description: 'Sports fee partial payment'
    }
  ]

  const upcomingPayments = [
    {
      id: 1,
      description: 'Tuition Fee - February',
      amount: 200,
      dueDate: '2024-02-15',
      priority: 'high'
    },
    {
      id: 2,
      description: 'Sports Fee - Final Payment',
      amount: 100,
      dueDate: '2024-02-28',
      priority: 'medium'
    }
  ]

  const tableColumns = [
    { key: 'category', label: 'Fee Category', sortable: true },
    { key: 'amount', label: 'Total Amount', sortable: true, render: (value) => `$${value}` },
    { key: 'paidAmount', label: 'Paid Amount', sortable: true, render: (value) => `$${value}` },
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
    { key: 'description', label: 'Description', sortable: false },
  ]

  const paymentHistoryColumns = [
    { key: 'date', label: 'Payment Date', sortable: true, render: (value) => (
      new Date(value).toLocaleDateString()
    )},
    { key: 'amount', label: 'Amount', sortable: true, render: (value) => `$${value}` },
    { key: 'method', label: 'Payment Method', sortable: true },
    { key: 'reference', label: 'Reference', sortable: false },
    { key: 'status', label: 'Status', sortable: true, render: (value) => (
      <Badge variant={value === 'completed' ? 'success' : 'warning'}>{value}</Badge>
    )},
  ]

  const handleMakePayment = () => {
    console.log('Making payment')
  }

  const handleDownloadReceipt = (paymentId) => {
    console.log('Downloading receipt for payment:', paymentId)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'paid': return 'text-green-400'
      case 'pending': return 'text-yellow-400'
      case 'overdue': return 'text-red-400'
      default: return 'text-gray-400'
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gradient">Fees Status</h1>
          <p className="text-dark-300 mt-2">Manage your child's fee payments and track outstanding dues</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="secondary">
            <Download className="w-4 h-4 mr-2" />
            Download Invoice
          </Button>
          <Button onClick={handleMakePayment}>
            <CreditCard className="w-4 h-4 mr-2" />
            Make Payment
          </Button>
        </div>
      </div>

      {/* Child Selector */}
      <div className="flex items-center space-x-4">
        <select
          value={selectedChild}
          onChange={(e) => setSelectedChild(e.target.value)}
          className="bg-dark-800/50 border border-white/20 rounded-xl px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          {children.map(child => (
            <option key={child.id} value={child.id}>{child.name}</option>
          ))}
        </select>
      </div>

      {/* Fee Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-blue-500/20">
              <DollarSign className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Total Fees</p>
              <p className="text-2xl font-bold text-white">${feeStats.totalFees}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-green-500/20">
              <CheckCircle className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Paid Amount</p>
              <p className="text-2xl font-bold text-white">${feeStats.paidAmount}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-yellow-500/20">
              <Clock className="w-6 h-6 text-yellow-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Pending Amount</p>
              <p className="text-2xl font-bold text-white">${feeStats.pendingAmount}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-red-500/20">
              <AlertTriangle className="w-6 h-6 text-red-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Overdue Amount</p>
              <p className="text-2xl font-bold text-white">${feeStats.overdueAmount}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Payment Progress */}
      <Card>
        <CardHeader>
          <CardTitle>Payment Progress</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-white font-medium">Overall Progress</span>
              <span className="text-dark-400">{((feeStats.paidAmount / feeStats.totalFees) * 100).toFixed(1)}%</span>
            </div>
            <div className="w-full bg-dark-700 rounded-full h-3">
              <div
                className="h-3 rounded-full bg-gradient-to-r from-green-500 to-blue-500 transition-all duration-500"
                style={{ width: `${(feeStats.paidAmount / feeStats.totalFees) * 100}%` }}
              ></div>
            </div>
            <div className="flex items-center justify-between text-sm text-dark-400">
              <span>Paid: ${feeStats.paidAmount}</span>
              <span>Remaining: ${feeStats.pendingAmount}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Fee Structure */}
        <Card>
          <CardHeader>
            <CardTitle>Fee Structure</CardTitle>
          </CardHeader>
          <CardContent>
            <Table
              data={feeStructure}
              columns={tableColumns}
              searchable={false}
              sortable={true}
              emptyMessage="No fee records found"
            />
          </CardContent>
        </Card>

        {/* Upcoming Payments */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Calendar className="w-5 h-5 mr-2 text-primary-400" />
              Upcoming Payments
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingPayments.map((payment) => (
                <div key={payment.id} className="p-4 rounded-lg bg-dark-800/30 border border-white/5">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-white font-medium">{payment.description}</h4>
                    <Badge variant={payment.priority === 'high' ? 'danger' : 'warning'} size="sm">
                      {payment.priority}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-white">${payment.amount}</span>
                    <div className="text-right">
                      <p className="text-sm text-dark-400">Due Date</p>
                      <p className="text-white">{new Date(payment.dueDate).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="mt-3 flex space-x-2">
                    <Button size="sm" className="flex-1">
                      Pay Now
                    </Button>
                    <Button size="sm" variant="ghost">
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Payment History */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <CreditCard className="w-5 h-5 mr-2 text-primary-400" />
            Payment History
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table
            data={paymentHistory}
            columns={paymentHistoryColumns}
            searchable={false}
            sortable={true}
            emptyMessage="No payment history found"
          />
        </CardContent>
      </Card>

      {/* Payment Methods */}
      <Card>
        <CardHeader>
          <CardTitle>Payment Methods</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
              paymentMethod === 'card' ? 'border-primary-500 bg-primary-500/10' : 'border-white/20 hover:border-white/40'
            }`}
            onClick={() => setPaymentMethod('card')}
            >
              <div className="text-center">
                <CreditCard className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                <h4 className="text-white font-medium">Credit/Debit Card</h4>
                <p className="text-sm text-dark-400 mt-1">Instant payment</p>
              </div>
            </div>
            
            <div className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
              paymentMethod === 'bank' ? 'border-primary-500 bg-primary-500/10' : 'border-white/20 hover:border-white/40'
            }`}
            onClick={() => setPaymentMethod('bank')}
            >
              <div className="text-center">
                <DollarSign className="w-8 h-8 text-green-400 mx-auto mb-2" />
                <h4 className="text-white font-medium">Bank Transfer</h4>
                <p className="text-sm text-dark-400 mt-1">1-2 business days</p>
              </div>
            </div>
            
            <div className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
              paymentMethod === 'cash' ? 'border-primary-500 bg-primary-500/10' : 'border-white/20 hover:border-white/40'
            }`}
            onClick={() => setPaymentMethod('cash')}
            >
              <div className="text-center">
                <DollarSign className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                <h4 className="text-white font-medium">Cash Payment</h4>
                <p className="text-sm text-dark-400 mt-1">At school office</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default FeesStatus