# 📋 BursBank Projesi - TODO Listesi

**Proje:** Yıldırım Belediyesi Burs Kartı Sistemi  
**Güncelleme:** 16 Eylül 2025  
**Durum:** Planlama & Geliştirme Aşaması

---

## 🎯 Proje Özeti
Öğrencilere verilen bursların dijital cüzdan ve NFC kart sistemi üzerinden yönetilmesi için kapsamlı platform geliştirme projesi.

---

## 🚀 Faz 1: Altyapı & Backend Geliştirme ✅ TAMAMLANDI

### ✅ Proje Kurulumu
- [x] Repository yapısını oluştur (`backend/`, `mobile/`, `dashboard/`)
- [x] FastAPI backend proje iskeletini hazırla
- [x] SQLite veritabanı kurulumu
- [x] Docker & Docker Compose konfigürasyonu
- [x] .env.example dosyası hazırla
- [x] Git hooks ve linting araçları kurulumu

### 🔐 Kimlik Doğrulama & Güvenlik ✅ TAMAMLANDI
- [x] Wallet API OAuth2 entegrasyonu implementasyonu
- [x] JWT token yönetimi (access/refresh tokens)
- [ ] SMS OTP servisi entegrasyonu
- [ ] Rate limiting middleware implementasyonu
- [ ] API key rotation stratejisi
- [x] CORS ve güvenlik headers konfigürasyonu

### 🗄️ Veritabanı Tasarımı ✅ TAMAMLANDI
- [x] **students** tablosu oluştur
  - [x] Öğrenci temel bilgileri
  - [x] Wallet numarası mapping
  - [x] KYC durumu tracking
- [x] **student_cards** tablosu oluştur
  - [x] NFC kart UID - öğrenci eşleştirmesi
  - [x] Kart aktivasyon durumu
- [x] **transactions** tablosu oluştur
  - [x] İşlem kayıtları (burs, çekim, transfer)
  - [x] External transaction ID mapping
- [x] **otp_codes** tablosu oluştur
  - [x] SMS doğrulama kodları
  - [x] Expiry ve attempt tracking
- [ ] Database migration scriptleri (Alembic)
- [ ] Seed data hazırla (test öğrencileri)

### 🔌 Wallet API Entegrasyonu ✅ TAMAMLANDI
- [x] **Authentication Service**
  - [x] `/connect/token` endpoint wrapper
  - [x] Token cache ve refresh logic
- [x] **Account Management**
  - [x] Business account bilgileri çekme
  - [x] Account güncelleme işlemleri
- [x] **Wallet Operations**
  - [x] Öğrenci cüzdanı oluşturma (`CreateWalletForBusinessAccount`)
  - [x] Cüzdan bilgisi sorgulama (`Wallet/Info`)
  - [x] Cüzdan listeleme (`ListByFilter`)
- [x] **Transaction Services**
  - [x] Burs ödemesi (`BusinessToPersonalTransfer`)
  - [x] Banka transferi (`SendMoneyToBankAccount`)
  - [x] Anlık çekim (`WithdrawalToBankInstant`)
  - [x] İşlem geçmişi (`SummaryRecordByFilter`)
  - [x] Dekont oluşturma (`TransactionReceipt`)
- [x] Error handling ve retry mechanism
- [x] API response logging ve monitoring

---

## 📱 Faz 2: Mobil Uygulama Geliştirme 🚧 BAŞLANIYOR

### 🏗️ React Native Kurulum
- [ ] React Native proje oluştur
- [ ] Navigation yapısı kur (React Navigation)
- [ ] State management (Redux Toolkit veya Zustand)
- [ ] API client konfigürasyonu (Axios/React Query)
- [ ] Theme ve design system kurulumu

### 🔑 Giriş & Kimlik Doğrulama
- [ ] **NFC Giriş Implementasyonu**
  - [ ] Android NFC okuma (react-native-nfc-manager)
  - [ ] iOS CoreNFC entegrasyonu
  - [ ] Kart UID doğrulama endpoint
  - [ ] Biometric authentication ekle (isteğe bağlı)
- [ ] **SMS OTP Giriş**
  - [ ] Telefon numarası input validasyonu
  - [ ] OTP kod gönderme
  - [ ] OTP doğrulama ekranı
  - [ ] Resend OTP functionality
- [ ] Güvenli token storage (Keychain/Keystore)
- [ ] Auto-logout mechanism

### 💰 Ana Uygulama Özellikleri
- [ ] **Dashboard/Ana Sayfa**
  - [ ] Bakiye görüntüleme
  - [ ] Son işlemler listesi
  - [ ] Hızlı eylemler (çekim, işlem geçmişi)
