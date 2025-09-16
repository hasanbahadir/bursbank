Harika 👍 Senin senaryona göre (Belediye burs kartı + Wallet API + NFC + SMS login + Dashboard) kapsamlı bir **README.md** dokümanı çıkarttım. Profesyonel bir şekilde proje repo’suna koyabilirsin.

---

# 🎓 Yıldırım Belediyesi Burs Kartı Sistemi

Bu proje, **Yıldırım Belediyesi** tarafından öğrencilere verilen bursların **dijital cüzdan ve kart sistemi** üzerinden yönetilmesini sağlar.
Sistem; **mobil uygulama** (öğrenciler için) ve **dashboard** (belediye görevlileri için) olmak üzere iki ana bileşenden oluşur.

---

## 🚀 Özellikler

### 🎯 Mobil Uygulama (Öğrenci)

* NFC kart ile hızlı giriş
* SMS OTP ile alternatif giriş
* Cüzdan bakiyesi görüntüleme
* Burs ödemelerini anlık takip
* Banka hesabına para çekme (IBAN)
* İşlem geçmişini görüntüleme
* Dekont oluşturma (PDF/JSON)

### 🖥️ Dashboard (Belediye)

* Öğrenci kaydı ve cüzdan oluşturma
* Öğrenciye NFC kart atama
* Aylık burs dağıtımını toplu veya bireysel yapma
* İşlem geçmişi, rapor ve dekont görüntüleme
* Limit ve işlem kontrolleri
* Rapor export (Excel / PDF)

---

## 🏗️ Mimari

```mermaid
flowchart TD
    A[Dashboard] -->|Öğrenci Kaydı| B[Backend API]
    B -->|Create Wallet| C[Wallet API]
    B -->|Kart UID + Wallet No| D[DB]

    E[Mobil Uygulama] -->|NFC Okuma veya SMS OTP| B
    B -->|Doğrulama| D
    B -->|Wallet/Info| C
    C -->|Bakiye, İşlemler| E
    B -->|BusinessToPersonalTransfer| C
    C -->|Burs Ödeme Tamam| A
```

---

## 🔑 Kullanılan Wallet API Servisleri

* **Authentication**

  * `/connect/token` → Access token alma

* **Wallet**

  * `/v1/Wallet/CreateWalletForBusinessAccount` → Öğrenci cüzdanı açma
  * `/v1/Wallet/Info` → Cüzdan bakiyesi sorgulama
  * `/v1/Wallet/ListByFilter` → Öğrenci cüzdanlarını listeleme

* **Transaction**

  * `/v1/Transaction/BusinessToPersonalTransfer` → Belediye → Öğrenci burs ödemesi
  * `/v1/Transaction/SendMoneyToBankAccount` → Öğrencinin bankaya para çekmesi
  * `/v1/Transaction/WithdrawalToBankInstant` → IBAN’a anlık çekim
  * `/v1/TransactionData/SummaryRecordByFilter` → İşlem geçmişi
  * `/v1/TransactionData/TransactionReceipt` → Dekont oluşturma

---

## 📱 Mobil Uygulama Giriş Senaryosu

### 1. NFC ile Giriş

* Öğrenci kartını telefonuna okutur.
* Uygulama `card_uid` bilgisini backend’e yollar.
* Backend, DB’den wallet\_number bulur → Wallet API’den bakiye çeker → öğrenci giriş yapar.

### 2. SMS OTP ile Giriş

* Öğrenci telefon numarasını girer.
* Backend OTP kodu üretir → SMS gönderir.
* Öğrenci OTP doğrular → wallet\_number eşleştirilir → giriş yapılır.

---

## 🗄️ Veritabanı Şeması (Örnek)

```sql
-- Öğrenciler
CREATE TABLE students (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    wallet_number VARCHAR(50) UNIQUE NOT NULL,
    national_id VARCHAR(11) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Kart Atamaları
CREATE TABLE student_cards (
    id SERIAL PRIMARY KEY,
    student_id INT NOT NULL REFERENCES students(id),
    card_uid VARCHAR(64) UNIQUE NOT NULL,
    assigned_at TIMESTAMP DEFAULT NOW()
);

-- İşlemler (rapor amaçlı)
CREATE TABLE transactions (
    id SERIAL PRIMARY KEY,
    student_id INT NOT NULL REFERENCES students(id),
    ext_transaction_id VARCHAR(100) UNIQUE NOT NULL,
    amount DECIMAL(12,2) NOT NULL,
    type VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);
```

