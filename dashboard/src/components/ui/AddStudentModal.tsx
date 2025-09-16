import { Fragment, useState } from 'react'
import { X, User, Phone, CreditCard, Hash } from 'lucide-react'

interface AddStudentModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (studentData: any) => void
}

function AddStudentModal({ isOpen, onClose, onSubmit }: AddStudentModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    nationalId: '',
    phone: '',
    email: '',
    address: '',
    birthDate: '',
    university: '',
    department: '',
    studentNumber: '',
    notes: ''
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Ad Soyad gereklidir'
    }

    if (!formData.nationalId.trim()) {
      newErrors.nationalId = 'TC Kimlik No gereklidir'
    } else if (formData.nationalId.length !== 11) {
      newErrors.nationalId = 'TC Kimlik No 11 haneli olmalıdır'
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Telefon numarası gereklidir'
    }

    if (!formData.university.trim()) {
      newErrors.university = 'Üniversite gereklidir'
    }

    if (!formData.department.trim()) {
      newErrors.department = 'Bölüm gereklidir'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (validateForm()) {
      onSubmit(formData)
      setFormData({
        name: '',
        nationalId: '',
        phone: '',
        email: '',
        address: '',
        birthDate: '',
        university: '',
        department: '',
        studentNumber: '',
        notes: ''
      })
      setErrors({})
      onClose()
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={onClose} />

        <div className="inline-block align-bottom bg-white rounded-lg px-4 pt-5 pb-4 text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl sm:w-full sm:p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg leading-6 font-medium text-gray-900">
              Yeni Öğrenci Ekle
            </h3>
            <button
              onClick={onClose}
              className="rounded-md text-gray-400 hover:text-gray-500 focus:outline-none"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {/* Ad Soyad */}
              <div className="sm:col-span-2">
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                  Ad Soyad *
                </label>
                <div className="mt-1 relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    name="name"
                    id="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`pl-10 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary ${
                      errors.name ? 'border-red-300' : ''
                    }`}
                    placeholder="Öğrencinin adı ve soyadı"
                  />
                </div>
                {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
              </div>

              {/* TC Kimlik No */}
              <div>
                <label htmlFor="nationalId" className="block text-sm font-medium text-gray-700">
                  TC Kimlik No *
                </label>
                <div className="mt-1 relative">
                  <Hash className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    name="nationalId"
                    id="nationalId"
                    value={formData.nationalId}
                    onChange={handleChange}
                    maxLength={11}
                    className={`pl-10 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary ${
                      errors.nationalId ? 'border-red-300' : ''
                    }`}
                    placeholder="12345678901"
                  />
                </div>
                {errors.nationalId && <p className="mt-1 text-sm text-red-600">{errors.nationalId}</p>}
              </div>

              {/* Telefon */}
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                  Telefon *
                </label>
                <div className="mt-1 relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="tel"
                    name="phone"
                    id="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`pl-10 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary ${
                      errors.phone ? 'border-red-300' : ''
                    }`}
                    placeholder="+90 532 123 4567"
                  />
                </div>
                {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                  E-posta
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
                  placeholder="ornek@email.com"
                />
              </div>

              {/* Doğum Tarihi */}
              <div>
                <label htmlFor="birthDate" className="block text-sm font-medium text-gray-700">
                  Doğum Tarihi
                </label>
                <input
                  type="date"
                  name="birthDate"
                  id="birthDate"
                  value={formData.birthDate}
                  onChange={handleChange}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
                />
              </div>

              {/* Üniversite */}
              <div>
                <label htmlFor="university" className="block text-sm font-medium text-gray-700">
                  Üniversite *
                </label>
                <select
                  name="university"
                  id="university"
                  value={formData.university}
                  onChange={handleChange}
                  className={`mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary ${
                    errors.university ? 'border-red-300' : ''
                  }`}
                >
                  <option value="">Üniversite seçin</option>
                  <option value="Uludağ Üniversitesi">Uludağ Üniversitesi</option>
                  <option value="Bursa Teknik Üniversitesi">Bursa Teknik Üniversitesi</option>
                  <option value="Muradiye Üniversitesi">Muradiye Üniversitesi</option>
                  <option value="Diğer">Diğer</option>
                </select>
                {errors.university && <p className="mt-1 text-sm text-red-600">{errors.university}</p>}
              </div>

              {/* Bölüm */}
              <div>
                <label htmlFor="department" className="block text-sm font-medium text-gray-700">
                  Bölüm *
                </label>
                <input
                  type="text"
                  name="department"
                  id="department"
                  value={formData.department}
                  onChange={handleChange}
                  className={`mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary ${
                    errors.department ? 'border-red-300' : ''
                  }`}
                  placeholder="Bilgisayar Mühendisliği"
                />
                {errors.department && <p className="mt-1 text-sm text-red-600">{errors.department}</p>}
              </div>

              {/* Öğrenci Numarası */}
              <div>
                <label htmlFor="studentNumber" className="block text-sm font-medium text-gray-700">
                  Öğrenci Numarası
                </label>
                <input
                  type="text"
                  name="studentNumber"
                  id="studentNumber"
                  value={formData.studentNumber}
                  onChange={handleChange}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
                  placeholder="20230001"
                />
              </div>

              {/* Adres */}
              <div className="sm:col-span-2">
                <label htmlFor="address" className="block text-sm font-medium text-gray-700">
                  Adres
                </label>
                <textarea
                  name="address"
                  id="address"
                  rows={3}
                  value={formData.address}
                  onChange={handleChange}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
                  placeholder="Tam adres bilgisi"
                />
              </div>

              {/* Notlar */}
              <div className="sm:col-span-2">
                <label htmlFor="notes" className="block text-sm font-medium text-gray-700">
                  Notlar
                </label>
                <textarea
                  name="notes"
                  id="notes"
                  rows={2}
                  value={formData.notes}
                  onChange={handleChange}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary"
                  placeholder="Ek bilgiler, özel notlar..."
                />
              </div>
            </div>

            <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
              >
                İptal
              </button>
              <button
                type="submit"
                className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
              >
                Öğrenci Ekle
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default AddStudentModal