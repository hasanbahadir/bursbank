import { useState, useEffect } from 'react'
import { 
  BarChart3, 
  TrendingUp, 
  Calendar, 
  Download, 
  Filter,
  DollarSign,
  Users,
  CreditCard,
  FileText,
  Eye,
  RefreshCw
} from 'lucide-react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js'
import { Bar, Line, Doughnut } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
)

// Rapor türleri
type ReportType = 'financial' | 'students' | 'cards' | 'grants'

// Zaman aralığı türleri
type TimeRange = '7d' | '30d' | '90d' | '12m' | 'custom'

// Örnek veriler
const mockReportData = {
  financialStats: {
    totalDistributed: 125000,
    totalBalance: 45000,
    avgMonthlyDistribution: 20833,
    studentCount: 250,
    activeCards: 230,
    thisMonthDistribution: 28000,
    lastMonthDistribution: 22000,
    growthRate: 27.3
  },
  monthlyDistribution: [
    { month: 'Ocak', amount: 18000 },
    { month: 'Şubat', amount: 22000 },
    { month: 'Mart', amount: 19500 },
    { month: 'Nisan', amount: 24000 },
    { month: 'Mayıs', amount: 21000 },
    { month: 'Haziran', amount: 26000 },
    { month: 'Temmuz', amount: 23500 },
    { month: 'Ağustos', amount: 25000 },
    { month: 'Eylül', amount: 28000 }
  ],
  grantsByType: [
    { type: 'Eğitim Bursu', amount: 65000, count: 130, color: '#3b82f6' },
    { type: 'Yemek Yardımı', amount: 35000, count: 175, color: '#10b981' },
    { type: 'Ulaşım Yardımı', amount: 18000, count: 90, color: '#8b5cf6' },
    { type: 'Özel Destek', amount: 7000, count: 25, color: '#f59e0b' }
  ],
  dailyTransactions: [
    { date: '09-10', amount: 1200, count: 24 },
    { date: '09-11', amount: 1850, count: 37 },
    { date: '09-12', amount: 2100, count: 42 },
    { date: '09-13', amount: 1650, count: 33 },
    { date: '09-14', amount: 1950, count: 39 },
    { date: '09-15', amount: 2300, count: 46 },
    { date: '09-16', amount: 2050, count: 41 }
  ],
  topStudents: [
    { name: 'Ahmet Yılmaz', totalReceived: 2500, lastGrant: '2024-09-15' },
    { name: 'Fatma Kaya', totalReceived: 2200, lastGrant: '2024-09-14' },
    { name: 'Mehmet Demir', totalReceived: 2100, lastGrant: '2024-09-13' },
    { name: 'Zeynep Özkan', totalReceived: 1950, lastGrant: '2024-09-12' },
    { name: 'Ali Veli', totalReceived: 1800, lastGrant: '2024-09-11' }
  ]
}

