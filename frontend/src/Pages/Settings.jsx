import { useState } from 'react'
import Layout from '../components/Layout'
import { 
  Settings as SettingsIcon, 
  User, 
  Bell, 
  Shield, 
  Database, 
  Download, 
  Upload,
  Save,
  RotateCcw,
  Trash2
} from 'lucide-react'

const Settings = () => {
  const [activeTab, setActiveTab] = useState('general')
  const [settings, setSettings] = useState({
    general: {
      collegeName: 'ABC Engineering College',
      academicYear: '2023-2024',
      defaultSemester: '4',
      timeZone: 'Asia/Kolkata',
      dateFormat: 'DD/MM/YYYY',
      language: 'en',
    },
    notifications: {
      examReminders: true,
      resultNotifications: true,
      meetingAlerts: true,
      systemUpdates: false,
      emailNotifications: true,
      smsNotifications: false,
    },
    security: {
      sessionTimeout: '30',
      passwordExpiry: '90',
      maxLoginAttempts: '3',
      twoFactorAuth: false,
      auditLog: true,
    },
    backup: {
      autoBackup: true,
      backupFrequency: 'daily',
      retentionDays: '30',
      lastBackup: '2024-03-09 10:30:00',
    }
  })

  const handleSettingChange = (category, key, value) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [key]: value
      }
    }))
  }

  const handleSaveSettings = () => {
    localStorage.setItem('examCellSettings', JSON.stringify(settings))
    alert('Settings saved successfully!')
  }

  const handleResetSettings = () => {
    if (confirm('Are you sure you want to reset all settings to default?')) {
      // Reset to default values
      setSettings({
        general: {
          collegeName: 'ABC Engineering College',
          academicYear: '2023-2024',
          defaultSemester: '4',
          timeZone: 'Asia/Kolkata',
          dateFormat: 'DD/MM/YYYY',
          language: 'en',
        },
        notifications: {
          examReminders: true,
          resultNotifications: true,
          meetingAlerts: true,
          systemUpdates: false,
          emailNotifications: true,
          smsNotifications: false,
        },
        security: {
          sessionTimeout: '30',
          passwordExpiry: '90',
          maxLoginAttempts: '3',
          twoFactorAuth: false,
          auditLog: true,
        },
        backup: {
          autoBackup: true,
          backupFrequency: 'daily',
          retentionDays: '30',
          lastBackup: '2024-03-09 10:30:00',
        }
      })
    }
  }

  const handleExportData = () => {
    const dataStr = JSON.stringify(settings, null, 2)
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr)
    const exportFileDefaultName = 'exam_cell_settings.json'
    const linkElement = document.createElement('a')
    linkElement.setAttribute('href', dataUri)
    linkElement.setAttribute('download', exportFileDefaultName)
    linkElement.click()
  }

  const handleClearData = () => {
    if (confirm('Are you sure you want to clear all application data? This action cannot be undone.')) {
      localStorage.clear()
      alert('All data has been cleared. Please refresh the page.')
    }
  }

  const tabs = [
    { id: 'general', label: 'General', icon: SettingsIcon },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'backup', label: 'Backup & Data', icon: Database },
  ]

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">System Settings</h1>
            <p className="text-gray-600">Configure application settings and preferences</p>
          </div>
          <div className="flex gap-2">
            <button onClick={handleResetSettings} className="btn btn-outline">
              <RotateCcw className="h-4 w-4 mr-2" />
              Reset
            </button>
            <button onClick={handleSaveSettings} className="btn btn-primary">
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="card">
              <nav className="space-y-2">
                {tabs.map(tab => {
                  const Icon = tab.icon
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center px-3 py-2 text-left rounded-lg transition ${
                        activeTab === tab.id
                          ? 'bg-blue-100 text-blue-700 font-medium'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      <Icon className="h-4 w-4 mr-3" />
                      {tab.label}
                    </button>
                  )
                })}
              </nav>
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            <div className="card">
              {activeTab === 'general' && (
                <div>
                  <h3 className="text-lg font-semibold mb-4">General Settings</h3>
                  <div className="space-y-6">
                    <div>
                      <label className="form-label">College Name</label>
                      <input
                        type="text"
                        value={settings.general.collegeName}
                        onChange={(e) => handleSettingChange('general', 'collegeName', e.target.value)}
                        className="form-input"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="form-label">Academic Year</label>
                        <select
                          value={settings.general.academicYear}
                          onChange={(e) => handleSettingChange('general', 'academicYear', e.target.value)}
                          className="form-input"
                        >
                          <option value="2023-2024">2023-2024</option>
                          <option value="2024-2025">2024-2025</option>
                          <option value="2025-2026">2025-2026</option>
                        </select>
                      </div>

                      <div>
                        <label className="form-label">Default Semester</label>
                        <select
                          value={settings.general.defaultSemester}
                          onChange={(e) => handleSettingChange('general', 'defaultSemester', e.target.value)}
                          className="form-input"
                        >
                          {[1,2,3,4,5,6,7,8].map(sem => (
                            <option key={sem} value={sem.toString()}>Semester {sem}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="form-label">Time Zone</label>
                        <select
                          value={settings.general.timeZone}
                          onChange={(e) => handleSettingChange('general', 'timeZone', e.target.value)}
                          className="form-input"
                        >
                          <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                          <option value="UTC">UTC</option>
                          <option value="America/New_York">America/New_York (EST)</option>
                        </select>
                      </div>

                      <div>
                        <label className="form-label">Date Format</label>
                        <select
                          value={settings.general.dateFormat}
                          onChange={(e) => handleSettingChange('general', 'dateFormat', e.target.value)}
                          className="form-input"
                        >
                          <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                          <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                          <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'notifications' && (
                <div>
                  <h3 className="text-lg font-semibold mb-4">Notification Settings</h3>
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-medium mb-3">System Notifications</h4>
                      <div className="space-y-3">
                        {Object.entries(settings.notifications).map(([key, value]) => (
                          <div key={key} className="flex items-center justify-between p-3 border rounded-lg">
                            <div>
                              <div className="font-medium capitalize">
                                {key.replace(/([A-Z])/g, ' $1').trim()}
                              </div>
                              <div className="text-sm text-gray-600">
                                {key === 'examReminders' && 'Get notified about upcoming examinations'}
                                {key === 'resultNotifications' && 'Receive alerts when results are available'}
                                {key === 'meetingAlerts' && 'Get reminders for scheduled meetings'}
                                {key === 'systemUpdates' && 'Receive notifications about system updates'}
                                {key === 'emailNotifications' && 'Send notifications via email'}
                                {key === 'smsNotifications' && 'Send notifications via SMS'}
                              </div>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input
                                type="checkbox"
                                checked={value}
                                onChange={(e) => handleSettingChange('notifications', key, e.target.checked)}
                                className="sr-only peer"
                              />
                              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'security' && (
                <div>
                  <h3 className="text-lg font-semibold mb-4">Security Settings</h3>
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="form-label">Session Timeout (minutes)</label>
                        <input
                          type="number"
                          value={settings.security.sessionTimeout}
                          onChange={(e) => handleSettingChange('security', 'sessionTimeout', e.target.value)}
                          className="form-input"
                        />
                      </div>

                      <div>
                        <label className="form-label">Password Expiry (days)</label>
                        <input
                          type="number"
                          value={settings.security.passwordExpiry}
                          onChange={(e) => handleSettingChange('security', 'passwordExpiry', e.target.value)}
                          className="form-input"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="form-label">Maximum Login Attempts</label>
                      <input
                        type="number"
                        value={settings.security.maxLoginAttempts}
                        onChange={(e) => handleSettingChange('security', 'maxLoginAttempts', e.target.value)}
                        className="form-input"
                      />
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <div className="font-medium">Two-Factor Authentication</div>
                          <div className="text-sm text-gray-600">Add an extra layer of security to your account</div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={settings.security.twoFactorAuth}
                            onChange={(e) => handleSettingChange('security', 'twoFactorAuth', e.target.checked)}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                        </label>
                      </div>

                      <div className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <div className="font-medium">Audit Logging</div>
                          <div className="text-sm text-gray-600">Keep logs of all system activities</div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={settings.security.auditLog}
                            onChange={(e) => handleSettingChange('security', 'auditLog', e.target.checked)}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'backup' && (
                <div>
                  <h3 className="text-lg font-semibold mb-4">Backup & Data Management</h3>
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="form-label">Backup Frequency</label>
                        <select
                          value={settings.backup.backupFrequency}
                          onChange={(e) => handleSettingChange('backup', 'backupFrequency', e.target.value)}
                          className="form-input"
                        >
                          <option value="hourly">Hourly</option>
                          <option value="daily">Daily</option>
                          <option value="weekly">Weekly</option>
                          <option value="monthly">Monthly</option>
                        </select>
                      </div>

                      <div>
                        <label className="form-label">Retention Period (days)</label>
                        <input
                          type="number"
                          value={settings.backup.retentionDays}
                          onChange={(e) => handleSettingChange('backup', 'retentionDays', e.target.value)}
                          className="form-input"
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <div className="font-medium">Automatic Backup</div>
                        <div className="text-sm text-gray-600">Automatically backup data based on schedule</div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={settings.backup.autoBackup}
                          onChange={(e) => handleSettingChange('backup', 'autoBackup', e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="font-medium mb-2">Last Backup</div>
                      <div className="text-sm text-gray-600">{settings.backup.lastBackup}</div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <button onClick={handleExportData} className="btn btn-outline">
                        <Download className="h-4 w-4 mr-2" />
                        Export Data
                      </button>
                      <button className="btn btn-outline">
                        <Upload className="h-4 w-4 mr-2" />
                        Import Data
                      </button>
                    </div>

                    <div className="border-t pt-6">
                      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                        <h4 className="font-medium text-red-800 mb-2">Danger Zone</h4>
                        <p className="text-sm text-red-700 mb-4">
                          The following actions are irreversible. Please proceed with caution.
                        </p>
                        <button onClick={handleClearData} className="btn btn-secondary bg-red-600 hover:bg-red-700">
                          <Trash2 className="h-4 w-4 mr-2" />
                          Clear All Data
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default Settings