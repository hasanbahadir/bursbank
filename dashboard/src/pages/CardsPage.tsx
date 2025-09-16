import { useState } from 'react'
import { 
  CreditCard, 
  Plus, 
  Search, 
  Filter,
  MoreHorizontal,
  CheckCircle,
  XCircle,
  Clock,
  AlertCircle
} from 'lucide-react'
import AddCardModal from '../components/ui/AddCardModal'
import CardActionsDropdown from '../components/ui/CardActionsDropdown'

// Kart durumları
type CardStatus = 'active' | 'inactive' | 'blocked' | 'pending'

// Kart tipi
interface Card {
  id: number
  cardNumber: string
  studentId: number
  studentName: string
  status: CardStatus
  issuedDate: string
  lastUsed: string | null
  balance: number
  nfcId: string
}

// Örnek kart verileri
const mockCards: Card[] = [
  {
    id: 1,
    cardNumber: '****1234',
    studentId: 1,
    studentName: 'Ahmet Yılmaz',
    status: 'active',
    issuedDate: '2024-01-15',
    lastUsed: '2024-09-15',
    balance: 250.50,
    nfcId: 'NFC001234'
  },
  {
    id: 2,
    cardNumber: '****5678',
    studentId: 2,
    studentName: 'Fatma Kaya',
    status: 'active',
    issuedDate: '2024-02-10',
    lastUsed: '2024-09-14',
    balance: 180.75,
    nfcId: 'NFC005678'
  },
  {
    id: 3,
    cardNumber: '****9012',
    studentId: 3,
    studentName: 'Mehmet Demir',
    status: 'blocked',
    issuedDate: '2024-01-20',
    lastUsed: '2024-08-30',
    balance: 45.25,
    nfcId: 'NFC009012'
  },
  {
    id: 4,
    cardNumber: '****3456',
    studentId: 4,
    studentName: 'Zeynep Özkan',
    status: 'pending',
    issuedDate: '2024-09-10',
    lastUsed: null,
    balance: 0,
    nfcId: 'NFC003456'
  }
]

function CardsPage() {
  const [cards, setCards] = useState<Card[]>(mockCards)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<CardStatus | 'all'>('all')
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)

  // Yeni kart ekleme
  const handleAddCard = (newCard: Card) => {
    setCards(prev => [...prev, newCard])
  }

  // Kart işlemleri
  const handleViewDetails = (cardId: number) => {
    console.log('View details for card:', cardId)
    // Detay modalı açılacak
  }

  const handleEditCard = (cardId: number) => {
    console.log('Edit card:', cardId)
    // Düzenleme modalı açılacak
  }

  const handleBlockCard = (cardId: number) => {
    setCards(prev => prev.map(card => 
      card.id === cardId ? { ...card, status: 'blocked' as CardStatus } : card
    ))
  }

  const handleUnblockCard = (cardId: number) => {
    setCards(prev => prev.map(card => 
      card.id === cardId ? { ...card, status: 'active' as CardStatus } : card
    ))
  }

  const handleAddBalance = (cardId: number) => {
    console.log('Add balance to card:', cardId)
    // Bakiye ekleme modalı açılacak
  }

  const handleDeleteCard = (cardId: number) => {
    if (confirm('Bu kartı silmek istediğinizden emin misiniz?')) {
      setCards(prev => prev.filter(card => card.id !== cardId))
    }
  }

  // Kart durumu için renk ve ikon
  const getStatusColor = (status: CardStatus) => {
    switch (status) {
      case 'active':
        return 'text-green-600 bg-green-100'
      case 'inactive':
        return 'text-gray-600 bg-gray-100'
      case 'blocked':
        return 'text-red-600 bg-red-100'
      case 'pending':
        return 'text-yellow-600 bg-yellow-100'
      default:
        return 'text-gray-600 bg-gray-100'
    }
  }

  const getStatusIcon = (status: CardStatus) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="w-4 h-4" />
      case 'inactive':
        return <XCircle className="w-4 h-4" />
      case 'blocked':
        return <AlertCircle className="w-4 h-4" />
      case 'pending':
        return <Clock className="w-4 h-4" />
      default:
        return <XCircle className="w-4 h-4" />
    }
  }

  const getStatusText = (status: CardStatus) => {
    switch (status) {
      case 'active':
        return 'Aktif'
      case 'inactive':
        return 'Pasif'
      case 'blocked':
        return 'Blokeli'
      case 'pending':
        return 'Beklemede'
      default:
        return 'Bilinmiyor'
    }
  }

  // Filtreleme
  const filteredCards = cards.filter(card => {
    const matchesSearch = card.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         card.cardNumber.includes(searchTerm) ||
                         card.nfcId.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || card.status === statusFilter
    return matchesSearch && matchesStatus
  })

  // İstatistikler
  const stats = {
    total: cards.length,
    active: cards.filter(c => c.status === 'active').length,
    blocked: cards.filter(c => c.status === 'blocked').length,
    pending: cards.filter(c => c.status === 'pending').length,
    totalBalance: cards.reduce((sum, card) => sum + card.balance, 0)
  }

  return (
    <div className="space-y-6">
      {/* Başlık */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Kart Yönetimi</h1>
          <p className="text-gray-600 mt-1">NFC kartlarını yönetin ve takip edin</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="bg-primary text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-primary-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Yeni Kart
        </button>
      </div>

      {/* İstatistikler */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white p-6 rounded-lg border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Toplam Kart</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.total}</p>
            </div>
            <CreditCard className="w-8 h-8 text-gray-400" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Aktif Kart</p>
              <p className="text-2xl font-semibold text-green-600">{stats.active}</p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-400" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Blokeli Kart</p>
              <p className="text-2xl font-semibold text-red-600">{stats.blocked}</p>
            </div>
            <AlertCircle className="w-8 h-8 text-red-400" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Beklemede</p>
              <p className="text-2xl font-semibold text-yellow-600">{stats.pending}</p>
            </div>
            <Clock className="w-8 h-8 text-yellow-400" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Toplam Bakiye</p>
              <p className="text-2xl font-semibold text-primary">{stats.totalBalance.toFixed(2)} ₺</p>
            </div>
            <CreditCard className="w-8 h-8 text-primary" />
          </div>
        </div>
      </div>

      {/* Filtreler */}
      <div className="bg-white p-4 rounded-lg border">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Öğrenci adı, kart numarası veya NFC ID ile ara..."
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
                onChange={(e) => setStatusFilter(e.target.value as CardStatus | 'all')}
              >
                <option value="all">Tüm Durumlar</option>
                <option value="active">Aktif</option>
                <option value="inactive">Pasif</option>
                <option value="blocked">Blokeli</option>
                <option value="pending">Beklemede</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Kart Listesi */}
      <div className="bg-white rounded-lg border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Kart Bilgileri
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Öğrenci
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Durum
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Bakiye
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Veriliş Tarihi
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Son Kullanım
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  İşlemler
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredCards.map((card) => (
                <tr key={card.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="flex items-center">
                        <CreditCard className="w-5 h-5 text-gray-400 mr-2" />
                        <div>
                          <div className="text-sm font-medium text-gray-900">{card.cardNumber}</div>
                          <div className="text-xs text-gray-500">NFC: {card.nfcId}</div>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{card.studentName}</div>
                    <div className="text-xs text-gray-500">ID: {card.studentId}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium gap-1 ${getStatusColor(card.status)}`}>
                      {getStatusIcon(card.status)}
                      {getStatusText(card.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{card.balance.toFixed(2)} ₺</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(card.issuedDate).toLocaleDateString('tr-TR')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {card.lastUsed ? new Date(card.lastUsed).toLocaleDateString('tr-TR') : 'Hiç kullanılmamış'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <CardActionsDropdown
                      cardId={card.id}
                      cardStatus={card.status}
                      onViewDetails={handleViewDetails}
                      onEditCard={handleEditCard}
                      onBlockCard={handleBlockCard}
                      onUnblockCard={handleUnblockCard}
                      onAddBalance={handleAddBalance}
                      onDeleteCard={handleDeleteCard}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredCards.length === 0 && (
          <div className="text-center py-12">
            <CreditCard className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">Kart bulunamadı</h3>
            <p className="mt-1 text-sm text-gray-500">
              Arama kriterlerinize uygun kart bulunamadı.
            </p>
          </div>
        )}
      </div>

      {/* Add Card Modal */}
      <AddCardModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddCard={handleAddCard}
      />
    </div>
  )
}

export default CardsPage