function ReportsPage() {
  const [activeTab, setActiveTab] = useState<ReportType>('financial')
  const [timeRange, setTimeRange] = useState<TimeRange>('30d')
  const [customDateRange, setCustomDateRange] = useState({
    startDate: '',
    endDate: ''
  })
  const [isLoading, setIsLoading] = useState(false)

  // Grafik verileri
  const monthlyChartData = {
    labels: mockReportData.monthlyDistribution.map(item => item.month),
    datasets: [
      {
        label: 'Aylık Dağıtım (₺)',
        data: mockReportData.monthlyDistribution.map(item => item.amount),
        backgroundColor: 'rgba(59, 130, 246, 0.5)',
        borderColor: 'rgba(59, 130, 246, 1)',
        borderWidth: 2
      }
    ]
  }

  const grantTypeChartData = {
    labels: mockReportData.grantsByType.map(item => item.type),
    datasets: [
      {
        data: mockReportData.grantsByType.map(item => item.amount),
        backgroundColor: mockReportData.grantsByType.map(item => item.color),
        borderWidth: 2,
        borderColor: '#ffffff'
      }
    ]
  }

  const dailyTransactionsData = {
    labels: mockReportData.dailyTransactions.map(item => item.date),
    datasets: [
      {
        label: 'Günlük Tutar (₺)',
        data: mockReportData.dailyTransactions.map(item => item.amount),
        borderColor: 'rgba(16, 185, 129, 1)',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        fill: true,
        tension: 0.4
      }
    ]
  }

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  }

  const handleRefreshData = () => {
    setIsLoading(true)
    // Simulated API call
    setTimeout(() => {
      setIsLoading(false)
    }, 1000)
  }

  const handleExportReport = () => {
    // Export functionality
    console.log('Exporting report...', { activeTab, timeRange })
  }

  const getTimeRangeText = () => {
    switch (timeRange) {
      case '7d': return 'Son 7 Gün'
      case '30d': return 'Son 30 Gün'
      case '90d': return 'Son 3 Ay'
      case '12m': return 'Son 12 Ay'
      case 'custom': return 'Özel Tarih'
      default: return 'Son 30 Gün'
    }
  }

  return (
    <div className="space-y-6">
      {/* Başlık ve Kontroller */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Raporlar ve Analytics</h1>
          <p className="text-gray-600 mt-1">Sistem performansını ve istatistikleri inceleyin</p>
        </div>
        
        <div className="flex flex-wrap gap-3">
          {/* Zaman Aralığı Seçici */}
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-gray-400" />
            <select
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value as TimeRange)}
            >
              <option value="7d">Son 7 Gün</option>
              <option value="30d">Son 30 Gün</option>
              <option value="90d">Son 3 Ay</option>
              <option value="12m">Son 12 Ay</option>
              <option value="custom">Özel Tarih</option>
            </select>
          </div>

          {/* Yenile */}
          <button
            onClick={handleRefreshData}
            disabled={isLoading}
            className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            Yenile
          </button>

          {/* Export */}
          <button
            onClick={handleExportReport}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      {/* Özel Tarih Aralığı */}
      {timeRange === 'custom' && (
        <div className="bg-white p-4 rounded-lg border">
          <div className="flex gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Başlangıç Tarihi</label>
              <input
                type="date"
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                value={customDateRange.startDate}
                onChange={(e) => setCustomDateRange(prev => ({ ...prev, startDate: e.target.value }))}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Bitiş Tarihi</label>
              <input
                type="date"
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                value={customDateRange.endDate}
                onChange={(e) => setCustomDateRange(prev => ({ ...prev, endDate: e.target.value }))}
              />
            </div>
            <div className="flex items-end">
              <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-700 transition-colors">
                Uygula
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tab Navigation */}
      <div className="bg-white rounded-lg border">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex">
            <button
              onClick={() => setActiveTab('financial')}
              className={`py-4 px-6 border-b-2 font-medium text-sm ${
                activeTab === 'financial'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-2">
                <DollarSign className="w-4 h-4" />
                Finansal Raporlar
              </div>
            </button>
            <button
              onClick={() => setActiveTab('students')}
              className={`py-4 px-6 border-b-2 font-medium text-sm ${
                activeTab === 'students'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                Öğrenci Analizi
              </div>
            </button>
            <button
              onClick={() => setActiveTab('cards')}
              className={`py-4 px-6 border-b-2 font-medium text-sm ${
                activeTab === 'cards'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-2">
                <CreditCard className="w-4 h-4" />
                Kart Kullanımı
              </div>
            </button>
            <button
              onClick={() => setActiveTab('grants')}
              className={`py-4 px-6 border-b-2 font-medium text-sm ${
                activeTab === 'grants'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4" />
                Burs Analizi
              </div>
            </button>
          </nav>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {activeTab === 'financial' && <FinancialReports data={mockReportData} chartData={{ monthlyChartData, dailyTransactionsData }} chartOptions={chartOptions} />}
          {activeTab === 'students' && <StudentAnalysis data={mockReportData} />}
          {activeTab === 'cards' && <CardUsageReports data={mockReportData} />}
          {activeTab === 'grants' && <GrantAnalysis data={mockReportData} chartData={grantTypeChartData} />}
        </div>
      </div>
    </div>
  )
}

// Finansal Raporlar Komponenti
function FinancialReports({ data, chartData, chartOptions }: any) {
  return (
    <div className="space-y-6">
      {/* Finansal Özet */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 rounded-lg text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm">Toplam Dağıtım</p>
              <p className="text-2xl font-bold">{data.financialStats.totalDistributed.toLocaleString()} ₺</p>
            </div>
            <TrendingUp className="w-8 h-8 text-blue-200" />
          </div>
        </div>
        <div className="bg-gradient-to-r from-green-500 to-green-600 p-6 rounded-lg text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm">Bu Ay Dağıtım</p>
              <p className="text-2xl font-bold">{data.financialStats.thisMonthDistribution.toLocaleString()} ₺</p>
              <p className="text-green-100 text-xs">+{data.financialStats.growthRate}% önceki aya göre</p>
            </div>
            <DollarSign className="w-8 h-8 text-green-200" />
          </div>
        </div>
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-6 rounded-lg text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm">Toplam Bakiye</p>
              <p className="text-2xl font-bold">{data.financialStats.totalBalance.toLocaleString()} ₺</p>
            </div>
            <CreditCard className="w-8 h-8 text-purple-200" />
          </div>
        </div>
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-6 rounded-lg text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-100 text-sm">Aylık Ortalama</p>
              <p className="text-2xl font-bold">{data.financialStats.avgMonthlyDistribution.toLocaleString()} ₺</p>
            </div>
            <BarChart3 className="w-8 h-8 text-orange-200" />
          </div>
        </div>
      </div>

      {/* Grafikler */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border rounded-lg p-4">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Aylık Dağıtım Trendi</h3>
          <Bar data={chartData.monthlyChartData} options={chartOptions} />
        </div>
        <div className="bg-white border rounded-lg p-4">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Günlük İşlemler</h3>
          <Line data={chartData.dailyTransactionsData} options={chartOptions} />
        </div>
      </div>
    </div>
  )
}

// Öğrenci Analizi Komponenti
function StudentAnalysis({ data }: any) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* En Çok Yardım Alan Öğrenciler */}
        <div className="bg-white border rounded-lg p-4">
          <h3 className="text-lg font-medium text-gray-900 mb-4">En Çok Yardım Alan Öğrenciler</h3>
          <div className="space-y-3">
            {data.topStudents.map((student: any, index: number) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{student.name}</p>
                  <p className="text-sm text-gray-500">Son: {new Date(student.lastGrant).toLocaleDateString('tr-TR')}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-primary">{student.totalReceived} ₺</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Öğrenci İstatistikleri */}
        <div className="bg-white border rounded-lg p-4">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Öğrenci İstatistikleri</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
              <span className="text-gray-700">Toplam Öğrenci</span>
              <span className="font-semibold text-blue-600">{data.financialStats.studentCount}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
              <span className="text-gray-700">Aktif Kart Sahibi</span>
              <span className="font-semibold text-green-600">{data.financialStats.activeCards}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
              <span className="text-gray-700">Burs Alan Öğrenci</span>
              <span className="font-semibold text-purple-600">185</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-orange-50 rounded-lg">
              <span className="text-gray-700">Ortalama Burs</span>
              <span className="font-semibold text-orange-600">675 ₺</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Kart Kullanım Raporları
function CardUsageReports({ data }: any) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border rounded-lg p-4">
          <h4 className="text-sm font-medium text-gray-500 mb-2">Aktif Kartlar</h4>
          <p className="text-2xl font-bold text-green-600">{data.financialStats.activeCards}</p>
        </div>
        <div className="bg-white border rounded-lg p-4">
          <h4 className="text-sm font-medium text-gray-500 mb-2">Günlük Ortalama İşlem</h4>
          <p className="text-2xl font-bold text-blue-600">42</p>
        </div>
        <div className="bg-white border rounded-lg p-4">
          <h4 className="text-sm font-medium text-gray-500 mb-2">En Aktif Saat</h4>
          <p className="text-2xl font-bold text-purple-600">12:00-13:00</p>
        </div>
      </div>
      
      <div className="bg-white border rounded-lg p-4">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Kart Kullanım Detayları</h3>
        <p className="text-gray-500">Kart kullanım raporları ve analiz grafikleri buraya gelecek.</p>
      </div>
    </div>
  )
}

// Burs Analizi
function GrantAnalysis({ data, chartData }: any) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Burs Türlerine Göre Dağılım */}
        <div className="bg-white border rounded-lg p-4">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Burs Türlerine Göre Dağılım</h3>
          <div className="h-64">
            <Doughnut data={chartData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </div>

        {/* Burs İstatistikleri */}
        <div className="bg-white border rounded-lg p-4">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Burs Türü Detayları</h3>
          <div className="space-y-3">
            {data.grantsByType.map((grant: any, index: number) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full" style={{ backgroundColor: grant.color }}></div>
                  <div>
                    <p className="font-medium text-gray-900">{grant.type}</p>
                    <p className="text-sm text-gray-500">{grant.count} öğrenci</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">{grant.amount.toLocaleString()} ₺</p>
                  <p className="text-sm text-gray-500">{(grant.amount / grant.count).toFixed(0)} ₺/kişi</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ReportsPage