---

## ⚙️ Teknoloji Stack

* **Backend:** FastAPI (Python)
* **Mobil:** React Native (Android/iOS)
* **Dashboard:** React + Tailwind
* **Veritabanı:** PostgreSQL
* **Kimlik Doğrulama:** OAuth2 (Wallet API Token) + SMS OTP
* **NFC:** Native API (Android) / CoreNFC (iOS)

---

## 🔒 Güvenlik Önlemleri

* Wallet API’ye erişim doğrudan mobil uygulamadan yapılmaz, tüm işlemler **Backend Proxy** üzerinden geçer.
* `ext_transaction_id` için her zaman **UUID** üretilir.
* API anahtarları (client\_id, client\_secret) .env dosyalarında saklanır.
* NFC kart UID + SMS OTP birlikte kullanılabilir (2FA).

---

Tamamdır 👍 README.md dosyanda **Kurulum (Setup)** kısmını, senin seçtiğin mimariye (FastAPI backend + React Native mobil + FastAPI HTML/PWA dashboard) göre güncelledim.

---

## 🚧 Kurulum

### 1. Backend (FastAPI – API & Dashboard)

```bash
git clone https://github.com/yildirim-belediyesi/burs-karti.git
cd backend

# Ortam değişkenlerini ayarla
cp .env.example .env

# Sanal ortam aç
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate

# Gereksinimleri yükle
pip install -r requirements.txt

# Uygulamayı başlat
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

🔑 FastAPI iki amaç için kullanılır:

* `api.belediyeburs.com` → REST API (mobil + dashboard için ortak)
* `dashboard.belediyeburs.com` → FastAPI HTML/PWA arayüzü

---

### 2. Mobil Uygulama (React Native – Öğrenciler için)

```bash
cd mobile
npm install

# Android
npm run android

# iOS
npm run ios
```

📱 Özellikler:

* NFC login (Android/iOS native API)
* SMS OTP login fallback
* Bakiye ve işlem görüntüleme
* Banka transferi (Withdrawal/SendMoney API)

⚠️ iOS PWA NFC desteklemediği için iPhone tarafında mutlaka React Native kullanılmalı.

---

### 3. Dashboard (FastAPI HTML / PWA – Belediye için)

* FastAPI içinde Jinja2 veya FastAPI-React tabanlı PWA şablonları bulunur.
* Belediye memurları tarayıcıdan giriş yapar:

  * Öğrenci kaydı
  * Kart UID atama (NFC okuyucu ile)
  * Burs dağıtımı (tekil/toplu)
  * İşlem raporları

Çalıştırmak için backend içinde aynı `uvicorn` komutunu kullanabilirsin:

```bash
uvicorn main:app --host 0.0.0.0 --port 8000
```

---

### 4. Ortam Değişkenleri (.env)

`.env` içinde şunlar olmalı:

```
# Wallet API Credentials
CLIENT_ID=xxxx
CLIENT_SECRET=xxxx
TOKEN_URL=https://idsuat.walletgate.io/connect/token

# Database
DATABASE_URL=postgresql://user:password@localhost:5432/bursdb

# SMS Servisi
SMS_API_KEY=xxxx

# JWT / Session
SECRET_KEY=supersecret
```

---

### 5. Veritabanı Migrasyonu

```bash
alembic upgrade head
```

Tablolar: `students`, `student_cards`, `transactions` (öğrenci bilgisi, kart eşleştirme, işlem kayıtları).

---

### 6. NFC Kart Atama (Belediye Dashboard)

* NFC okuyucu bilgisayara takılır.
* Dashboard’daki **Kart Ata** butonuna basılır.
* Kart UID okunur → `wallet_number` ile eşleştirilir.
* Öğrenciye kart fiziksel olarak verilir.

---

### 7. Prodüksiyon Deploy

* **API**: `api.belediyeburs.com` → Nginx + Gunicorn/Uvicorn
* **Dashboard**: `dashboard.belediyeburs.com` → aynı backend içinde
* **Mobil Uygulama**: Play Store & App Store üzerinden dağıtılır

---

👉 İster misin ben sana bu kurulum bölümünü repo için **tam hazır Markdown dosyası** halinde çıkarayım (başlıklar, kod blokları ve .env örnekleriyle)?
