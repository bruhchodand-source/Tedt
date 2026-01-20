import React, { useState } from 'react'
import { FileText, DollarSign, Calendar, Download, Send, Edit, Plus } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@components/common/Card'
import { Button } from '@components/common/Button'
import { Input } from '@components/common/Input'
import { Badge } from '@components/common/Badge'
import { Table } from '@components/common/Table'

const InvoiceGenerator = () => {
  const [selectedInvoice, setSelectedInvoice] = useState(null)
  const [showCreateForm, setShowCreateForm] = useState(false)
  
  // Mock invoice data
  const invoiceStats = {
    totalInvoices: 150,
    pendingInvoices: 25,
    paidInvoices: 120,
    totalAmount: 125000,
    pendingAmount: 15000
  }

  const invoiceData = [
    {
      id: 'INV-2024-001',
      studentName: 'John Doe',
      class: '10th Grade A',
      issueDate: '2024-01-15',
      dueDate: '2024-02-15',
      totalAmount: 1200,
      paidAmount: 900,
      status: 'pending',
      items: [
        { description: 'Tuition Fee', amount: 800, quantity: 1 },
        { description: 'Laboratory Fee', amount: 150, quantity: 1 },
        { description: 'Library Fee', amount: 100, quantity: 1 },
        { description: 'Sports Fee', amount: 150, quantity: 1 }
      ]
    },
    {
      id: 'INV-2024-002',
      studentName: 'Sarah Smith',
      class: '11th Grade B',
      issueDate: '2024-01-10',
      dueDate: '2024-02-10',
      totalAmount: 1200,
      paidAmount: 1200,
      status: 'paid',
      items: [
        { description: 'Tuition Fee', amount: 800, quantity: 1 },
        { description: 'Laboratory Fee', amount: 150, quantity: 1 },
        { description: 'Library Fee', amount: 100, quantity: 1 },
        { description: 'Sports Fee', amount: 150, quantity: 1 }
      ]
    },
    {
      id: 'INV-2024-003',
      studentName: 'Alex Johnson',
      class: '9th Grade C',
      issueDate: '2024-01-08',
      dueDate: '2024-02-08',
      totalAmount: 1000,
      paidAmount: 1000,
      status: 'paid',
      items: [
        { description: 'Tuition Fee', amount: 600, quantity: 1 },
        { description: 'Laboratory Fee', amount: 150, quantity: 1 },
        { description: 'Library Fee', amount: 100, quantity: 1 },
        { description: 'Sports Fee', amount: 150, quantity: 1 }
      ]
    }
  ]

  const invoiceItems = [
    { description: 'Tuition Fee', amount: 800, category: 'Academic' },
    { description: 'Laboratory Fee', amount: 150, category: 'Academic' },
    { description: 'Library Fee', amount: 100, category: 'Academic' },
    { description: 'Sports Fee', amount: 150, category: 'Sports' },
    { description: 'Transportation Fee', amount: 200, category: 'Transport' },
    { description: 'Cafeteria Fee', amount: 300, category: 'Food' }
  ]

  const tableColumns = [
    { key: 'id', label: 'Invoice ID', sortable: true },
    { key: 'studentName', label: 'Student Name', sortable: true },
    { key: 'class', label: 'Class', sortable: true },
    { key: 'issueDate', label: 'Issue Date', sortable: true, render: (value) => (
      new Date(value).toLocaleDateString()
    )},
    { key: 'dueDate', label: 'Due Date', sortable: true, render: (value) => (
      <span className={new Date(value) < new Date() ? 'text-red-400' : 'text-white'}>
        {new Date(value).toLocaleDateString()}
      </span>
    )},
    { key: 'totalAmount', label: 'Total Amount', sortable: true, render: (value) => `$${value}` },
    { key: 'paidAmount', label: 'Paid Amount', sortable: true, render: (value) => `$${value}` },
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

  const handleGenerateInvoice = () => {
    setShowCreateForm(true)
  }

  const handleSendInvoice = (invoiceId) => {
    console.log('Sending invoice:', invoiceId)
  }

  const handleDownloadInvoice = (invoiceId) => {
    console.log('Downloading invoice:', invoiceId)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gradient">Invoice Generator</h1>
          <p className="text-dark-300 mt-2">Create and manage student invoices and billing</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="secondary">
            <Download className="w-4 h-4 mr-2" />
            Export All
          </Button>
          <Button onClick={handleGenerateInvoice}>
            <Plus className="w-4 h-4 mr-2" />
            Generate Invoice
          </Button>
        </div>
      </div>

      {/* Invoice Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-blue-500/20">
              <FileText className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Total Invoices</p>
              <p className="text-2xl font-bold text-white">{invoiceStats.totalInvoices}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-yellow-500/20">
              <Calendar className="w-6 h-6 text-yellow-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Pending</p>
              <p className="text-2xl font-bold text-white">{invoiceStats.pendingInvoices}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-green-500/20">
              <DollarSign className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Paid</p>
              <p className="text-2xl font-bold text-white">{invoiceStats.paidInvoices}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-purple-500/20">
              <DollarSign className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Total Amount</p>
              <p className="text-2xl font-bold text-white">${invoiceStats.totalAmount.toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-red-500/20">
              <Calendar className="w-6 h-6 text-red-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Pending Amount</p>
              <p className="text-2xl font-bold text-white">${invoiceStats.pendingAmount.toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Button variant="ghost" className="h-auto p-4">
              <div className="text-center">
                <Plus className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                <p className="text-sm font-medium">Create Invoice</p>
              </div>
            </Button>
            
            <Button variant="ghost" className="h-auto p-4">
              <div className="text-center">
                <Send className="w-8 h-8 text-green-400 mx-auto mb-2" />
                <p className="text-sm font-medium">Send Reminders</p>
              </div>
            </Button>
            
            <Button variant="ghost" className="h-auto p-4">
              <div className="text-center">
                <Download className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                <p className="text-sm font-medium">Export Invoices</p>
              </div>
            </Button>
            
            <Button variant="ghost" className="h-auto p-4">
              <div className="text-center">
                <Edit className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                <p className="text-sm font-medium">Bulk Edit</p>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Invoice Template Items */}
      <Card>
        <CardHeader>
          <CardTitle>Invoice Items Template</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {invoiceItems.map((item, index) => (
              <div key={index} className="p-4 rounded-lg bg-dark-800/30 border border-white/5 hover:border-white/20 transition-colors cursor-pointer">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-white font-medium">{item.description}</h4>
                  <Badge variant="info" size="sm">{item.category}</Badge>
                </div>
                <p className="text-2xl font-bold text-primary-400">${item.amount}</p>
                <Button size="sm" variant="ghost" className="mt-2">
                  Add to Invoice
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Invoices Table */}
      <Card>
        <CardHeader>
          <CardTitle>Invoice Records</CardTitle>
        </CardHeader>
        <CardContent>
          <Table
            data={invoiceData}
            columns={tableColumns}
            searchable={true}
            sortable={true}
            emptyMessage="No invoices found"
          />
        </CardContent>
      </Card>
    </div>
  )
}

export default InvoiceGenerator