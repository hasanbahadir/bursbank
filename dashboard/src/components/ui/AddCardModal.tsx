import { useState } from 'react'
import { X, CreditCard, Users } from 'lucide-react'

interface AddCardModalProps {
  isOpen: boolean
  onClose: () => void
  onAddCard: (cardData: any) => void
}

// Örnek öğrenci verileri (normalde API'den gelecek)
const mockStudents = [
  { id: 5, name: 'Ali Veli', class: '9-A', hasCard: false },
  { id: 6, name: 'Ayşe Yıldız', class: '10-B', hasCard: false },
  { id: 7, name: 'Mustafa Aslan', class: '11-C', hasCard: false },
  { id: 8, name: 'Seda Kara', class: '12-A', hasCard: false },
]

function AddCardModal({ isOpen, onClose, onAddCard }: AddCardModalProps) {
  const [selectedStudent, setSelectedStudent] = useState('')
  const [cardNumber, setCardNumber] = useState('')
  const [nfcId, setNfcId] = useState('')
  const [initialBalance, setInitialBalance] = useState('0')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!selectedStudent || !cardNumber || !nfcId) {
      return
    }

    const student = mockStudents.find(s => s.id.toString() === selectedStudent)
    if (!student) return

    const newCard = {
      id: Date.now(), // Gerçek uygulamada backend'den gelecek
      cardNumber: `****${cardNumber.slice(-4)}`,
      studentId: student.id,
      studentName: student.name,
      status: 'pending' as const,
      issuedDate: new Date().toISOString().split('T')[0],
      lastUsed: null,
      balance: parseFloat(initialBalance) || 0,
      nfcId: nfcId
    }

    onAddCard(newCard)
    
    // Formu temizle
    setSelectedStudent('')
    setCardNumber('')
    setNfcId('')
    setInitialBalance('0')
    
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-20 mx-auto p-5 border w-full max-w-md bg-white rounded-lg shadow-lg">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b">
          <h3 className="text-lg font-medium text-gray-900 flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-primary" />
            Yeni Kart Ekle
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          {/* Öğrenci Seçimi */}
          <div>
            <label htmlFor="student" className="block text-sm font-medium text-gray-700 mb-1">
              Öğrenci Seç <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <select
                id="student"
                required
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                value={selectedStudent}
                onChange={(e) => setSelectedStudent(e.target.value)}
              >
                <option value="">Öğrenci seçiniz...</option>
                {mockStudents.filter(s => !s.hasCard).map((student) => (
                  <option key={student.id} value={student.id.toString()}>
                    {student.name} - {student.class}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Kart Numarası */}
          <div>
            <label htmlFor="cardNumber" className="block text-sm font-medium text-gray-700 mb-1">
              Kart Numarası <span className="text-red-500">*</span>
            </label>
            <input
              id="cardNumber"
              type="text"
              required
              placeholder="1234567890123456"
              maxLength={16}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, ''))}
            />
          </div>

          {/* NFC ID */}
          <div>
            <label htmlFor="nfcId" className="block text-sm font-medium text-gray-700 mb-1">
              NFC ID <span className="text-red-500">*</span>
            </label>
            <input
              id="nfcId"
              type="text"
              required
              placeholder="NFC123456"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              value={nfcId}
              onChange={(e) => setNfcId(e.target.value.toUpperCase())}
            />
          </div>

          {/* Başlangıç Bakiyesi */}
          <div>
            <label htmlFor="balance" className="block text-sm font-medium text-gray-700 mb-1">
              Başlangıç Bakiyesi (₺)
            </label>
            <input
              id="balance"
              type="number"
              step="0.01"
              min="0"
              placeholder="0.00"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              value={initialBalance}
              onChange={(e) => setInitialBalance(e.target.value)}
            />
          </div>

          {/* Modal Footer */}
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
              Kart Ekle
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddCardModal