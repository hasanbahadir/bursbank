import { Users, CreditCard, DollarSign, TrendingUp } from 'lucide-react'
import { formatCurrency } from '../utils/helpers'

interface StatCardProps {
  title: string
  value: string | number
  icon: React.ElementType
  trend?: {
    value: number
    isPositive: boolean
  }
  color?: 'blue' | 'green' | 'yellow' | 'red'
}

function StatCard({ title, value, icon: Icon, trend, color = 'blue' }: StatCardProps) {
  const colorClasses = {
    blue: 'bg-blue-500',
    green: 'bg-green-500', 
    yellow: 'bg-yellow-500',
    red: 'bg-red-500'
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-semibold text-gray-900 mt-2">{value}</p>
          {trend && (
            <div className="flex items-center mt-2">
              <TrendingUp 
                className={`w-4 h-4 ${trend.isPositive ? 'text-green-500' : 'text-red-500 rotate-180'}`} 
              />
              <span className={`text-sm ml-1 ${trend.isPositive ? 'text-green-600' : 'text-red-600'}`}>
                {trend.value}%
              </span>
              <span className="text-sm text-gray-500 ml-1">önceki aya göre</span>
            </div>
          )}
        </div>
        <div className={`w-12 h-12 ${colorClasses[color]} rounded-lg flex items-center justify-center`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
  )
}

function Dashboard() {
  // Örnek veriler - gerçek uygulamada API'den gelecek
  const stats = [
    {
      title: 'Toplam Öğrenci',
      value: '1,247',
      icon: Users,
      trend: { value: 12, isPositive: true },
      color: 'blue' as const
    },
    {
      title: 'Aktif Kartlar',
      value: '1,189',
      icon: CreditCard,
      trend: { value: 8, isPositive: true },
      color: 'green' as const
    },
    {
      title: 'Bu Ay Dağıtılan Burs',
      value: formatCurrency(2450000),
      icon: DollarSign,
      trend: { value: 23, isPositive: true },
      color: 'yellow' as const
    },
    {
      title: 'Ortalama Aylık Kullanım',
      value: formatCurrency(1850),
      icon: TrendingUp,
      trend: { value: 5, isPositive: false },
      color: 'red' as const
    }
  ]

  const recentTransactions = [
    { id: 1, student: 'Ahmet Yılmaz', amount: 2000, type: 'Burs Ödemesi', date: '2025-09-16' },
    { id: 2, student: 'Fatma Koç', amount: 1500, type: 'Ek Ödeme', date: '2025-09-16' },
    { id: 3, student: 'Mehmet Demir', amount: 2000, type: 'Burs Ödemesi', date: '2025-09-15' },
    { id: 4, student: 'Ayşe Şahin', amount: 500, type: 'Banka Çekim', date: '2025-09-15' },
    { id: 5, student: 'Ali Kaya', amount: 2000, type: 'Burs Ödemesi', date: '2025-09-14' },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">Yıldırım Belediyesi Burs Kartı Sistemi</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <StatCard
            key={index}
            title={stat.title}
            value={stat.value}
            icon={stat.icon}
            trend={stat.trend}
            color={stat.color}
          />
        ))}
      </div>

      {/* Recent Transactions */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Son İşlemler</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Öğrenci
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  İşlem Türü
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tutar
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tarih
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {recentTransactions.map((transaction) => (
                <tr key={transaction.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {transaction.student}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      transaction.type === 'Burs Ödemesi' 
                        ? 'bg-green-100 text-green-800'
                        : transaction.type === 'Banka Çekim'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {transaction.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatCurrency(transaction.amount)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(transaction.date).toLocaleDateString('tr-TR')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-3 border-t border-gray-200">
          <a href="/transactions" className="text-sm text-primary hover:text-primary-600">
            Tüm işlemleri görüntüle →
          </a>
        </div>
      </div>
    </div>
  )
}

export default Dashboard