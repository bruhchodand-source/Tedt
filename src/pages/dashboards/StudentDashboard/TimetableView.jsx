import React, { useState } from 'react'
import { Calendar, Clock, BookOpen, MapPin, Users, ChevronLeft, ChevronRight } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@components/common/Card'
import { Button } from '@components/common/Button'
import { Badge } from '@components/common/Badge'

const TimetableView = () => {
  const [selectedWeek, setSelectedWeek] = useState(0)
  const [selectedDay, setSelectedDay] = useState(new Date().getDay())
  
  // Mock timetable data
  const timetableData = [
    {
      time: '08:00 AM',
      period: 1,
      subject: 'Mathematics',
      teacher: 'Mrs. Johnson',
      room: 'Room 101',
      type: 'lecture'
    },
    {
      time: '09:00 AM',
      period: 2,
      subject: 'Science',
      teacher: 'Mr. Wilson',
      room: 'Lab 201',
      type: 'lab'
    },
    {
      time: '10:00 AM',
      period: 3,
      subject: 'English',
      teacher: 'Ms. Davis',
      room: 'Room 102',
      type: 'lecture'
    },
    {
      time: '11:00 AM',
      period: 4,
      subject: 'History',
      teacher: 'Mr. Brown',
      room: 'Room 103',
      type: 'lecture'
    },
    {
      time: '12:00 PM',
      period: 5,
      subject: 'Lunch Break',
      teacher: '',
      room: 'Cafeteria',
      type: 'break'
    },
    {
      time: '01:00 PM',
      period: 6,
      subject: 'Physical Education',
      teacher: 'Coach Smith',
      room: 'Gymnasium',
      type: 'practical'
    },
    {
      time: '02:00 PM',
      period: 7,
      subject: 'Art',
      teacher: 'Mrs. Garcia',
      room: 'Art Studio',
      type: 'practical'
    },
    {
      time: '03:00 PM',
      period: 8,
      subject: 'Study Hall',
      teacher: 'Mrs. Lee',
      room: 'Library',
      type: 'study'
    }
  ]

  const weeklySchedule = [
    {
      day: 'Monday',
      periods: timetableData,
      date: '2024-01-22'
    },
    {
      day: 'Tuesday',
      periods: [
        { time: '08:00 AM', period: 1, subject: 'Mathematics', teacher: 'Mrs. Johnson', room: 'Room 101', type: 'lecture' },
        { time: '09:00 AM', period: 2, subject: 'English', teacher: 'Ms. Davis', room: 'Room 102', type: 'lecture' },
        { time: '10:00 AM', period: 3, subject: 'Physics', teacher: 'Mr. Taylor', room: 'Room 105', type: 'lecture' },
        { time: '11:00 AM', period: 4, subject: 'Chemistry', teacher: 'Mrs. Anderson', room: 'Lab 202', type: 'lab' },
        { time: '12:00 PM', period: 5, subject: 'Lunch Break', teacher: '', room: 'Cafeteria', type: 'break' },
        { time: '01:00 PM', period: 6, subject: 'Computer Science', teacher: 'Mr. Roberts', room: 'Computer Lab', type: 'practical' },
        { time: '02:00 PM', period: 7, subject: 'Music', teacher: 'Mrs. Wilson', room: 'Music Room', type: 'practical' },
        { time: '03:00 PM', period: 8, subject: 'Study Hall', teacher: 'Mrs. Lee', room: 'Library', type: 'study' }
      ],
      date: '2024-01-23'
    },
    {
      day: 'Wednesday',
      periods: [
        { time: '08:00 AM', period: 1, subject: 'Mathematics', teacher: 'Mrs. Johnson', room: 'Room 101', type: 'lecture' },
        { time: '09:00 AM', period: 2, subject: 'History', teacher: 'Mr. Brown', room: 'Room 103', type: 'lecture' },
        { time: '10:00 AM', period: 3, subject: 'Biology', teacher: 'Dr. Smith', room: 'Lab 203', type: 'lab' },
        { time: '11:00 AM', period: 4, subject: 'English', teacher: 'Ms. Davis', room: 'Room 102', type: 'lecture' },
        { time: '12:00 PM', period: 5, subject: 'Lunch Break', teacher: '', room: 'Cafeteria', type: 'break' },
        { time: '01:00 PM', period: 6, subject: 'Geography', teacher: 'Mr. Miller', room: 'Room 104', type: 'lecture' },
        { time: '02:00 PM', period: 7, subject: 'Drama', teacher: 'Mrs. Thompson', room: 'Auditorium', type: 'practical' },
        { time: '03:00 PM', period: 8, subject: 'Library', teacher: 'Mrs. Lee', room: 'Library', type: 'study' }
      ],
      date: '2024-01-24'
    },
    {
      day: 'Thursday',
      periods: [
        { time: '08:00 AM', period: 1, subject: 'Physics', teacher: 'Mr. Taylor', room: 'Room 105', type: 'lecture' },
        { time: '09:00 AM', period: 2, subject: 'Mathematics', teacher: 'Mrs. Johnson', room: 'Room 101', type: 'lecture' },
        { time: '10:00 AM', period: 3, subject: 'English', teacher: 'Ms. Davis', room: 'Room 102', type: 'lecture' },
        { time: '11:00 AM', period: 4, subject: 'Art', teacher: 'Mrs. Garcia', room: 'Art Studio', type: 'practical' },
        { time: '12:00 PM', period: 5, subject: 'Lunch Break', teacher: '', room: 'Cafeteria', type: 'break' },
        { time: '01:00 PM', period: 6, subject: 'Chemistry', teacher: 'Mrs. Anderson', room: 'Lab 202', type: 'lab' },
        { time: '02:00 PM', period: 7, subject: 'Computer Science', teacher: 'Mr. Roberts', room: 'Computer Lab', type: 'practical' },
        { time: '03:00 PM', period: 8, subject: 'Study Hall', teacher: 'Mrs. Lee', room: 'Library', type: 'study' }
      ],
      date: '2024-01-25'
    },
    {
      day: 'Friday',
      periods: [
        { time: '08:00 AM', period: 1, subject: 'Mathematics', teacher: 'Mrs. Johnson', room: 'Room 101', type: 'lecture' },
        { time: '09:00 AM', period: 2, subject: 'Science', teacher: 'Mr. Wilson', room: 'Lab 201', type: 'lab' },
        { time: '10:00 AM', period: 3, subject: 'English', teacher: 'Ms. Davis', room: 'Room 102', type: 'lecture' },
        { time: '11:00 AM', period: 4, subject: 'Physical Education', teacher: 'Coach Smith', room: 'Gymnasium', type: 'practical' },
        { time: '12:00 PM', period: 5, subject: 'Lunch Break', teacher: '', room: 'Cafeteria', type: 'break' },
        { time: '01:00 PM', period: 6, subject: 'Music', teacher: 'Mrs. Wilson', room: 'Music Room', type: 'practical' },
        { time: '02:00 PM', period: 7, subject: 'Study Hall', teacher: 'Mrs. Lee', room: 'Library', type: 'study' },
        { time: '03:00 PM', period: 8, subject: 'Assembly', teacher: 'Principal', room: 'Auditorium', type: 'assembly' }
      ],
      date: '2024-01-26'
    }
  ]

  const todaySchedule = weeklySchedule[selectedDay - 1] || weeklySchedule[0]

  const getSubjectColor = (subject) => {
    const colors = {
      'Mathematics': 'from-blue-500 to-blue-600',
      'Science': 'from-green-500 to-green-600',
      'English': 'from-purple-500 to-purple-600',
      'History': 'from-orange-500 to-orange-600',
      'Physics': 'from-cyan-500 to-cyan-600',
      'Chemistry': 'from-pink-500 to-pink-600',
      'Biology': 'from-emerald-500 to-emerald-600',
      'Geography': 'from-yellow-500 to-yellow-600',
      'Art': 'from-red-500 to-red-600',
      'Music': 'from-indigo-500 to-indigo-600',
      'Physical Education': 'from-orange-600 to-orange-700',
      'Computer Science': 'from-gray-500 to-gray-600',
      'Drama': 'from-violet-500 to-violet-600',
      'Study Hall': 'from-slate-500 to-slate-600',
      'Lunch Break': 'from-green-400 to-green-500',
      'Library': 'from-blue-400 to-blue-500',
      'Assembly': 'from-primary-500 to-secondary-500'
    }
    return colors[subject] || 'from-gray-500 to-gray-600'
  }

  const getTypeIcon = (type) => {
    switch (type) {
      case 'lecture': return BookOpen
      case 'lab': return Users
      case 'practical': return MapPin
      case 'break': return Clock
      case 'study': return BookOpen
      case 'assembly': return Users
      default: return BookOpen
    }
  }

  const navigateWeek = (direction) => {
    setSelectedWeek(prev => prev + direction)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gradient">Class Timetable</h1>
          <p className="text-dark-300 mt-2">View your weekly class schedule</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" onClick={() => navigateWeek(-1)}>
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <span className="text-white font-medium px-4">
              Week {selectedWeek === 0 ? 'Current' : selectedWeek > 0 ? `+${selectedWeek}` : selectedWeek}
            </span>
            <Button variant="ghost" size="sm" onClick={() => navigateWeek(1)}>
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
          <Badge variant="success">10th Grade - Section A</Badge>
        </div>
      </div>

      {/* Week Navigation */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-center space-x-2">
            {weeklySchedule.map((day, index) => (
              <button
                key={index}
                onClick={() => setSelectedDay(index + 1)}
                className={`px-4 py-2 rounded-xl font-medium transition-all ${
                  selectedDay === index + 1
                    ? 'bg-primary-500 text-white'
                    : 'text-dark-300 hover:text-white hover:bg-white/10'
                }`}
              >
                <div className="text-center">
                  <p className="text-sm">{day.day.slice(0, 3)}</p>
                  <p className="text-xs">{new Date(day.date).getDate()}</p>
                </div>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Today's Schedule */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Calendar className="w-5 h-5 mr-2 text-primary-400" />
            {todaySchedule.day} Schedule - {new Date(todaySchedule.date).toLocaleDateString()}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {todaySchedule.periods.map((period, index) => {
              const TypeIcon = getTypeIcon(period.type)
              const isCurrentTime = new Date().getHours() === parseInt(period.time.split(':')[0]) && 
                                  (period.time.includes('AM') || period.time.includes('PM'))
              
              return (
                <div 
                  key={index}
                  className={`p-4 rounded-xl border transition-all ${
                    isCurrentTime 
                      ? 'border-primary-500 bg-primary-500/10 shadow-lg' 
                      : 'border-white/10 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className={`p-3 rounded-full bg-gradient-to-r ${getSubjectColor(period.subject)}`}>
                        <TypeIcon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3 className="text-white font-medium text-lg">{period.subject}</h3>
                        <div className="flex items-center space-x-4 text-sm text-dark-400">
                          <span className="flex items-center">
                            <Clock className="w-4 h-4 mr-1" />
                            {period.time}
                          </span>
                          <span className="flex items-center">
                            <MapPin className="w-4 h-4 mr-1" />
                            {period.room}
                          </span>
                          {period.teacher && (
                            <span className="flex items-center">
                              <Users className="w-4 h-4 mr-1" />
                              {period.teacher}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Badge 
                        variant={
                          period.type === 'lecture' ? 'info' :
                          period.type === 'lab' ? 'warning' :
                          period.type === 'practical' ? 'success' :
                          period.type === 'break' ? 'default' : 'primary'
                        }
                      >
                        Period {period.period}
                      </Badge>
                      {isCurrentTime && (
                        <Badge variant="primary" className="animate-pulse">
                          Now
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Weekly Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quick Stats */}
        <Card>
          <CardHeader>
            <CardTitle>Weekly Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 rounded-lg bg-dark-800/50">
                <h3 className="text-2xl font-bold text-white">8</h3>
                <p className="text-sm text-dark-400">Periods per day</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-dark-800/50">
                <h3 className="text-2xl font-bold text-white">7</h3>
                <p className="text-sm text-dark-400">Subjects</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-dark-800/50">
                <h3 className="text-2xl font-bold text-white">4</h3>
                <p className="text-sm text-dark-400">Lab sessions</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-dark-800/50">
                <h3 className="text-2xl font-bold text-white">35</h3>
                <p className="text-sm text-dark-400">Hours per week</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Subject Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Subject Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { subject: 'Mathematics', hours: 6, color: 'bg-blue-500' },
                { subject: 'English', hours: 5, color: 'bg-purple-500' },
                { subject: 'Science', hours: 6, color: 'bg-green-500' },
                { subject: 'History', hours: 3, color: 'bg-orange-500' },
                { subject: 'Physical Education', hours: 2, color: 'bg-yellow-500' },
                { subject: 'Arts & Electives', hours: 6, color: 'bg-pink-500' },
                { subject: 'Study Hall', hours: 3, color: 'bg-gray-500' },
              ].map((item) => (
                <div key={item.subject} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                    <span className="text-white text-sm">{item.subject}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-dark-400 text-sm">{item.hours}h</span>
                    <div className="w-16 bg-dark-700 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${item.color}`}
                        style={{ width: `${(item.hours / 6) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default TimetableView