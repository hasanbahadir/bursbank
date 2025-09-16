import { 
  X, 
  Home, 
  Users, 
  CreditCard, 
  DollarSign, 
  BarChart3, 
  Settings,
  LogOut
} from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { cn } from '../../utils/helpers'
import Logo from '../ui/Logo'

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

const navigationItems = [
  { 
    name: 'Dashboard', 
    href: '/', 
    icon: Home,
  },
  { 
    name: 'Öğrenciler', 
    href: '/students', 
    icon: Users,
  },
  { 
    name: 'Kart Yönetimi', 
    href: '/cards', 
    icon: CreditCard,
  },
  { 
    name: 'Burs Dağıtımı', 
    href: '/grants', 
    icon: DollarSign,
  },
  { 
    name: 'Raporlar', 
    href: '/reports', 
    icon: BarChart3,
  },
  { 
    name: 'Ayarlar', 
    href: '/settings', 
    icon: Settings,
  },
]

function Sidebar({ isOpen, onClose }: SidebarProps) {
  const location = useLocation()
  
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-gray-600 bg-opacity-75 lg:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <div className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200">
          <Logo size="small" />
          <button
            onClick={onClose}
            className="lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <nav className="mt-5 px-2">
          <div className="space-y-1">
            {navigationItems.map((item) => {
              const Icon = item.icon
              const isCurrentPage = location.pathname === item.href
              
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={cn(
                    isCurrentPage
                      ? 'bg-primary-50 border-r-4 border-primary text-primary-600'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900',
                    'group flex items-center px-3 py-2 text-sm font-medium rounded-l-lg transition-colors'
                  )}
                >
                  <Icon
                    className={cn(
                      isCurrentPage ? 'text-primary-500' : 'text-gray-400 group-hover:text-gray-500',
                      'mr-3 flex-shrink-0 h-5 w-5'
                    )}
                  />
                  {item.name}
                </Link>
              )
            })}
          </div>
        </nav>
        
        {/* User section */}
        <div className="absolute bottom-0 w-full p-4 border-t border-gray-200">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
              <span className="text-sm font-medium text-gray-700">YB</span>
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-700">Yönetici</p>
              <p className="text-xs text-gray-500">Yıldırım Belediyesi</p>
            </div>
          </div>
          <button className="mt-3 w-full flex items-center px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors">
            <LogOut className="w-4 h-4 mr-2" />
            Çıkış Yap
          </button>
        </div>
      </div>
    </>
  )
}

export default Sidebar