- [ ] **Bakiye & Cüzdan Yönetimi**
  - [ ] Anlık bakiye sorgulama
  - [ ] Limit bilgileri görüntüleme
  - [ ] Currency formatting (TRY)
- [ ] **Para Çekme İşlemleri**
  - [ ] IBAN girişi ve validasyonu
  - [ ] Çekim miktarı belirleme
  - [ ] İşlem onay ekranı
  - [ ] İşlem durumu takibi
- [ ] **İşlem Geçmişi**
  - [ ] Filtreleme (tarih, tip, miktar)
  - [ ] Sayfalama (pagination)
  - [ ] İşlem detay görüntüleme
  - [ ] Export işlemleri (PDF paylaşım)
- [ ] **Dekont & Raporlar**
  - [ ] İşlem dekont görüntüleme
  - [ ] PDF export ve paylaşım
  - [ ] Aylık özet raporu

### 🎨 UI/UX & Kullanılabilirlik
- [ ] Modern, minimalist tasarım
- [ ] Dark/Light theme desteği
- [ ] Accessibility (a11y) özellikleri
- [ ] Offline mode (cached data)
- [ ] Push notification entegrasyonu
- [ ] Loading states ve error handling
- [ ] Form validasyonları

---

## 🖥️ Faz 3: Dashboard Geliştirme

### 🏗️ Dashboard Kurulum
- [ ] React + TypeScript proje kurulumu
- [ ] Tailwind CSS konfigürasyonu
- [ ] Component library seçimi (Headless UI, Radix)
- [ ] Table/Grid component (TanStack Table)
- [ ] Chart library entegrasyonu (Chart.js, Recharts)

### 👥 Kullanıcı & Öğrenci Yönetimi
- [ ] **Öğrenci Kaydı Modülü**
  - [ ] Öğrenci bilgileri formu
  - [ ] TC Kimlik doğrulama
  - [ ] Telefon numarası validasyonu
  - [ ] Cüzdan otomatik oluşturma
  - [ ] Toplu öğrenci kaydı (Excel upload)
- [ ] **Öğrenci Listesi & Arama**
  - [ ] Gelişmiş filtreleme
  - [ ] Sıralama ve sayfalama
  - [ ] Öğrenci detay görüntüleme
  - [ ] Durum güncelleme (aktif/pasif)

### 💳 Kart Yönetimi
- [ ] **NFC Kart Atama**
  - [ ] Web-based NFC reader entegrasyonu
  - [ ] Kart UID okuma interface
  - [ ] Öğrenci-kart eşleştirme
  - [ ] Toplu kart atama
- [ ] **Kart Durumu Yönetimi**
  - [ ] Aktif/pasif kart durumları
  - [ ] Kayıp kart bildirimi
  - [ ] Yeni kart atama (replacement)

### 💰 Burs Dağıtım Modülü
- [ ] **Bireysel Burs Ödemesi**
  - [ ] Öğrenci seçimi ve miktar girişi
  - [ ] İşlem önizleme
  - [ ] Onay ve ödeme akışı
- [ ] **Toplu Burs Dağıtımı**
  - [ ] Excel template hazırlama
  - [ ] Dosya upload ve validasyon
  - [ ] Batch processing
  - [ ] İşlem durumu tracking
- [ ] **Ödeme Takvimi**
  - [ ] Aylık ödeme planları
  - [ ] Otomatik ödeme scheduling
  - [ ] Reminder sistemi

### 📊 Raporlama & Analytics
- [ ] **İşlem Raporları**
  - [ ] Gelişmiş filtreleme (tarih, öğrenci, miktar)
  - [ ] Export seçenekleri (Excel, PDF)
  - [ ] Özet istatistikler
- [ ] **Financial Dashboard**
  - [ ] Toplam dağıtılan burs miktarı
  - [ ] Aylık/günlük işlem grafikleri
  - [ ] Öğrenci başına ortalama kullanım
- [ ] **System Analytics**
  - [ ] API kullanım istatistikleri
  - [ ] Error tracking ve logging
  - [ ] Performance monitoring

---

## 🔧 Faz 4: DevOps & Dağıtım

### 🐳 Containerization
- [ ] Backend Dockerfile optimizasyonu
- [ ] PostgreSQL container konfigürasyonu
- [ ] Docker Compose production setup
- [ ] Multi-stage build optimization

### 🚀 CI/CD Pipeline
- [ ] GitHub Actions workflow
- [ ] Automated testing pipeline
- [ ] Security scanning (SAST, dependency check)
- [ ] Automated deployment

### 🌐 Production Deployment
- [ ] **Domain Setup**
  - [ ] `api.belediyeburs.com` SSL sertifikası
  - [ ] `dashboard.belediyeburs.com` setup
- [ ] **Server Configuration**
  - [ ] Nginx reverse proxy
  - [ ] Gunicorn/Uvicorn production settings
  - [ ] Database connection pooling
