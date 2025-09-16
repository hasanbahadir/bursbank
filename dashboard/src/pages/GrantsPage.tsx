import { useState } from 'react'
import { 
  DollarSign, 
  Users, 
  User, 
  Send, 
  Clock, 
  CheckCircle, 
  XCircle,
  Upload,
  Download,
  Filter,
  Search,
  Calendar
} from 'lucide-react'
import AddIndividualGrantModal from '../components/ui/AddIndividualGrantModal'
import AddBulkGrantModal from '../components/ui/AddBulkGrantModal'

// Burs türleri
type GrantType = 'scholarship' | 'food' | 'transport' | 'special'

// Burs durumları
type GrantStatus = 'pending' | 'completed' | 'failed'

// Bireysel burs dağıtımı tipi
interface IndividualGrant {
  id: number
  studentId: number
  studentName: string
  cardNumber: string
  amount: number
  type: GrantType
  description: string
  status: GrantStatus
  createdDate: string
  processedDate?: string
}

// Toplu burs dağıtımı tipi
interface BulkGrant {
  id: number
  name: string
  type: GrantType
  totalAmount: number
  studentCount: number
  amountPerStudent: number
  status: GrantStatus
  createdDate: string
  processedDate?: string
  description: string
}

// Örnek bireysel burs verileri
const mockIndividualGrants: IndividualGrant[] = [
  {
    id: 1,
    studentId: 1,
    studentName: 'Ahmet Yılmaz',
    cardNumber: '****1234',
    amount: 500,
    type: 'scholarship',
    description: 'Başarı bursu',
    status: 'completed',
    createdDate: '2024-09-15',
    processedDate: '2024-09-15'
  },
  {
    id: 2,
    studentId: 2,
    studentName: 'Fatma Kaya',
    cardNumber: '****5678',
    amount: 200,
    type: 'food',
    description: 'Yemek yardımı',
    status: 'pending',
    createdDate: '2024-09-16'
  }
]

// Örnek toplu burs verileri
const mockBulkGrants: BulkGrant[] = [
  {
    id: 1,
    name: 'Eylül Ayı Genel Burs Dağıtımı',
    type: 'scholarship',
    totalAmount: 50000,
    studentCount: 100,
    amountPerStudent: 500,
    status: 'completed',
    createdDate: '2024-09-01',
    processedDate: '2024-09-01',
    description: 'Aylık genel burs dağıtımı'
  },
  {
    id: 2,
    name: 'Özel İhtiyaç Desteği',
    type: 'special',
    totalAmount: 15000,
    studentCount: 30,
    amountPerStudent: 500,
    status: 'pending',
    createdDate: '2024-09-15',
    description: 'Özel durumda olan öğrenciler için destek'
  }
]

