import { useState } from 'react'
import { 
  Settings, 
  Users, 
  Shield, 
  Database, 
  Bell, 
  Palette, 
  Globe,
  Key,
  Mail,
  User,
  Plus,
  Edit3,
  Trash2,
  Save,
  Eye,
  EyeOff,
  AlertTriangle,
  Check,
  X
} from 'lucide-react'

// Admin kullanıcı tipi
interface AdminUser {
  id: number
  name: string
  email: string
  role: 'super_admin' | 'admin' | 'operator'
  status: 'active' | 'inactive'
  lastLogin: string
  createdDate: string
}

// Sistem ayarları tipi
interface SystemSettings {
  siteName: string
  organizationName: string
  adminEmail: string
  maxStudents: number
  maxCardBalance: number
  defaultGrantAmount: number
  emailNotifications: boolean
  smsNotifications: boolean
  autoBackup: boolean
  maintenanceMode: boolean
}

// Örnek admin kullanıcıları
const mockAdminUsers: AdminUser[] = [
  {
    id: 1,
    name: 'Sistem Yöneticisi',
    email: 'admin@yildirim.bel.tr',
    role: 'super_admin',
    status: 'active',
    lastLogin: '2024-09-16 14:30',
    createdDate: '2024-01-01'
  },
  {
    id: 2,
    name: 'Mehmet Kaya',
    email: 'mehmet.kaya@yildirim.bel.tr',
    role: 'admin',
    status: 'active',
    lastLogin: '2024-09-15 16:45',
    createdDate: '2024-02-15'
  },
  {
    id: 3,
    name: 'Ayşe Demir',
    email: 'ayse.demir@yildirim.bel.tr',
    role: 'operator',
    status: 'active',
    lastLogin: '2024-09-16 09:15',
    createdDate: '2024-03-10'
  }
]

// Başlangıç sistem ayarları
const initialSystemSettings: SystemSettings = {
  siteName: 'YıldırımBank Dashboard',
  organizationName: 'Yıldırım Belediyesi',
  adminEmail: 'admin@yildirim.bel.tr',
  maxStudents: 1000,
  maxCardBalance: 5000,
  defaultGrantAmount: 500,
  emailNotifications: true,
  smsNotifications: false,
  autoBackup: true,
  maintenanceMode: false
}

