import React, { useState } from 'react'
import { User, Mail, Phone, MapPin, Camera, Save, Edit3 } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@components/common/Card'
import { Button } from '@components/common/Button'
import { Input } from '@components/common/Input'
import { Badge, RoleBadge } from '@components/common/Badge'
import { useAuth } from '@hooks/useAuth'
import { useNotification } from '@hooks/useNotification'

const Profile = () => {
  const { user, updateProfile } = useAuth()
  const { success, error } = useNotification()
  const [isEditing, setIsEditing] = useState(false)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
    emergencyContact: user?.emergencyContact || '',
    dateOfBirth: user?.dateOfBirth || '',
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSave = async () => {
    setLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      updateProfile(formData)
      success('Profile Updated', 'Your profile has been updated successfully.')
      setIsEditing(false)
    } catch (err) {
      error('Update Failed', 'Failed to update profile. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = () => {
    setFormData({
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
      address: user?.address || '',
      emergencyContact: user?.emergencyContact || '',
      dateOfBirth: user?.dateOfBirth || '',
    })
    setIsEditing(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gradient">Profile</h1>
          <p className="text-dark-300 mt-2">Manage your personal information and preferences</p>
        </div>
        <Button
          variant={isEditing ? 'ghost' : 'primary'}
          onClick={() => setIsEditing(!isEditing)}
        >
          <Edit3 className="w-4 h-4 mr-2" />
          {isEditing ? 'Cancel' : 'Edit Profile'}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Picture & Basic Info */}
        <Card variant="elevated" className="lg:col-span-1">
          <CardContent className="text-center space-y-6">
            <div className="relative inline-block">
              <div className="w-32 h-32 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center">
                <span className="text-4xl font-bold text-white">
                  {user?.name?.charAt(0) || 'U'}
                </span>
              </div>
              {isEditing && (
                <button className="absolute bottom-0 right-0 p-2 bg-primary-500 rounded-full text-white hover:bg-primary-600 transition-colors">
                  <Camera className="w-4 h-4" />
                </button>
              )}
            </div>
            
            <div className="space-y-2">
              <h2 className="text-xl font-semibold text-white">{user?.name}</h2>
              <RoleBadge role={user?.role} />
              <p className="text-sm text-dark-300">{user?.email}</p>
            </div>

            <div className="pt-4 border-t border-white/10">
              <div className="space-y-3 text-left">
                <div className="flex items-center space-x-3">
                  <User className="w-5 h-5 text-primary-400" />
                  <span className="text-sm text-dark-300">Member since 2024</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-primary-400" />
                  <span className="text-sm text-dark-300">{user?.email}</span>
                </div>
                {user?.phone && (
                  <div className="flex items-center space-x-3">
                    <Phone className="w-5 h-5 text-primary-400" />
                    <span className="text-sm text-dark-300">{user.phone}</span>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Profile Form */}
        <Card variant="elevated" className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-dark-300 mb-2">Full Name</label>
                <Input
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  disabled={!isEditing}
                  icon="user"
                  floating
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-dark-300 mb-2">Email Address</label>
                <Input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  disabled={!isEditing}
                  icon="mail"
                  floating
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-dark-300 mb-2">Phone Number</label>
                <Input
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleInputChange}
                  disabled={!isEditing}
                  icon="phone"
                  floating
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-dark-300 mb-2">Date of Birth</label>
                <Input
                  name="dateOfBirth"
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={handleInputChange}
                  disabled={!isEditing}
                  icon="calendar"
                  floating
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-300 mb-2">Address</label>
              <Input
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                disabled={!isEditing}
                icon="map-pin"
                floating
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-300 mb-2">Emergency Contact</label>
              <Input
                name="emergencyContact"
                value={formData.emergencyContact}
                onChange={handleInputChange}
                disabled={!isEditing}
                icon="phone"
                floating
              />
            </div>

            {isEditing && (
              <div className="flex items-center space-x-4 pt-4">
                <Button
                  onClick={handleSave}
                  loading={loading}
                  className="flex-1"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </Button>
                <Button
                  variant="ghost"
                  onClick={handleCancel}
                  disabled={loading}
                  className="flex-1"
                >
                  Cancel
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Additional Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Account Statistics */}
        <Card>
          <CardHeader>
            <CardTitle>Account Statistics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-dark-300">Last Login</span>
                <span className="text-white">Today, 9:30 AM</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-dark-300">Login Count</span>
                <span className="text-white">127 times</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-dark-300">Total Sessions</span>
                <span className="text-white">45 hours</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-dark-300">Profile Views</span>
                <span className="text-white">23 times</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Preferences */}
        <Card>
          <CardHeader>
            <CardTitle>Preferences</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-dark-300">Email Notifications</span>
              <Badge variant="success">Enabled</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-dark-300">SMS Notifications</span>
              <Badge variant="danger">Disabled</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-dark-300">Public Profile</span>
              <Badge variant="warning">Limited</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-dark-300">Two-Factor Auth</span>
              <Badge variant="success">Enabled</Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Profile