function GrantsPage() {
  const [activeTab, setActiveTab] = useState<'individual' | 'bulk'>('individual')
  const [individualGrants, setIndividualGrants] = useState<IndividualGrant[]>(mockIndividualGrants)
  const [bulkGrants, setBulkGrants] = useState<BulkGrant[]>(mockBulkGrants)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<GrantStatus | 'all'>('all')
  const [showIndividualModal, setShowIndividualModal] = useState(false)
  const [showBulkModal, setShowBulkModal] = useState(false)

  // Burs ekleme fonksiyonları
  const handleAddIndividualGrant = (newGrant: IndividualGrant) => {
    setIndividualGrants(prev => [...prev, newGrant])
  }

  const handleAddBulkGrant = (newGrant: BulkGrant) => {
    setBulkGrants(prev => [...prev, newGrant])
  }

  // Burs türü için renk ve text
  const getGrantTypeInfo = (type: GrantType) => {
    switch (type) {
      case 'scholarship':
        return { color: 'bg-blue-100 text-blue-800', text: 'Eğitim Bursu' }
      case 'food':
        return { color: 'bg-green-100 text-green-800', text: 'Yemek Yardımı' }
      case 'transport':
        return { color: 'bg-purple-100 text-purple-800', text: 'Ulaşım Yardımı' }
      case 'special':
        return { color: 'bg-orange-100 text-orange-800', text: 'Özel Destek' }
      default:
        return { color: 'bg-gray-100 text-gray-800', text: 'Bilinmiyor' }
    }
  }

  // Durum için renk ve ikon
  const getStatusInfo = (status: GrantStatus) => {
    switch (status) {
      case 'pending':
        return { color: 'text-yellow-600 bg-yellow-100', icon: Clock, text: 'Beklemede' }
      case 'completed':
        return { color: 'text-green-600 bg-green-100', icon: CheckCircle, text: 'Tamamlandı' }
      case 'failed':
        return { color: 'text-red-600 bg-red-100', icon: XCircle, text: 'Başarısız' }
      default:
        return { color: 'text-gray-600 bg-gray-100', icon: Clock, text: 'Bilinmiyor' }
    }
  }

  // Filtreleme
  const filteredIndividualGrants = individualGrants.filter(grant => {
    const matchesSearch = grant.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         grant.cardNumber.includes(searchTerm) ||
                         grant.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || grant.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const filteredBulkGrants = bulkGrants.filter(grant => {
    const matchesSearch = grant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         grant.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || grant.status === statusFilter
    return matchesSearch && matchesStatus
  })

  // İstatistikler
  const stats = {
    totalIndividual: individualGrants.length,
    pendingIndividual: individualGrants.filter(g => g.status === 'pending').length,
    completedIndividual: individualGrants.filter(g => g.status === 'completed').length,
    totalBulk: bulkGrants.length,
    pendingBulk: bulkGrants.filter(g => g.status === 'pending').length,
    completedBulk: bulkGrants.filter(g => g.status === 'completed').length,
    totalAmount: [...individualGrants, ...bulkGrants.map(b => ({ amount: b.totalAmount }))].reduce((sum, g) => sum + g.amount, 0)
  }

  return (
    <div className="space-y-6">
      {/* Başlık */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Burs Dağıtımı</h1>
          <p className="text-gray-600 mt-1">Bireysel ve toplu burs dağıtımlarını yönetin</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setShowIndividualModal(true)}
            className="bg-primary text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-primary-700 transition-colors"
          >
            <User className="w-4 h-4" />
            Bireysel Burs
          </button>
          <button 
            onClick={() => setShowBulkModal(true)}
            className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-green-700 transition-colors"
          >
            <Users className="w-4 h-4" />
            Toplu Burs
          </button>
        </div>
      </div>

      {/* İstatistikler */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-lg border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Toplam Bireysel</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.totalIndividual}</p>
            </div>
            <User className="w-8 h-8 text-gray-400" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Toplam Toplu</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.totalBulk}</p>
            </div>
            <Users className="w-8 h-8 text-gray-400" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Bekleyen İşlemler</p>
              <p className="text-2xl font-semibold text-yellow-600">{stats.pendingIndividual + stats.pendingBulk}</p>
            </div>
            <Clock className="w-8 h-8 text-yellow-400" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Toplam Tutar</p>
              <p className="text-2xl font-semibold text-primary">{stats.totalAmount.toLocaleString()} ₺</p>
            </div>
            <DollarSign className="w-8 h-8 text-primary" />
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white rounded-lg border">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex">
            <button
              onClick={() => setActiveTab('individual')}
              className={`py-4 px-6 border-b-2 font-medium text-sm ${
                activeTab === 'individual'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                Bireysel Burslar ({filteredIndividualGrants.length})
              </div>
            </button>
            <button
              onClick={() => setActiveTab('bulk')}
              className={`py-4 px-6 border-b-2 font-medium text-sm ${
                activeTab === 'bulk'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                Toplu Burslar ({filteredBulkGrants.length})
              </div>
            </button>
          </nav>
        </div>

        {/* Filtreler */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder={`${activeTab === 'individual' ? 'Öğrenci adı, kart numarası' : 'Burs adı'} ile ara...`}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="sm:w-48">
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <select
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent appearance-none"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as GrantStatus | 'all')}
                >
                  <option value="all">Tüm Durumlar</option>
                  <option value="pending">Beklemede</option>
                  <option value="completed">Tamamlandı</option>
                  <option value="failed">Başarısız</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          {activeTab === 'individual' ? (
            <IndividualGrantsTable grants={filteredIndividualGrants} getGrantTypeInfo={getGrantTypeInfo} getStatusInfo={getStatusInfo} />
          ) : (
            <BulkGrantsTable grants={filteredBulkGrants} getGrantTypeInfo={getGrantTypeInfo} getStatusInfo={getStatusInfo} />
          )}
        </div>
      </div>

      {/* Modals */}
      <AddIndividualGrantModal
        isOpen={showIndividualModal}
        onClose={() => setShowIndividualModal(false)}
        onAddGrant={handleAddIndividualGrant}
      />
      
      <AddBulkGrantModal
        isOpen={showBulkModal}
        onClose={() => setShowBulkModal(false)}
        onAddGrant={handleAddBulkGrant}
      />
    </div>
  )
}

// Bireysel Burslar Tablosu
function IndividualGrantsTable({ grants, getGrantTypeInfo, getStatusInfo }: any) {
  if (grants.length === 0) {
    return (
      <div className="text-center py-12">
        <DollarSign className="mx-auto h-12 w-12 text-gray-400" />
        <h3 className="mt-2 text-sm font-medium text-gray-900">Bireysel burs bulunamadı</h3>
        <p className="mt-1 text-sm text-gray-500">Arama kriterlerinize uygun bireysel burs bulunamadı.</p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Öğrenci</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kart</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tür</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tutar</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Durum</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tarih</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Açıklama</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {grants.map((grant: any) => {
            const typeInfo = getGrantTypeInfo(grant.type)
            const statusInfo = getStatusInfo(grant.status)
            const StatusIcon = statusInfo.icon

            return (
              <tr key={grant.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{grant.studentName}</div>
                  <div className="text-xs text-gray-500">ID: {grant.studentId}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{grant.cardNumber}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${typeInfo.color}`}>
                    {typeInfo.text}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{grant.amount} ₺</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium gap-1 ${statusInfo.color}`}>
                    <StatusIcon className="w-3 h-3" />
                    {statusInfo.text}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {new Date(grant.createdDate).toLocaleDateString('tr-TR')}
                </td>
                <td className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate">{grant.description}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

// Toplu Burslar Tablosu
function BulkGrantsTable({ grants, getGrantTypeInfo, getStatusInfo }: any) {
  if (grants.length === 0) {
    return (
      <div className="text-center py-12">
        <Users className="mx-auto h-12 w-12 text-gray-400" />
        <h3 className="mt-2 text-sm font-medium text-gray-900">Toplu burs bulunamadı</h3>
        <p className="mt-1 text-sm text-gray-500">Arama kriterlerinize uygun toplu burs bulunamadı.</p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Burs Adı</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tür</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Öğrenci Sayısı</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kişi Başı</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Toplam Tutar</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Durum</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tarih</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {grants.map((grant: any) => {
            const typeInfo = getGrantTypeInfo(grant.type)
            const statusInfo = getStatusInfo(grant.status)
            const StatusIcon = statusInfo.icon

            return (
              <tr key={grant.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="text-sm font-medium text-gray-900">{grant.name}</div>
                  <div className="text-xs text-gray-500">{grant.description}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${typeInfo.color}`}>
                    {typeInfo.text}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{grant.studentCount}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{grant.amountPerStudent} ₺</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{grant.totalAmount.toLocaleString()} ₺</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium gap-1 ${statusInfo.color}`}>
                    <StatusIcon className="w-3 h-3" />
                    {statusInfo.text}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {new Date(grant.createdDate).toLocaleDateString('tr-TR')}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export default GrantsPage