function SettingsPage() {
  const [activeTab, setActiveTab] = useState<'users' | 'system' | 'security' | 'notifications'>('users')
  const [adminUsers, setAdminUsers] = useState<AdminUser[]>(mockAdminUsers)
  const [systemSettings, setSystemSettings] = useState<SystemSettings>(initialSystemSettings)
  const [showAddUserModal, setShowAddUserModal] = useState(false)
  const [showPasswordModal, setShowPasswordModal] = useState(false)
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null)
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false)

  // Rol renklerini döndür
  const getRoleColor = (role: string) => {
    switch (role) {
      case 'super_admin':
        return 'bg-red-100 text-red-800'
      case 'admin':
        return 'bg-blue-100 text-blue-800'
      case 'operator':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getRoleText = (role: string) => {
    switch (role) {
      case 'super_admin':
        return 'Süper Admin'
      case 'admin':
        return 'Yönetici'
      case 'operator':
        return 'Operatör'
      default:
        return 'Bilinmiyor'
    }
  }

  // Sistem ayarları güncelleme
  const handleSystemSettingChange = (key: keyof SystemSettings, value: any) => {
    setSystemSettings(prev => ({ ...prev, [key]: value }))
    setHasUnsavedChanges(true)
  }

  const handleSaveSettings = () => {
    console.log('Saving settings...', systemSettings)
    setHasUnsavedChanges(false)
    // API call will be here
  }

  return (
    <div className="space-y-6">
      {/* Başlık */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Sistem Ayarları</h1>
          <p className="text-gray-600 mt-1">Kullanıcıları yönetin ve sistem konfigürasyonunu yapın</p>
        </div>
        {hasUnsavedChanges && (
          <button
            onClick={handleSaveSettings}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <Save className="w-4 h-4" />
            Değişiklikleri Kaydet
          </button>
        )}
      </div>

      {/* Tab Navigation */}
      <div className="bg-white rounded-lg border">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex">
            <button
              onClick={() => setActiveTab('users')}
              className={`py-4 px-6 border-b-2 font-medium text-sm ${
                activeTab === 'users'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                Kullanıcı Yönetimi
              </div>
            </button>
            <button
              onClick={() => setActiveTab('system')}
              className={`py-4 px-6 border-b-2 font-medium text-sm ${
                activeTab === 'system'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-2">
                <Settings className="w-4 h-4" />
                Sistem Ayarları
              </div>
            </button>
            <button
              onClick={() => setActiveTab('security')}
              className={`py-4 px-6 border-b-2 font-medium text-sm ${
                activeTab === 'security'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4" />
                Güvenlik
              </div>
            </button>
            <button
              onClick={() => setActiveTab('notifications')}
              className={`py-4 px-6 border-b-2 font-medium text-sm ${
                activeTab === 'notifications'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4" />
                Bildirimler
              </div>
            </button>
          </nav>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {activeTab === 'users' && (
            <UserManagement 
              users={adminUsers} 
              setUsers={setAdminUsers}
              onAddUser={() => setShowAddUserModal(true)}
              onChangePassword={(userId: number) => {
                setSelectedUserId(userId)
                setShowPasswordModal(true)
              }}
              getRoleColor={getRoleColor}
              getRoleText={getRoleText}
            />
          )}
          {activeTab === 'system' && (
            <SystemSettings 
              settings={systemSettings}
              onSettingChange={handleSystemSettingChange}
            />
          )}
          {activeTab === 'security' && <SecuritySettings />}
          {activeTab === 'notifications' && <NotificationSettings />}
        </div>
      </div>

      {/* Modals */}
      {showAddUserModal && (
        <AddUserModal 
          isOpen={showAddUserModal}
          onClose={() => setShowAddUserModal(false)}
          onAddUser={(newUser: Omit<AdminUser, 'id'>) => {
            setAdminUsers(prev => [...prev, { ...newUser, id: Date.now() }])
            setShowAddUserModal(false)
          }}
        />
      )}

      {showPasswordModal && (
        <ChangePasswordModal
          isOpen={showPasswordModal}
          onClose={() => {
            setShowPasswordModal(false)
            setSelectedUserId(null)
          }}
          userId={selectedUserId}
        />
      )}
    </div>
  )
}

// Kullanıcı Yönetimi Props tipi
interface UserManagementProps {
  users: AdminUser[]
  setUsers: React.Dispatch<React.SetStateAction<AdminUser[]>>
  onAddUser: () => void
  onChangePassword: (userId: number) => void
  getRoleColor: (role: string) => string
  getRoleText: (role: string) => string
}

// Kullanıcı Yönetimi Komponenti
function UserManagement({ users, setUsers, onAddUser, onChangePassword, getRoleColor, getRoleText }: UserManagementProps) {
  const handleDeleteUser = (userId: number) => {
    if (confirm('Bu kullanıcıyı silmek istediğinizden emin misiniz?')) {
      setUsers((prev: AdminUser[]) => prev.filter(user => user.id !== userId))
    }
  }

  const handleToggleStatus = (userId: number) => {
    setUsers((prev: AdminUser[]) => 
      prev.map(user => 
        user.id === userId 
          ? { ...user, status: user.status === 'active' ? 'inactive' : 'active' }
          : user
      )
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium text-gray-900">Admin Kullanıcıları</h3>
        <button
          onClick={onAddUser}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Yeni Kullanıcı
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kullanıcı</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rol</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Durum</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Son Giriş</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Oluşturulma</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">İşlemler</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {users.map((user: AdminUser) => (
              <tr key={user.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div>
                    <div className="text-sm font-medium text-gray-900">{user.name}</div>
                    <div className="text-sm text-gray-500">{user.email}</div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getRoleColor(user.role)}`}>
                    {getRoleText(user.role)}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <button
                    onClick={() => handleToggleStatus(user.id)}
                    className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      user.status === 'active' 
                        ? 'bg-green-100 text-green-800 hover:bg-green-200' 
                        : 'bg-red-100 text-red-800 hover:bg-red-200'
                    } transition-colors`}
                  >
                    {user.status === 'active' ? 'Aktif' : 'Pasif'}
                  </button>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {new Date(user.lastLogin).toLocaleString('tr-TR')}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {new Date(user.createdDate).toLocaleDateString('tr-TR')}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => onChangePassword(user.id)}
                      className="text-blue-600 hover:text-blue-900 p-1"
                      title="Şifre Değiştir"
                    >
                      <Key className="w-4 h-4" />
                    </button>
                    <button
                      className="text-green-600 hover:text-green-900 p-1"
                      title="Düzenle"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    {user.role !== 'super_admin' && (
                      <button
                        onClick={() => handleDeleteUser(user.id)}
                        className="text-red-600 hover:text-red-900 p-1"
                        title="Sil"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// Sistem Ayarları Props tipi
interface SystemSettingsProps {
  settings: SystemSettings
  onSettingChange: (key: keyof SystemSettings, value: any) => void
}

// Sistem Ayarları Komponenti
function SystemSettings({ settings, onSettingChange }: SystemSettingsProps) {
  return (
    <div className="space-y-6">
      <h3 className="text-lg font-medium text-gray-900">Genel Sistem Ayarları</h3>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Genel Bilgiler */}
        <div className="space-y-4">
          <h4 className="text-md font-medium text-gray-700">Genel Bilgiler</h4>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Site Adı</label>
            <input
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              value={settings.siteName}
              onChange={(e) => onSettingChange('siteName', e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Kurum Adı</label>
            <input
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              value={settings.organizationName}
              onChange={(e) => onSettingChange('organizationName', e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Admin E-posta</label>
            <input
              type="email"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              value={settings.adminEmail}
              onChange={(e) => onSettingChange('adminEmail', e.target.value)}
            />
          </div>
        </div>

        {/* Sistem Limitleri */}
        <div className="space-y-4">
          <h4 className="text-md font-medium text-gray-700">Sistem Limitleri</h4>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Maksimum Öğrenci Sayısı</label>
            <input
              type="number"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              value={settings.maxStudents}
              onChange={(e) => onSettingChange('maxStudents', parseInt(e.target.value))}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Maksimum Kart Bakiyesi (₺)</label>
            <input
              type="number"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              value={settings.maxCardBalance}
              onChange={(e) => onSettingChange('maxCardBalance', parseInt(e.target.value))}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Varsayılan Burs Tutarı (₺)</label>
            <input
              type="number"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              value={settings.defaultGrantAmount}
              onChange={(e) => onSettingChange('defaultGrantAmount', parseInt(e.target.value))}
            />
          </div>
        </div>
      </div>

      {/* Sistem Ayarları */}
      <div className="border-t pt-6">
        <h4 className="text-md font-medium text-gray-700 mb-4">Sistem Özellikleri</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
            <div>
              <span className="font-medium text-gray-900">E-posta Bildirimleri</span>
              <p className="text-sm text-gray-500">Sistem olayları için e-posta gönder</p>
            </div>
            <input
              type="checkbox"
              className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
              checked={settings.emailNotifications}
              onChange={(e) => onSettingChange('emailNotifications', e.target.checked)}
            />
          </label>

          <label className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
            <div>
              <span className="font-medium text-gray-900">SMS Bildirimleri</span>
              <p className="text-sm text-gray-500">Önemli olaylar için SMS gönder</p>
            </div>
            <input
              type="checkbox"
              className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
              checked={settings.smsNotifications}
              onChange={(e) => onSettingChange('smsNotifications', e.target.checked)}
            />
          </label>

          <label className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
            <div>
              <span className="font-medium text-gray-900">Otomatik Yedekleme</span>
              <p className="text-sm text-gray-500">Günlük otomatik veri yedeklemesi</p>
            </div>
            <input
              type="checkbox"
              className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
              checked={settings.autoBackup}
              onChange={(e) => onSettingChange('autoBackup', e.target.checked)}
            />
          </label>

          <label className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
            <div>
              <span className="font-medium text-gray-900">Bakım Modu</span>
              <p className="text-sm text-gray-500">Sistemi bakım moduna al</p>
            </div>
            <input
              type="checkbox"
              className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
              checked={settings.maintenanceMode}
              onChange={(e) => onSettingChange('maintenanceMode', e.target.checked)}
            />
          </label>
        </div>
      </div>
    </div>
  )
}

// Güvenlik Ayarları Komponenti
function SecuritySettings() {
  return (
    <div className="space-y-6">
      <h3 className="text-lg font-medium text-gray-900">Güvenlik Ayarları</h3>
      
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <div className="flex">
          <AlertTriangle className="w-5 h-5 text-yellow-400" />
          <div className="ml-3">
            <h3 className="text-sm font-medium text-yellow-800">Güvenlik Uyarısı</h3>
            <div className="mt-2 text-sm text-yellow-700">
              <p>Güvenlik ayarları Firebase Authentication ile entegre edilecektir.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h4 className="text-md font-medium text-gray-700">Şifre Politikası</h4>
          <div className="space-y-2">
            <label className="flex items-center">
              <input type="checkbox" className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded" defaultChecked />
              <span className="ml-2 text-sm text-gray-700">Minimum 8 karakter</span>
            </label>
            <label className="flex items-center">
              <input type="checkbox" className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded" defaultChecked />
              <span className="ml-2 text-sm text-gray-700">Büyük ve küçük harf gerekliliği</span>
            </label>
            <label className="flex items-center">
              <input type="checkbox" className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded" defaultChecked />
              <span className="ml-2 text-sm text-gray-700">Sayı gerekliliği</span>
            </label>
            <label className="flex items-center">
              <input type="checkbox" className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded" />
              <span className="ml-2 text-sm text-gray-700">Özel karakter gerekliliği</span>
            </label>
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="text-md font-medium text-gray-700">Oturum Yönetimi</h4>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Oturum Süresi (dakika)</label>
            <input
              type="number"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              defaultValue={120}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Aynı Anda Maksimum Oturum</label>
            <input
              type="number"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              defaultValue={3}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

// Bildirim Ayarları Komponenti
function NotificationSettings() {
  return (
    <div className="space-y-6">
      <h3 className="text-lg font-medium text-gray-900">Bildirim Ayarları</h3>
      
      <div className="space-y-4">
        <div className="border rounded-lg p-4">
          <h4 className="text-md font-medium text-gray-700 mb-3">E-posta Bildirimleri</h4>
          <div className="space-y-2">
            <label className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Yeni öğrenci kaydı</span>
              <input type="checkbox" className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded" defaultChecked />
            </label>
            <label className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Burs dağıtımı tamamlandı</span>
              <input type="checkbox" className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded" defaultChecked />
            </label>
            <label className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Sistem hatası</span>
              <input type="checkbox" className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded" defaultChecked />
            </label>
            <label className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Günlük rapor</span>
              <input type="checkbox" className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded" />
            </label>
          </div>
        </div>

        <div className="border rounded-lg p-4">
          <h4 className="text-md font-medium text-gray-700 mb-3">Push Bildirimleri</h4>
          <div className="space-y-2">
            <label className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Acil durumlar</span>
              <input type="checkbox" className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded" defaultChecked />
            </label>
            <label className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Sistem güncellemeleri</span>
              <input type="checkbox" className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded" />
            </label>
          </div>
        </div>
      </div>
    </div>
  )
}

// Modal Props tipleri
interface AddUserModalProps {
  isOpen: boolean
  onClose: () => void
  onAddUser: (user: Omit<AdminUser, 'id'>) => void
}

interface ChangePasswordModalProps {
  isOpen: boolean
  onClose: () => void
  userId: number | null
}

// Kullanıcı Ekleme Modalı
function AddUserModal({ isOpen, onClose, onAddUser }: AddUserModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'operator' as AdminUser['role'],
    password: '',
    confirmPassword: ''
  })
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.password !== formData.confirmPassword) {
      alert('Şifreler eşleşmiyor!')
      return
    }

    onAddUser({
      ...formData,
      status: 'active' as const,
      lastLogin: 'Hiç giriş yapmadı',
      createdDate: new Date().toISOString().split('T')[0] || ''
    })
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-20 mx-auto p-5 border w-full max-w-md bg-white rounded-lg shadow-lg">
        <div className="flex items-center justify-between pb-4 border-b">
          <h3 className="text-lg font-medium text-gray-900 flex items-center gap-2">
            <User className="w-5 h-5 text-primary" />
            Yeni Admin Kullanıcı
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Ad Soyad *</label>
            <input
              type="text"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">E-posta *</label>
            <input
              type="email"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              value={formData.email}
              onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Rol *</label>
            <select
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              value={formData.role}
              onChange={(e) => setFormData(prev => ({ ...prev, role: e.target.value as AdminUser['role'] }))}
            >
              <option value="operator">Operatör</option>
              <option value="admin">Yönetici</option>
              <option value="super_admin">Süper Admin</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Şifre *</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                value={formData.password}
                onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
              />
              <button
                type="button"
                className="absolute inset-y-0 right-0 pr-3 flex items-center"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff className="w-4 h-4 text-gray-400" /> : <Eye className="w-4 h-4 text-gray-400" />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Şifre Tekrar *</label>
            <input
              type="password"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              value={formData.confirmPassword}
              onChange={(e) => setFormData(prev => ({ ...prev, confirmPassword: e.target.value }))}
            />
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              İptal
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-primary rounded-lg hover:bg-primary-700 transition-colors"
            >
              Kullanıcı Ekle
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

// Şifre Değiştirme Modalı
function ChangePasswordModal({ isOpen, onClose, userId }: ChangePasswordModalProps) {
  const [passwords, setPasswords] = useState({
    newPassword: '',
    confirmPassword: ''
  })
  const [showPasswords, setShowPasswords] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (passwords.newPassword !== passwords.confirmPassword) {
      alert('Şifreler eşleşmiyor!')
      return
    }

    console.log('Changing password for user:', userId)
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-20 mx-auto p-5 border w-full max-w-md bg-white rounded-lg shadow-lg">
        <div className="flex items-center justify-between pb-4 border-b">
          <h3 className="text-lg font-medium text-gray-900 flex items-center gap-2">
            <Key className="w-5 h-5 text-primary" />
            Şifre Değiştir
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Yeni Şifre *</label>
            <div className="relative">
              <input
                type={showPasswords ? 'text' : 'password'}
                required
                className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                value={passwords.newPassword}
                onChange={(e) => setPasswords(prev => ({ ...prev, newPassword: e.target.value }))}
              />
              <button
                type="button"
                className="absolute inset-y-0 right-0 pr-3 flex items-center"
                onClick={() => setShowPasswords(!showPasswords)}
              >
                {showPasswords ? <EyeOff className="w-4 h-4 text-gray-400" /> : <Eye className="w-4 h-4 text-gray-400" />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Şifre Tekrar *</label>
            <input
              type={showPasswords ? 'text' : 'password'}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              value={passwords.confirmPassword}
              onChange={(e) => setPasswords(prev => ({ ...prev, confirmPassword: e.target.value }))}
            />
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              İptal
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-primary rounded-lg hover:bg-primary-700 transition-colors"
            >
              Şifreyi Değiştir
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default SettingsPage