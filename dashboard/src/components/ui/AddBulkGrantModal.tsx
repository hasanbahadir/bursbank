import { useState } from 'react'
import { X, Users, Upload, Download } from 'lucide-react'

interface AddBulkGrantModalProps {
  isOpen: boolean
  onClose: () => void
  onAddGrant: (grantData: any) => void
}

function AddBulkGrantModal({ isOpen, onClose, onAddGrant }: AddBulkGrantModalProps) {
  const [grantName, setGrantName] = useState('')
  const [grantType, setGrantType] = useState('scholarship')
  const [amountPerStudent, setAmountPerStudent] = useState('')
  const [description, setDescription] = useState('')
  const [distributionMethod, setDistributionMethod] = useState<'manual' | 'file' | 'criteria'>('manual')
  const [selectedStudents, setSelectedStudents] = useState<number[]>([])
  const [criteria, setCriteria] = useState({
    grade: '',
    class: '',
    minGPA: ''
  })

  // Örnek tüm öğrenciler (kartı olan)
  const allStudents = [
    { id: 1, name: 'Ahmet Yılmaz', class: '9-A', grade: 9, gpa: 3.8 },
    { id: 2, name: 'Fatma Kaya', class: '10-B', grade: 10, gpa: 3.5 },
    { id: 3, name: 'Mehmet Demir', class: '11-C', grade: 11, gpa: 3.2 },
    { id: 4, name: 'Zeynep Özkan', class: '12-A', grade: 12, gpa: 3.9 },
    { id: 5, name: 'Ali Veli', class: '9-A', grade: 9, gpa: 3.6 },
    { id: 6, name: 'Ayşe Yıldız', class: '10-B', grade: 10, gpa: 3.7 },
  ]

  const handleStudentToggle = (studentId: number) => {
    setSelectedStudents(prev => 
      prev.includes(studentId) 
        ? prev.filter(id => id !== studentId)
        : [...prev, studentId]
    )
  }

  const handleSelectAll = () => {
    setSelectedStudents(allStudents.map(s => s.id))
  }

  const handleDeselectAll = () => {
    setSelectedStudents([])
  }

  const getFilteredStudentsByCriteria = () => {
    return allStudents.filter(student => {
      const gradeMatch = !criteria.grade || student.grade.toString() === criteria.grade
      const classMatch = !criteria.class || student.class === criteria.class
      const gpaMatch = !criteria.minGPA || student.gpa >= parseFloat(criteria.minGPA)
      return gradeMatch && classMatch && gpaMatch
    })
  }

  const getSelectedStudentsCount = () => {
    if (distributionMethod === 'criteria') {
      return getFilteredStudentsByCriteria().length
    }
    return selectedStudents.length
  }

  const getTotalAmount = () => {
    const studentCount = getSelectedStudentsCount()
    const amount = parseFloat(amountPerStudent) || 0
    return studentCount * amount
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!grantName || !amountPerStudent || !description) {
      return
    }

    if (distributionMethod === 'manual' && selectedStudents.length === 0) {
      alert('Lütfen en az bir öğrenci seçin')
      return
    }

    const newGrant = {
      id: Date.now(),
      name: grantName,
      type: grantType,
      totalAmount: getTotalAmount(),
      studentCount: getSelectedStudentsCount(),
      amountPerStudent: parseFloat(amountPerStudent),
      status: 'pending' as const,
      createdDate: new Date().toISOString().split('T')[0],
      description: description
    }

    onAddGrant(newGrant)
    
    // Formu temizle
    setGrantName('')
    setGrantType('scholarship')
    setAmountPerStudent('')
    setDescription('')
    setDistributionMethod('manual')
    setSelectedStudents([])
    setCriteria({ grade: '', class: '', minGPA: '' })
    
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-10 mx-auto p-5 border w-full max-w-4xl bg-white rounded-lg shadow-lg">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b">
          <h3 className="text-lg font-medium text-gray-900 flex items-center gap-2">
            <Users className="w-5 h-5 text-green-600" />
            Toplu Burs Ekle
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Sol Kolon */}
            <div className="space-y-4">
              {/* Burs Adı */}
              <div>
                <label htmlFor="grantName" className="block text-sm font-medium text-gray-700 mb-1">
                  Burs Adı <span className="text-red-500">*</span>
                </label>
                <input
                  id="grantName"
                  type="text"
                  required
                  placeholder="Örn: Ekim Ayı Genel Burs Dağıtımı"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  value={grantName}
                  onChange={(e) => setGrantName(e.target.value)}
                />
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

              {/* Kişi Başı Tutar */}
              <div>
                <label htmlFor="amountPerStudent" className="block text-sm font-medium text-gray-700 mb-1">
                  Kişi Başı Tutar (₺) <span className="text-red-500">*</span>
                </label>
                <input
                  id="amountPerStudent"
                  type="number"
                  required
                  step="0.01"
                  min="1"
                  placeholder="0.00"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  value={amountPerStudent}
                  onChange={(e) => setAmountPerStudent(e.target.value)}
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
                  placeholder="Toplu burs açıklaması..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>
            </div>

            {/* Sağ Kolon */}
            <div className="space-y-4">
              {/* Dağıtım Yöntemi */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Dağıtım Yöntemi <span className="text-red-500">*</span>
                </label>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="distributionMethod"
                      value="manual"
                      checked={distributionMethod === 'manual'}
                      onChange={(e) => setDistributionMethod(e.target.value as any)}
                      className="h-4 w-4 text-primary focus:ring-primary"
                    />
                    <span className="ml-2 text-sm text-gray-700">Manuel Seçim</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="distributionMethod"
                      value="criteria"
                      checked={distributionMethod === 'criteria'}
                      onChange={(e) => setDistributionMethod(e.target.value as any)}
                      className="h-4 w-4 text-primary focus:ring-primary"
                    />
                    <span className="ml-2 text-sm text-gray-700">Kriterlere Göre</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="distributionMethod"
                      value="file"
                      checked={distributionMethod === 'file'}
                      onChange={(e) => setDistributionMethod(e.target.value as any)}
                      className="h-4 w-4 text-primary focus:ring-primary"
                    />
                    <span className="ml-2 text-sm text-gray-700">Dosya Yükleme</span>
                  </label>
                </div>
              </div>

              {/* Seçim Alanı */}
              {distributionMethod === 'manual' && (
                <div className="border border-gray-200 rounded-lg p-3">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="text-sm font-medium text-gray-700">Öğrenci Seçimi</h4>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={handleSelectAll}
                        className="text-xs text-primary hover:text-primary-700"
                      >
                        Tümünü Seç
                      </button>
                      <button
                        type="button"
                        onClick={handleDeselectAll}
                        className="text-xs text-gray-500 hover:text-gray-700"
                      >
                        Seçimi Temizle
                      </button>
                    </div>
                  </div>
                  <div className="max-h-40 overflow-y-auto space-y-1">
                    {allStudents.map(student => (
                      <label key={student.id} className="flex items-center">
                        <input
                          type="checkbox"
                          checked={selectedStudents.includes(student.id)}
                          onChange={() => handleStudentToggle(student.id)}
                          className="h-4 w-4 text-primary focus:ring-primary"
                        />
                        <span className="ml-2 text-sm text-gray-700">
                          {student.name} - {student.class}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {distributionMethod === 'criteria' && (
                <div className="border border-gray-200 rounded-lg p-3 space-y-3">
                  <h4 className="text-sm font-medium text-gray-700">Filtre Kriterleri</h4>
                  <div className="grid grid-cols-1 gap-2">
                    <select
                      className="px-2 py-1 border border-gray-300 rounded text-sm"
                      value={criteria.grade}
                      onChange={(e) => setCriteria(prev => ({ ...prev, grade: e.target.value }))}
                    >
                      <option value="">Tüm Sınıflar</option>
                      <option value="9">9. Sınıf</option>
                      <option value="10">10. Sınıf</option>
                      <option value="11">11. Sınıf</option>
                      <option value="12">12. Sınıf</option>
                    </select>
                    <input
                      type="number"
                      step="0.1"
                      placeholder="Min. Not Ortalaması"
                      className="px-2 py-1 border border-gray-300 rounded text-sm"
                      value={criteria.minGPA}
                      onChange={(e) => setCriteria(prev => ({ ...prev, minGPA: e.target.value }))}
                    />
                  </div>
                  <div className="text-xs text-gray-500">
                    Kriterlere uygun öğrenci sayısı: {getFilteredStudentsByCriteria().length}
                  </div>
                </div>
              )}

              {distributionMethod === 'file' && (
                <div className="border border-gray-200 rounded-lg p-3">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Dosya Yükleme</h4>
                  <div className="space-y-2">
                    <button
                      type="button"
                      className="w-full flex items-center justify-center gap-2 px-3 py-2 border-2 border-dashed border-gray-300 rounded-lg hover:border-gray-400 transition-colors"
                    >
                      <Upload className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600">Excel dosyası seçin</span>
                    </button>
                    <button
                      type="button"
                      className="w-full flex items-center justify-center gap-2 px-3 py-1 text-xs text-primary hover:text-primary-700"
                    >
                      <Download className="w-3 h-3" />
                      Şablon dosyasını indir
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Özet Bilgiler */}
          {(amountPerStudent && getSelectedStudentsCount() > 0) && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h4 className="text-sm font-medium text-green-900 mb-2">Dağıtım Özeti:</h4>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <span className="text-green-700">Öğrenci Sayısı:</span>
                  <p className="font-medium text-green-900">{getSelectedStudentsCount()}</p>
                </div>
                <div>
                  <span className="text-green-700">Kişi Başı Tutar:</span>
                  <p className="font-medium text-green-900">{amountPerStudent} ₺</p>
                </div>
                <div>
                  <span className="text-green-700">Toplam Tutar:</span>
                  <p className="font-medium text-green-900">{getTotalAmount().toLocaleString()} ₺</p>
                </div>
              </div>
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
              className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 transition-colors"
            >
              Toplu Burs Oluştur
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddBulkGrantModal