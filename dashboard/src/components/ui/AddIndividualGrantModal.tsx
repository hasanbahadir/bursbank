import { useState } from 'react'
import { X, DollarSign, Users } from 'lucide-react'

interface AddIndividualGrantModalProps {
  isOpen: boolean
  onClose: () => void
  onAddGrant: (grantData: any) => void
}

// Örnek öğrenci verileri (kartı olan öğrenciler)
const mockStudentsWithCards = [
  { id: 1, name: 'Ahmet Yılmaz', class: '9-A', cardNumber: '****1234', balance: 250.50 },
  { id: 2, name: 'Fatma Kaya', class: '10-B', cardNumber: '****5678', balance: 180.75 },
  { id: 3, name: 'Mehmet Demir', class: '11-C', cardNumber: '****9012', balance: 45.25 },
  { id: 4, name: 'Zeynep Özkan', class: '12-A', cardNumber: '****3456', balance: 320.00 },
]

function AddIndividualGrantModal({ isOpen, onClose, onAddGrant }: AddIndividualGrantModalProps) {
  const [selectedStudent, setSelectedStudent] = useState('')
  const [amount, setAmount] = useState('')
  const [grantType, setGrantType] = useState('scholarship')
  const [description, setDescription] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!selectedStudent || !amount || !description) {
      return
    }

    const student = mockStudentsWithCards.find(s => s.id.toString() === selectedStudent)
    if (!student) return

    const newGrant = {
      id: Date.now(), // Gerçek uygulamada backend'den gelecek
      studentId: student.id,
      studentName: student.name,
      cardNumber: student.cardNumber,
      amount: parseFloat(amount),
      type: grantType,
      description: description,
      status: 'pending' as const,
      createdDate: new Date().toISOString().split('T')[0]
    }

    onAddGrant(newGrant)
    
    // Formu temizle
    setSelectedStudent('')
    setAmount('')
    setGrantType('scholarship')
    setDescription('')
    
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-20 mx-auto p-5 border w-full max-w-md bg-white rounded-lg shadow-lg">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b">
          <h3 className="text-lg font-medium text-gray-900 flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-primary" />
            Bireysel Burs Ekle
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
                {mockStudentsWithCards.map((student) => (
                  <option key={student.id} value={student.id.toString()}>
                    {student.name} - {student.class} (Bakiye: {student.balance} ₺)
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Burs Türü */}
          <div>
            <label htmlFor="grantType" className="block text-sm font-medium text-gray-700 mb-1">
              Burs Türü <span className="text-red-500">*</span>
            </label>
            <select
              id="grantType"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              value={grantType}
              onChange={(e) => setGrantType(e.target.value)}
            >
              <option value="scholarship">Eğitim Bursu</option>
              <option value="food">Yemek Yardımı</option>
              <option value="transport">Ulaşım Yardımı</option>
              <option value="special">Özel Destek</option>
            </select>
          </div>

          {/* Tutar */}
          <div>
            <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-1">
              Tutar (₺) <span className="text-red-500">*</span>
            </label>
            <input
              id="amount"
              type="number"
              required
              step="0.01"
              min="1"
              placeholder="0.00"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>

          {/* Açıklama */}
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
              Açıklama <span className="text-red-500">*</span>
            </label>
            <textarea
              id="description"
              required
              rows={3}
              placeholder="Burs açıklaması..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {/* Seçilen öğrenci bilgisi */}
          {selectedStudent && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              {(() => {
                const student = mockStudentsWithCards.find(s => s.id.toString() === selectedStudent)
                return student ? (
                  <div className="text-sm">
                    <p className="font-medium text-blue-900">Seçilen Öğrenci:</p>
                    <p className="text-blue-700">{student.name} - {student.class}</p>
                    <p className="text-blue-600">Kart: {student.cardNumber}</p>
                    <p className="text-blue-600">Mevcut Bakiye: {student.balance} ₺</p>
                  </div>
                ) : null
              })()}
            </div>
          )}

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
              Burs Ekle
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddIndividualGrantModal