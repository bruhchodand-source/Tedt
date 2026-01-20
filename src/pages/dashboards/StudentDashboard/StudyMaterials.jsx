import React, { useState } from 'react'
import { FileText, Download, Eye, Search, BookOpen, Video, Headphones, Image, Link, Folder } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@components/common/Card'
import { Button } from '@components/common/Button'
import { Badge } from '@components/common/Badge'
import { Table } from '@components/common/Table'

const StudyMaterials = () => {
  const [selectedSubject, setSelectedSubject] = useState('all')
  const [selectedType, setSelectedType] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  
  // Mock study materials data
  const materialStats = {
    totalMaterials: 45,
    documents: 28,
    videos: 12,
    presentations: 5,
    recentDownloads: 8
  }

  const studyMaterials = [
    {
      id: 1,
      title: 'Algebra Fundamentals Guide',
      subject: 'Mathematics',
      type: 'document',
      description: 'Complete guide covering basic algebraic concepts and problem-solving techniques.',
      fileSize: '2.5 MB',
      downloadCount: 125,
      uploadedDate: '2024-01-15',
      uploadedBy: 'Mrs. Johnson',
      format: 'PDF',
      downloadUrl: '#'
    },
    {
      id: 2,
      title: 'Chemistry Periodic Table',
      subject: 'Science',
      type: 'image',
      description: 'High-resolution periodic table with detailed information about each element.',
      fileSize: '1.2 MB',
      downloadCount: 89,
      uploadedDate: '2024-01-14',
      uploadedBy: 'Mr. Wilson',
      format: 'PNG',
      downloadUrl: '#'
    },
    {
      id: 3,
      title: 'Shakespeare Hamlet Analysis',
      subject: 'English',
      type: 'document',
      description: 'In-depth character analysis and plot summary of Hamlet with themes and motifs.',
      fileSize: '3.1 MB',
      downloadCount: 156,
      uploadedDate: '2024-01-13',
      uploadedBy: 'Ms. Davis',
      format: 'PDF',
      downloadUrl: '#'
    },
    {
      id: 4,
      title: 'World War II Timeline',
      subject: 'History',
      type: 'presentation',
      description: 'Interactive timeline presentation covering major events of World War II.',
      fileSize: '5.7 MB',
      downloadCount: 72,
      uploadedDate: '2024-01-12',
      uploadedBy: 'Mr. Brown',
      format: 'PPT',
      downloadUrl: '#'
    },
    {
      id: 5,
      title: 'Physics Laws Video Series',
      subject: 'Science',
      type: 'video',
      description: 'Video series explaining Newton\'s laws of motion with practical demonstrations.',
      fileSize: '125 MB',
      downloadCount: 98,
      uploadedDate: '2024-01-11',
      uploadedBy: 'Mr. Taylor',
      format: 'MP4',
      downloadUrl: '#'
    },
    {
      id: 6,
      title: 'Creative Writing Workshop',
      subject: 'English',
      type: 'video',
      description: 'Recorded workshop session on creative writing techniques and storytelling.',
      fileSize: '89 MB',
      downloadCount: 67,
      uploadedDate: '2024-01-10',
      uploadedBy: 'Ms. Davis',
      format: 'MP4',
      downloadUrl: '#'
    },
    {
      id: 7,
      title: 'Geometry Formulas Reference',
      subject: 'Mathematics',
      type: 'document',
      description: 'Comprehensive reference sheet with all important geometry formulas and diagrams.',
      fileSize: '1.8 MB',
      downloadCount: 134,
      uploadedDate: '2024-01-09',
      uploadedBy: 'Mrs. Johnson',
      format: 'PDF',
      downloadUrl: '#'
    },
    {
      id: 8,
      title: 'Human Body Systems',
      subject: 'Science',
      type: 'image',
      description: 'Detailed diagram of human anatomy showing all major body systems.',
      fileSize: '4.2 MB',
      downloadCount: 103,
      uploadedDate: '2024-01-08',
      uploadedBy: 'Dr. Smith',
      format: 'JPG',
      downloadUrl: '#'
    }
  ]

  const subjects = ['all', 'Mathematics', 'Science', 'English', 'History', 'Physics']
  const types = ['all', 'document', 'video', 'image', 'presentation']

  const filteredMaterials = studyMaterials.filter(material => {
    const matchesSubject = selectedSubject === 'all' || material.subject === selectedSubject
    const matchesType = selectedType === 'all' || material.type === selectedType
    const matchesSearch = material.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         material.description.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesSubject && matchesType && matchesSearch
  })

  const tableColumns = [
    { key: 'title', label: 'Material', sortable: true },
    { key: 'subject', label: 'Subject', sortable: true },
    { key: 'type', label: 'Type', sortable: true, render: (value) => {
      const getTypeIcon = (type) => {
        switch (type) {
          case 'document': return <FileText className="w-4 h-4 text-blue-400" />
          case 'video': return <Video className="w-4 h-4 text-red-400" />
          case 'image': return <Image className="w-4 h-4 text-green-400" />
          case 'presentation': return <Folder className="w-4 h-4 text-purple-400" />
          default: return <FileText className="w-4 h-4 text-gray-400" />
        }
      }
      
      return (
        <div className="flex items-center space-x-2">
          {getTypeIcon(value)}
          <span className="capitalize">{value}</span>
        </div>
      )
    }},
    { key: 'fileSize', label: 'Size', sortable: false },
    { key: 'downloadCount', label: 'Downloads', sortable: true },
    { key: 'uploadedDate', label: 'Uploaded', sortable: true, render: (value) => (
      new Date(value).toLocaleDateString()
    )},
    { key: 'actions', label: 'Actions', sortable: false, render: () => (
      <div className="flex items-center space-x-2">
        <Button size="sm" variant="ghost">
          <Eye className="w-4 h-4" />
        </Button>
        <Button size="sm" variant="ghost">
          <Download className="w-4 h-4" />
        </Button>
      </div>
    )}
  ]

  const getTypeColor = (type) => {
    switch (type) {
      case 'document': return 'info'
      case 'video': return 'danger'
      case 'image': return 'success'
      case 'presentation': return 'warning'
      default: return 'default'
    }
  }

  const handleDownload = (materialId) => {
    console.log('Downloading material:', materialId)
  }

  const handleView = (materialId) => {
    console.log('Viewing material:', materialId)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gradient">Study Materials</h1>
          <p className="text-dark-300 mt-2">Access your learning resources and study materials</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="secondary">
            <Download className="w-4 h-4 mr-2" />
            Download All
          </Button>
          <Button>
            <Folder className="w-4 h-4 mr-2" />
            My Collections
          </Button>
        </div>
      </div>

      {/* Materials Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-blue-500/20">
              <BookOpen className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Total Materials</p>
              <p className="text-2xl font-bold text-white">{materialStats.totalMaterials}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-green-500/20">
              <FileText className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Documents</p>
              <p className="text-2xl font-bold text-white">{materialStats.documents}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-red-500/20">
              <Video className="w-6 h-6 text-red-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Videos</p>
              <p className="text-2xl font-bold text-white">{materialStats.videos}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-purple-500/20">
              <Folder className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Presentations</p>
              <p className="text-2xl font-bold text-white">{materialStats.presentations}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-cyan-500/20">
              <Download className="w-6 h-6 text-cyan-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Recent Downloads</p>
              <p className="text-2xl font-bold text-white">{materialStats.recentDownloads}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center space-x-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-dark-400" />
          <input
            type="text"
            placeholder="Search materials..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-dark-800/50 border border-white/20 rounded-xl pl-10 pr-4 py-3 text-white placeholder-dark-400 focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
        
        <select
          value={selectedSubject}
          onChange={(e) => setSelectedSubject(e.target.value)}
          className="bg-dark-800/50 border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          {subjects.map(subject => (
            <option key={subject} value={subject}>
              {subject === 'all' ? 'All Subjects' : subject}
            </option>
          ))}
        </select>
        
        <select
          value={selectedType}
          onChange={(e) => setSelectedType(e.target.value)}
          className="bg-dark-800/50 border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          {types.map(type => (
            <option key={type} value={type}>
              {type === 'all' ? 'All Types' : type.charAt(0).toUpperCase() + type.slice(1)}
            </option>
          ))}
        </select>
      </div>

      {/* Materials Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredMaterials.map((material) => (
          <Card key={material.id} hover className="group">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  {material.type === 'document' && <FileText className="w-6 h-6 text-blue-400" />}
                  {material.type === 'video' && <Video className="w-6 h-6 text-red-400" />}
                  {material.type === 'image' && <Image className="w-6 h-6 text-green-400" />}
                  {material.type === 'presentation' && <Folder className="w-6 h-6 text-purple-400" />}
                  <div>
                    <h3 className="text-white font-medium group-hover:text-primary-400 transition-colors">
                      {material.title}
                    </h3>
                    <p className="text-sm text-dark-400">{material.subject}</p>
                  </div>
                </div>
                <Badge variant={getTypeColor(material.type)} size="sm">
                  {material.format}
                </Badge>
              </div>
              
              <p className="text-sm text-dark-300 mb-4 line-clamp-2">
                {material.description}
              </p>
              
              <div className="flex items-center justify-between text-xs text-dark-400 mb-4">
                <span>{material.fileSize}</span>
                <span>{material.downloadCount} downloads</span>
              </div>
              
              <div className="flex items-center space-x-2">
                <Button 
                  size="sm" 
                  variant="ghost" 
                  onClick={() => handleView(material.id)}
                  className="flex-1"
                >
                  <Eye className="w-4 h-4 mr-1" />
                  View
                </Button>
                <Button 
                  size="sm" 
                  onClick={() => handleDownload(material.id)}
                  className="flex-1"
                >
                  <Download className="w-4 h-4 mr-1" />
                  Download
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Materials Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <FileText className="w-5 h-5 mr-2 text-primary-400" />
            All Materials
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table
            data={filteredMaterials}
            columns={tableColumns}
            searchable={false}
            sortable={true}
            emptyMessage="No study materials found"
          />
        </CardContent>
      </Card>
    </div>
  )
}

export default StudyMaterials