- [ ] **Monitoring & Logging**
  - [ ] Application monitoring (Prometheus, Grafana)
  - [ ] Error tracking (Sentry)
  - [ ] Log aggregation (ELK Stack)

### 📱 Mobile App Distribution
- [ ] **Android**
  - [ ] Play Console hesap kurulumu
  - [ ] APK signing konfigürasyonu
  - [ ] Play Store metadata hazırlama
- [ ] **iOS**
  - [ ] Apple Developer hesabı
  - [ ] App Store Connect setup
  - [ ] TestFlight beta distribution

---

## 🧪 Faz 5: Test & Quality Assurance

### 🔍 Backend Testing
- [ ] Unit testler (pytest)
- [ ] Integration testler (API endpoints)
- [ ] Database test fixtures
- [ ] Wallet API mock testleri
- [ ] Load testing (Locust)

### 📱 Mobile Testing
- [ ] Unit tests (Jest)
- [ ] Component tests (React Native Testing Library)
- [ ] E2E tests (Detox)
- [ ] Device-specific testing (Android/iOS)
- [ ] Performance testing

### 🖥️ Dashboard Testing
- [ ] Unit tests (Jest, Vitest)
- [ ] Component tests (Testing Library)
- [ ] E2E tests (Playwright, Cypress)
- [ ] Accessibility testing
- [ ] Cross-browser testing

### 🔒 Security Testing
- [ ] Penetration testing
- [ ] API security audit
- [ ] NFC communication security
- [ ] Data encryption validation
- [ ] OWASP compliance check

---

## 📚 Faz 6: Dokümantasyon & Eğitim

### 📖 Teknik Dokümantasyon
- [ ] API documentation (OpenAPI/Swagger)
- [ ] Database schema documentation
- [ ] Deployment guide
- [ ] Troubleshooting guide

### 👥 Kullanıcı Dokümantasyonu
- [ ] Mobil uygulama kullanım kılavuzu
- [ ] Dashboard yönetici kılavuzu
- [ ] NFC kart kullanım rehberi
- [ ] FAQ ve sorun giderme

### 🎓 Eğitim Materyalleri
- [ ] Belediye personeli eğitim videoları
- [ ] Öğrenci orientasyon materyalleri
- [ ] Teknik ekip training

---

## ⚡ Kritik Öncelikler

### 🔥 Yüksek Öncelik (İlk Sprint) ✅ TAMAMLANDI
1. ✅ Backend API core yapısı
2. ✅ Wallet API entegrasyonu
3. ✅ Database schema ve migrations
4. ⏳ NFC kart okuma functionality (Faz 2)
5. ⏳ SMS OTP implementasyonu (Faz 2)

### 🎯 Orta Öncelik (İkinci Sprint)
1. Mobil uygulama temel özellikleri
2. Dashboard öğrenci yönetimi
3. Burs dağıtım modülü
4. İşlem geçmişi ve raporlama

### 📈 Düşük Öncelik (Üçüncü Sprint)
1. Advanced analytics
2. Bulk operations optimization
3. Performance enhancements
4. Additional security features

---

## 🚧 Teknik Borçlar & İyileştirmeler

- [ ] API response caching stratejisi
- [ ] Database indexing optimization
- [ ] Real-time notification sistemi
- [ ] Offline sync mechanism (mobil)
- [ ] Advanced fraud detection
- [ ] Multi-language support
- [ ] Advanced reporting dashboard
- [ ] Integration with accounting systems

---

## 📝 Notlar & Kararlar

### Teknoloji Kararları
- **Backend:** FastAPI (Python) - Hızlı geliştirme, async support
- **Database:** SQLite (Development) / PostgreSQL (Production) - ACID compliance, JSON support  
- **Mobile:** React Native - Cross-platform development
- **Frontend:** React + Tailwind - Modern, responsive UI

### Güvenlik Kararları
- Wallet API calls sadece backend üzerinden
- NFC + SMS OTP dual authentication
- JWT token rotation stratejisi
- API rate limiting implementation

### Business Logic Kararları
- ext_transaction_id UUID generation
- Decimal precision (12,2) for amounts
- Soft delete policy for student records
- Audit trail for all financial transactions

---

**Son Güncelleme:** 16 Eylül 2025  
**Durum:** Faz 1 ✅ Tamamlandı - Faz 2 🚧 Başlıyor (Mobil Uygulama)  
**Tamamlanan Ana Bileşenler:** Backend API + Wallet API Entegrasyonu + Error Handling  
**Sonraki Adım:** React Native + NFC + SMS OTP  
**Tahmini Tamamlanma:** 6-8 hafta (3 geliştirici)  
**Kritik Milestone:** 4 hafta (MVP tamamlanması)