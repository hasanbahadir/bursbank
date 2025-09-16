import { useState, useRef, useEffect } from 'react'
import { 
  MoreHorizontal, 
  Edit3, 
  Lock, 
  Unlock, 
  Trash2, 
  Eye, 
  CreditCard,
  DollarSign
} from 'lucide-react'

interface CardActionsDropdownProps {
  cardId: number
  cardStatus: string
  onViewDetails: (cardId: number) => void
  onEditCard: (cardId: number) => void
  onBlockCard: (cardId: number) => void
  onUnblockCard: (cardId: number) => void
  onAddBalance: (cardId: number) => void
  onDeleteCard: (cardId: number) => void
}

function CardActionsDropdown({
  cardId,
  cardStatus,
  onViewDetails,
  onEditCard,
  onBlockCard,
  onUnblockCard,
  onAddBalance,
  onDeleteCard
}: CardActionsDropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const actions = [
    {
      label: 'Detayları Görüntüle',
      icon: Eye,
      onClick: () => onViewDetails(cardId),
      color: 'text-gray-700 hover:text-gray-900'
    },
    {
      label: 'Düzenle',
      icon: Edit3,
      onClick: () => onEditCard(cardId),
      color: 'text-blue-600 hover:text-blue-700'
    },
    {
      label: 'Bakiye Ekle',
      icon: DollarSign,
      onClick: () => onAddBalance(cardId),
      color: 'text-green-600 hover:text-green-700'
    },
    ...(cardStatus === 'blocked' ? [{
      label: 'Kartı Aktifleştir',
      icon: Unlock,
      onClick: () => onUnblockCard(cardId),
      color: 'text-green-600 hover:text-green-700'
    }] : [{
      label: 'Kartı Blokla',
      icon: Lock,
      onClick: () => onBlockCard(cardId),
      color: 'text-yellow-600 hover:text-yellow-700'
    }]),
    {
      label: 'Kartı Sil',
      icon: Trash2,
      onClick: () => onDeleteCard(cardId),
      color: 'text-red-600 hover:text-red-700'
    }
  ]

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="text-gray-400 hover:text-gray-500 p-1 rounded transition-colors"
      >
        <MoreHorizontal className="w-5 h-5" />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-10">
          {actions.map((action, index) => {
            const Icon = action.icon
            return (
              <button
                key={index}
                onClick={() => {
                  action.onClick()
                  setIsOpen(false)
                }}
                className={`w-full text-left px-4 py-2 text-sm flex items-center gap-3 hover:bg-gray-50 transition-colors ${action.color}`}
              >
                <Icon className="w-4 h-4" />
                {action.label}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default CardActionsDropdown