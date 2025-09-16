import { useState } from 'react'
import { Users, Search, Plus, Filter, Download, MoreVertical } from 'lucide-react'
import { formatCurrency, formatDate } from '../utils/helpers'
import AddStudentModal from '../components/ui/AddStudentModal'

interface Student {
  id: number
  name: string
  nationalId: string
  phone: string
  walletNumber: string
  balance: number
  cardUid?: string
  status: 'active' | 'inactive' | 'pending'
  createdAt: string
}

// Örnek veri - gerçek uygulamada API'den gelecek
const studentsData: Student[] = [
  {
    id: 1,
    name: 'Ahmet Yılmaz',
    nationalId: '12345678901',
    phone: '+90 532 123 4567',
    walletNumber: 'WLT001234',
    balance: 2500,
    cardUid: 'NFC123456',
    status: 'active',
    createdAt: '2025-01-15'
  },
  {
    id: 2,
    name: 'Fatma Koç',
    nationalId: '12345678902',
    phone: '+90 532 234 5678',
    walletNumber: 'WLT001235',
    balance: 1800,
    cardUid: 'NFC123457',
    status: 'active',
    createdAt: '2025-01-20'
  },
  {
    id: 3,
    name: 'Mehmet Demir',
    nationalId: '12345678903',
    phone: '+90 532 345 6789',
    walletNumber: 'WLT001236',
    balance: 3200,
    status: 'pending',
    createdAt: '2025-02-01'
  },
  {
    id: 4,
    name: 'Ayşe Şahin',
    nationalId: '12345678904',
    phone: '+90 532 456 7890',
    walletNumber: 'WLT001237',
    balance: 150,
    cardUid: 'NFC123458',
    status: 'active',
    createdAt: '2025-02-10'
  },
  {
    id: 5,
    name: 'Ali Kaya',
    nationalId: '12345678905',
    phone: '+90 532 567 8901',
    walletNumber: 'WLT001238',
    balance: 0,
    status: 'inactive',
    createdAt: '2025-02-15'
  }
]

function StudentsPage() {
  const [students, setStudents] = useState<Student[]>(studentsData)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive' | 'pending'>('all')
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)

  const handleAddStudent = (studentData: any) => {
    // Gerçek uygulamada API'ye gönderilecek ve wallet oluşturulacak
    const newId = Math.max(...students.map(s => s.id), 0) + 1
    const newStudent: Student = {
      id: newId,
      name: studentData.name,
      nationalId: studentData.nationalId,
      phone: studentData.phone,
      walletNumber: `WLT${String(newId).padStart(6, '0')}`,
      balance: 0,
      status: 'pending',
      createdAt: new Date().toISOString().split('T')[0] || new Date().toLocaleDateString('en-CA')
    }
    
    setStudents(prev => [...prev, newStudent])
    console.log('Yeni öğrenci eklendi:', newStudent)
    
    // TODO: Gerçek uygulamada burada:
    // 1. Backend API'ye öğrenci bilgileri gönderilecek
    // 2. Wallet API'den yeni cüzdan oluşturulacak
    // 3. Öğrenci kaydı veritabanına eklenecek
  }

  const filteredStudents = students.filter(student => {
    const matchesSearch = 
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.phone.includes(searchTerm) ||
      student.nationalId.includes(searchTerm)
    
    const matchesStatus = statusFilter === 'all' || student.status === statusFilter
    
    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800'
      case 'inactive':
        return 'bg-red-100 text-red-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active':
        return 'Aktif'
      case 'inactive':
        return 'Pasif'
      case 'pending':
        return 'Beklemede'
      default:
        return 'Bilinmiyor'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Öğrenciler</h1>
          <p className="text-gray-600 mt-2">Tüm öğrencileri görüntüle ve yönet</p>
        </div>
        <div className="flex space-x-3">
          <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
            <Download className="w-4 h-4 mr-2" />
            Dışa Aktar
          </button>
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="inline-flex items-center px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary-600"
          >
            <Plus className="w-4 h-4 mr-2" />
            Yeni Öğrenci
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <Users className="w-8 h-8 text-blue-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Toplam Öğrenci</p>
              <p className="text-2xl font-semibold text-gray-900">{students.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Aktif Öğrenci</p>
              <p className="text-2xl font-semibold text-gray-900">
                {students.filter(s => s.status === 'active').length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-yellow-500 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Beklemede</p>
              <p className="text-2xl font-semibold text-gray-900">
                {students.filter(s => s.status === 'pending').length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white text-sm font-medium">₺</span>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Toplam Bakiye</p>
              <p className="text-2xl font-semibold text-gray-900">
                {formatCurrency(students.reduce((sum, s) => sum + s.balance, 0))}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Öğrenci ara (isim, telefon, TC)..."
                className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="sm:w-48">
            <select
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
            >
              <option value="all">Tüm Durumlar</option>
              <option value="active">Aktif</option>
              <option value="inactive">Pasif</option>
              <option value="pending">Beklemede</option>
            </select>
          </div>
          <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
            <Filter className="w-4 h-4 mr-2" />
            Filtrele
          </button>
        </div>
      </div>

      {/* Students Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Öğrenci
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  İletişim
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Cüzdan
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Bakiye
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Durum
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Kayıt Tarihi
                </th>
                <th className="relative px-6 py-3">
                  <span className="sr-only">İşlemler</span>
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredStudents.map((student) => (
                <tr key={student.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{student.name}</div>
                      <div className="text-sm text-gray-500">TC: {student.nationalId}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{student.phone}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{student.walletNumber}</div>
                      {student.cardUid && (
                        <div className="text-sm text-gray-500">Kart: {student.cardUid}</div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {formatCurrency(student.balance)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(student.status)}`}>
                      {getStatusText(student.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {formatDate(student.createdAt)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button className="text-gray-400 hover:text-gray-500">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredStudents.length === 0 && (
          <div className="text-center py-12">
            <Users className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">Öğrenci bulunamadı</h3>
            <p className="mt-1 text-sm text-gray-500">
              Arama kriterlerinize uygun öğrenci bulunamadı.
            </p>
          </div>
        )}
      </div>

      {/* Add Student Modal */}
      <AddStudentModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSubmit={handleAddStudent}
      />
    </div>
  )
}

export default StudentsPage