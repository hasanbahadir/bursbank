![](media/image1.png){width="3.775in" height="1.3659722222222221in"}

**Business Api**

**Servis Dokümanı**

**Dokümanı Hazırlayan: Barış Toper**

  -----------------------------------------------------------------------
  **Güncelleme     **Versiyon**     **Açıklama**
  Tarihi**                          
  ---------------- ---------------- -------------------------------------
  13.04.2023       1.0              İlk Yayın

  19.04.2023       1.1              Send Money To Bank Account Servisi
                                    Eklendi

  11.07.2023       1.2              Tenant Bank alanı ve Get All , Get By
                                    Id Servisleri Eklendi
  -----------------------------------------------------------------------

**İçindekiler**

**Cüzdan** [5](#cüzdan)

**Authentication** [6](#authentication)

**Account** [7](#account)

Update Business Account [7](#update-business-account)

Get Business Account [8](#get-business-account)

**Wallet** [11](#wallet)

Crate Wallet For Business Account
[11](#crate-wallet-for-business-account)

Wallet / Info [12](#wallet-info)

Wallet List By Filter [15](#wallet-list-by-filter)

**Transaction** [20](#transaction)

With Drawal To Bank Instant [20](#with-drawal-to-bank-instant)

Send Money To Bank Account [24](#send-money-to-bank-account)

Business To Business Transfer [27](#business-to-business-transfer)

Business To Personal Transfer [30](#business-to-personal-transfer)

**POSTMAN KOLEKSİYONU** [34](#postman-koleksiyonu)

**Dekont** [34](#dekont)

Transaction Receipt (Dekont) [34](#transaction-receipt-dekont)

**Transaction Data** [35](#transaction-data)

Summary Record By Filter [35](#summary-record-by-filter)

Financial Acquired Record List By Filter
[41](#financial-acquired-record-list-by-filter)

**Tenant Bank** 44

Get All 44

Get By Id 53

# **Cüzdan**

Cüzdan tek bir noktadan tüm finansal kaynakların ve banka hesaplarının
kontrol edilip yönetilebildiği uygulamadır. Walletgate cüzdan çözümü ile
bireysel ve kurumsal müşterilerimiz için bakiye tutabilir ve
kullanıcılarınızın bakiyelerini yönetebilirsiniz. Bu çözüm ile bireysel
ve kurumsal müşterilerimiz Walletgate API sistemi üzerinde bir cüzdana
sahip olurlar.

İşletme hesabı kurumsal müşterilerimizin ödeme alabildiği, iade
işlemlerini takip edebildiği, şube hesabı tanımlayabildiği cüzdan
yönetimi yapabildiği bir çözümdür.

İşletme Hesabı kullanılarak aşağıdaki işlemler yapılabilir ;

 Cüzdanın Detay Bilgilerini Sorgulama

 İşletme Hesabı Kayıt Olma

 Cüzdan Hesabından Bankaya Para Çekme

 İade İşlemleri

 Cüzdanları Listeleme

 İşlem Kayıtlarını Listeleme

 Dekont İşlemleri

 Cüzdan Hesabından Bankaya Para Gönderme

 İşletme Cüzdanına Para Transfer İşlemi

 Bireysel Cüzdana Para Transfer İşlemi

 İşletme Hesap Bilgilerini Güncelleme

 İşletme Hesabı Oluşturma

![metin, ekran görüntüsü, menü, yazı tipi içeren bir resim Açıklama
otomatik olarak
oluşturuldu](media/image2.jpg){width="6.268055555555556in"
height="3.941666666666667in"}

# **Authentication**

**API:** Business API

  --------------------------------------------------------------------------------
  **API**                             **Token Server**
  ----------------------------------- --------------------------------------------
  **STS API**                         https://idsuat.walletgate.io/connect/token

  --------------------------------------------------------------------------------

Token isteği (scope, client ve secret parametreleri belirlenecek ve
karşı tarafla paylaşılacak):

+-----------------------------------------------------------------------+
| curl \--location \--request POST                                      |
| \'https://idsuat.walletgate.io/connect/token\' \\                     |
|                                                                       |
| \--header \'Content-Type: application/x-www-form-urlencoded\' \\      |
|                                                                       |
| \--data-urlencode \'grant_type=client_credentials\' \\                |
|                                                                       |
| \--data-urlencode \'scope=sts_api\' \\                                |
|                                                                       |
| \--data-urlencode \'client_id= xxx\' \\                               |
|                                                                       |
| \--data-urlencode \'client_secret= xxx'                               |
+=======================================================================+
+-----------------------------------------------------------------------+

**client_id:** client_id müşteriye atanan benzersiz bir anahtardır

**Örnek;**

  -----------------------------------------------------------------------
  A55F7C33-245E-4D53-9639-D70347BC7DB0
  -----------------------------------------------------------------------

  -----------------------------------------------------------------------

**client_secret:** client_secret üye işyerine verilen benzersiz ve gizli
bir anahtardır.

**Örnek**;

  -----------------------------------------------------------------------
  bv2CEAm7L9H5a3UB
  -----------------------------------------------------------------------

  -----------------------------------------------------------------------

**Örnek Başarılı Cevap;**

+-----------------------------------------------------------------------+
| {\"ac                                                                 |
| cess_token\":\"eyJhbGciOiJSUzI1NiIsImtpZCI6IkE4RkY5MEQxN0U5NjI1M0JCNj |
|                                                                       |
| E1                                                                    |
| QzU2REU3QzhFNEMwIiwidHlwIjoiYXQrand0In0.eyJuYmYiOjE2MTczNDk4NzEsImV4c |
|                                                                       |
| CI6                                                                   |
| MTYxNzM1MzQ3MSwiaXNzIjoiaHR0cHM6Ly9sb2NhbGhvc3Q6NTAwMSIsImNsaWVudF9pZ |
|                                                                       |
| CI6                                                                   |
| ImNsaWVudCIsImp0aSI6IkNDRkZEM0VERTU3NjVGRUZFNEQyQTE2RjFGNDBGQTBDIiwia |
|                                                                       |
| WF0                                                                   |
| IjoxNjE3MzQ5ODcxLCJzY29wZSI6WyJhcGkxIl19.S5l3NZczGnTQ00-tm3A2kxePH3-L |
|                                                                       |
| 6t                                                                    |
| Wuah1ew6AiKegu3XqYwo7gsjgaIrdWPGJ62vuwfrGMg5iJzLHwYZtjX6CZek8gNbGIe4M |
|                                                                       |
| ohP3                                                                  |
| ECP0xphNpUbChtVanQnpi9xOwKWgf5xjigq9Z1PxmFydtdxuqPGtLscfsO7IpaKZ6jywB |
|                                                                       |
| hBnv                                                                  |
| MozAev3ke0chtyfcP_t5NhC2hi4XzI6-xh7JGNo_w2KnCHb6HmeU2Hcj5cT6hzsnSOPVN |
|                                                                       |
| P-yG                                                                  |
| donzUawlTXd49AaHFiaKHSf-qFJXeWZ9cnXzjJu1xBnLVBsyscj4P-s6WybDE2-ob8dpD |
|                                                                       |
| 4XzO58MZV7LrDQfZVYdahAg\"                                             |
| ,\"expires_in\":3600,\"token_type\":\"Bearer\",\"scope\":\"sts_api\"} |
+=======================================================================+
+-----------------------------------------------------------------------+

**Örnek Başarısız Cevap** (scope , secret vs. yanlış girilmişse):

+-----------------------------------------------------------------------+
| {                                                                     |
|                                                                       |
| \"error\":\"invalid_client\"}                                         |
+=======================================================================+
+-----------------------------------------------------------------------+

# **Account**

## **Update Business Account**

Kurum bilgilerinin güncellenmesi için ilgili endpoint ve http metod
bilgisi aşağıda verilmiştir.

**(POST)**

**Endpoint:** /v1/Account/UpdateBusinessAccount

### İstek Parametreleri 

  ---------------------------------------------------------------------------
  **Alan Adı**          **Tipi**          **Zorunlu Mu?**   **Açıklama**
  --------------------- ----------------- ----------------- -----------------
  name                  String            Evet              Ad

  alias                 String            Evet              Unvan

  tax_office            String            Evet              Vergi Dairesi

  tax_number            String            Evet              Vergi Numarası

  contact_address       String            Hayır             İletişim Adresi

  first_name            String            Hayır             Adı

  last_name             String            Hayır             Soyadı

  email                 String            Hayır             Mail Adresi

  address_line1         String            Hayır             Adres Alanı 1

  address_line2         String            Hayır             Adres Alanı 2

  zip_postal_code       String            Hayır             Posta Kodu

  phone_number          String            Hayır             Telefon Numarası

  state_province_code   String            Hayır             Ülke Kodu

  country_code          String            Hayır             Ülke Alan Kodu
  ---------------------------------------------------------------------------

### Dönüş Parametreleri

  -----------------------------------------------------------------------
  **Alan Adı**            **Tipi**                **Açıklama**
  ----------------------- ----------------------- -----------------------
  status                  Integer                 İşlem Statüsü

  code                    String                  Kod

  message                 String                  Mesaj

  payload                 Object                  Veri
  -----------------------------------------------------------------------

### Örnek:

+-----------------------------------------------------------------------+
| **Request (POST)**                                                    |
+=======================================================================+
| {                                                                     |
|                                                                       |
| \"name\": \"John\",                                                   |
|                                                                       |
| \"alias\": \"BXNALIAS\",                                              |
|                                                                       |
| \"tax_office\": \"string\",                                           |
|                                                                       |
| \"tax_number\": \"1111111111\",                                       |
|                                                                       |
| \"contact_address\": {                                                |
|                                                                       |
| \"first_name\": \"John\",                                             |
|                                                                       |
| \"last_name\": \"Doe\",                                               |
|                                                                       |
| \"email\": \"BTXN23456789@fb.com\",                                   |
|                                                                       |
| \"address_line1\": \"FB\",                                            |
|                                                                       |
| \"address_line2\": \"FB\",                                            |
|                                                                       |
| \"zip_postal_code\": \"3333\",                                        |
|                                                                       |
| \"phone_number\": \"+905552222222\",                                  |
|                                                                       |
| \"state_province_code\": \"TR\",                                      |
|                                                                       |
| \"country_code\": \"90\"                                              |
|                                                                       |
| }                                                                     |
|                                                                       |
| }                                                                     |
+-----------------------------------------------------------------------+
| **Response**                                                          |
+-----------------------------------------------------------------------+
| {                                                                     |
|                                                                       |
| \"status\": 0,                                                        |
|                                                                       |
| \"code\": null,                                                       |
|                                                                       |
| \"message\": null,                                                    |
|                                                                       |
| \"payload\": true                                                     |
|                                                                       |
| }                                                                     |
+-----------------------------------------------------------------------+

## **Get Business Account**

Kurumsal hesap bilgilerinin gösterildiği ilgili endpoint ve http metod
bilgisi aşağıda verilmiştir.

**(POST)**

**Endpoint:** /v1/Account/GetBusinessAccount

### Dönüş Parametreleri

  -------------------------------------------------------------------------------------
  **Alan Adı**                          **Tipi**                **Açıklama**
  ------------------------------------- ----------------------- -----------------------
  status                                Integer                 İşlem Statüsü

  code                                  String                  Kod

  message                               String                  Mesaj

  payload                               Object                  Veri

  id                                    String                  İsim

  tenant_id                             String                  Tenant Id'si

  parent_business_account_id            String                  Kurumsal Hesap Id

  name                                  String                  İsim

  account_number                        String                  Hesap Numarası

  business_type                         Integer                 Üye İşyeri Tipi

  alias                                 String                  Unvan

  kyc_level                             String                  KYC Seviyesi

  owner_user_id                         String                  Kullanıcı Id'si

  contact_address_contact_first_name    String                  İletişim Adı

  contact_address_contact_last_name     String                  İletişim Soyadı

  contact_address_contact_email         String                  İletişim Mail Adresi

  contact_address_contact_phone         String                  İletişim Telefon
                                                                Numarası

  contact_address_address_line1         String                  İletişim Adresi 1

  contact_address_address_line2         String                  İletişim Adresi 2

  contact_address_zip_postal_code       String                  İletişim Posta Kodu

  contact_address_state_province_code   String                  İletişim Ülke Kodu (TR)

  contact_address_country_code          String                  İletişim Ülke Kodu (90)

  tax_office                            String                  Vergi Dairesi

  tax_number                            String                  Vergi Numarası

  access_level_status_id                Integer                 Aktif / Pasif Seviyesi

  created_date_utc                      String                  Oluşturulma Tarihi

  updated_date_utc                      String                  Güncellenme Tarihi

  sector_id                             String                  Sektör Id'si
  -------------------------------------------------------------------------------------

### 

### 

### Örnek:

+-----------------------------------------------------------------------+
| **Request (POST)**                                                    |
+=======================================================================+
| {                                                                     |
|                                                                       |
| }                                                                     |
+-----------------------------------------------------------------------+
| **Response**                                                          |
+-----------------------------------------------------------------------+
| {                                                                     |
|                                                                       |
| \"status\": 0,                                                        |
|                                                                       |
| \"code\": \"100\",                                                    |
|                                                                       |
| \"message\": \"İşlem Başarılı\",                                      |
|                                                                       |
| \"payload\": {                                                        |
|                                                                       |
| \"id\": \"2157390918597602317\",                                      |
|                                                                       |
| \"tenant_id\": \"5\",                                                 |
|                                                                       |
| \"parent_business_account_id\": null,                                 |
|                                                                       |
| \"name\": \"testo67\",                                                |
|                                                                       |
| \"account_number\": \"7952743869\",                                   |
|                                                                       |
| \"business_type\": 0,                                                 |
|                                                                       |
| \"alias\": \"string\",                                                |
|                                                                       |
| \"kyc_level\": \"Contracted\",                                        |
|                                                                       |
| \"owner_user_id\": \"2159918987887635469\",                           |
|                                                                       |
| \"contact_address_contact_first_name\": \"\",                         |
|                                                                       |
| \"contact_address_contact_last_name\": \"\",                          |
|                                                                       |
| \"contact_address_contact_email\": \"\",                              |
|                                                                       |
| \"contact_address_contact_phone\": \"\",                              |
|                                                                       |
| \"contact_address_address_line1\": \"\",                              |
|                                                                       |
| \"contact_address_address_line2\": \"\",                              |
|                                                                       |
| \"contact_address_zip_postal_code\": \"\",                            |
|                                                                       |
| \"contact_address_state_province_code\": \"\",                        |
|                                                                       |
| \"contact_address_country_code\": \"\",                               |
|                                                                       |
| \"tax_office\": \"gop1\",                                             |
|                                                                       |
| \"tax_number\": \"16\",                                               |
|                                                                       |
| \"access_level_status_id\": 0,                                        |
|                                                                       |
| \"created_date_utc\": \"2023-04-12T08:19:25.4019748Z\",               |
|                                                                       |
| \"updated_date_utc\": \"2023-04-13T08:43:50.5586434Z\",               |
|                                                                       |
| \"sector_id\": \"5\"                                                  |
|                                                                       |
| }                                                                     |
|                                                                       |
| }                                                                     |
+-----------------------------------------------------------------------+

# 

# 

# **Wallet**

## **Crate Wallet For Business Account**

İşletme kullanıcılarına cüzdan oluşturmak için kullanılan endpoint ve
http metod bilgisi aşağıda verilmiştir.

**(POST)**

**Endpoint:** /v1/Wallet/CreateWalletForBusinessAccount

### İstek Parametreleri 

  -----------------------------------------------------------------------
  **Alan Adı**      **Tipi**          **Zorunlu Mu?**   **Açıklama**
  ----------------- ----------------- ----------------- -----------------
  name              String            Evet              Cüzdan Adı

  currency_code     String            Evet              Para Birimi

  tenant_id         Integer           Hayır             Tenant Id
  -----------------------------------------------------------------------

### Dönüş Parametreleri

  -----------------------------------------------------------------------
  **Alan Adı**            **Tipi**                **Açıklama**
  ----------------------- ----------------------- -----------------------
  status                  Integer                 İşlem Statüsü

  code                    String                  Kod

  message                 String                  Mesaj

  payload                 String                  Veri
  -----------------------------------------------------------------------

### Örnek:

+-----------------------------------------------------------------------+
| **Request (POST)**                                                    |
+=======================================================================+
| {                                                                     |
|                                                                       |
| \"name\": \"deneme\",                                                 |
|                                                                       |
| \"currency_code\": \"TRY\",                                           |
|                                                                       |
| \"tenant_id\": 0                                                      |
|                                                                       |
| }                                                                     |
+-----------------------------------------------------------------------+
| **Response**                                                          |
+-----------------------------------------------------------------------+
| {                                                                     |
|                                                                       |
| \"status\": 0,                                                        |
|                                                                       |
| \"code\": \"100\",                                                    |
|                                                                       |
| \"message\": null,                                                    |
|                                                                       |
| \"payload\": \"5164894561\"                                           |
|                                                                       |
| }                                                                     |
+-----------------------------------------------------------------------+

## **Wallet / Info**

Kullanıcının ilgili cüzdan bilgilerini almak için kullanılan endpoint ve
http metod bilgisi aşağıda verilmiştir.

**(POST)**

**Endpoint:** /v1/Wallet/Info

### İstek Parametreleri 

  -----------------------------------------------------------------------
  **Alan Adı**      **Tipi**          **Zorunlu Mu?**   **Açıklama**
  ----------------- ----------------- ----------------- -----------------
  wallet_number     String            Evet              Cüzdan Numarası

  -----------------------------------------------------------------------

### Dönüş Parametreleri

  -------------------------------------------------------------------------
  **Alan Adı**              **Tipi**                **Açıklama**
  ------------------------- ----------------------- -----------------------
  status                    Integer                 Statü

  code                      String                  Kod

  message                   String                  Mesaj

  payload                   Object                  Veri

  wallet_info               Object                  Cüzdan Detayı

  id                        String                  Id

  name                      String                  İsim

  account_number            String                  Hesap Numarası

  account_type              String                  Hesap Tipi

  created_date_utc          String                  Oluşturulma Tarihi

  number                    String                  Cüzdan Numarası

  phone_country_code        String                  Telefon Ülke Kodu

  phone_number              String                  Telefon Numarası

  email                     String                  E-posta

  total_balance             Decimal                 Toplam Bakiye

  monthly_incoming_total    Decimal                 Aylık Hesaba Gelen
                                                    Bakiye

  monthly_outgoing_total    Decimal                 Aylık Hesaptan Giden
                                                    Bakiye

  access_level_status_id    Integer                 Hesap Durum Id

  acces_level_status        String                  Hesap Durumu (Aktif /
                                                    Pasif)

  payment_balance           Object                  Ödeme Bakiyesi

  available                 Decimal                 Ödeme Bakiyesi /
                                                    Kullanıma Uygun Olan
                                                    Bakiye

  unavailable               Decimal                 Ödeme Bakiyesi
                                                    /Kullanıma Uygun
                                                    Olmayan Bakiye

  cash_balance              Object                  Nakit Bakiye

  available                 Decimal                 Nakit Bakiye /
                                                    Kullanıma Uygun Bakiye

  unavailable               Decimal                 Nakit Bakiye /
                                                    Kullanıma Uygun Olmayan
                                                    Bakiye

  transaction_limits        Object                  İşlem Limitleri

  max_balance               Decimal                 Maksimum Bakiye

  topup_credit_limit        Decimal                 Kredi Kartıyla Para
                                                    Yükleme Limiti

  topup_cash_limit          Decimal                 Nakit Yüklenebilecek
                                                    Bakiye Limiti

  withdrawal_limit          Decimal                 Çekim Limiti

  payment_limit             Decimal                 Ödeme Limiti

  wallet_to_wallet_limit    Decimal                 Cüzdanlar Arası
                                                    Yapılabilecek Transfer
                                                    Limiti

  kyc_level_status          String                  KYC Seviye Statüsü

  currency_code             String                  Para Birimi

  user_kyc_info             Object                  KYC Detayı

  first_name                String                  Kullanıcı Adı

  last_name                 String                  Kullanıcı Soyadı

  birth_year                Integer                 Kullanıcı Doğum Tarihi
                                                    /Yıl

  kyc_level                 Integer                 KYC Seviyesi

  kyc_level_status          String                  KYC Seviye Statüsü

  national_id               String                  TCKN

  sector_id                 String                  Sektor Id'si

  is_topup_default          Boolean                 Para Yükleme Default mu
                                                    ?

  tax_number                String                  Vergi Numarası

  loyalty_record_required   Boolean                 
  -------------------------------------------------------------------------

### Örnek:

+-----------------------------------------------------------------------+
| **Request (POST)**                                                    |
+=======================================================================+
| {                                                                     |
|                                                                       |
| \"wallet_number\":\"154339563\"                                       |
|                                                                       |
| }                                                                     |
+-----------------------------------------------------------------------+
| **Response**                                                          |
+-----------------------------------------------------------------------+
| {                                                                     |
|                                                                       |
| \"status\": 0,                                                        |
|                                                                       |
| \"code\": \"100\",                                                    |
|                                                                       |
| \"message\": null,                                                    |
|                                                                       |
| \"payload\": {                                                        |
|                                                                       |
| \"wallet_info\": {                                                    |
|                                                                       |
| \"id\": \"6602263241926765581\",                                      |
|                                                                       |
| \"name\": \"\",                                                       |
|                                                                       |
| \"account_number\": \"7221167039\",                                   |
|                                                                       |
| \"account_type\": \"Business\",                                       |
|                                                                       |
| \"created_date_utc\": \"2023-03-30T10:10:36.9587678+00:00\",          |
|                                                                       |
| \"number\": \"154339563\",                                            |
|                                                                       |
| \"phone_country_code\": \"90\",                                       |
|                                                                       |
| \"phone_number\": \"5534784688\",                                     |
|                                                                       |
| \"email\": \"bartr216@gmail.com\",                                    |
|                                                                       |
| \"total_balance\": 1073.7000,                                         |
|                                                                       |
| \"monthly_incoming_total\": 1106.0000,                                |
|                                                                       |
| \"monthly_outgoing_total\": 28.3000,                                  |
|                                                                       |
| \"access_level_status_id\": 1,                                        |
|                                                                       |
| \"access_level_status\": \"Aktif\",                                   |
|                                                                       |
| \"payment_balance\": {                                                |
|                                                                       |
| \"available\": 0.0000,                                                |
|                                                                       |
| \"unavailable\": 0.0000                                               |
|                                                                       |
| },                                                                    |
|                                                                       |
| \"cash_balance\": {                                                   |
|                                                                       |
| \"available\": 70.7000,                                               |
|                                                                       |
| \"unavailable\": 1003.0000                                            |
|                                                                       |
| },                                                                    |
|                                                                       |
| \"transaction_limits\": {                                             |
|                                                                       |
| \"max_balance\": 200000.0000,                                         |
|                                                                       |
| \"topup_credit_limit\": 198894.0000,                                  |
|                                                                       |
| \"topup_cash_limit\": 198894.0000,                                    |
|                                                                       |
| \"withdrawal_limit\": 200000.0000,                                    |
|                                                                       |
| \"payment_limit\": 200002.0000,                                       |
|                                                                       |
| \"wallet_to_wallet_limit\": 199969.7000                               |
|                                                                       |
| },                                                                    |
|                                                                       |
| \"kyc_level_status\": \"Contracted\",                                 |
|                                                                       |
| \"currency_code\": \"TRY\",                                           |
|                                                                       |
| \"user_kyc_info\": {                                                  |
|                                                                       |
| \"first_name\": \"BARISBUSINES45STEST2\",                             |
|                                                                       |
| \"last_name\": \"TOPERRRR\",                                          |
|                                                                       |
| \"birth_year\": 1967,                                                 |
|                                                                       |
| \"kyc_level\": 40,                                                    |
|                                                                       |
| \"kyc_level_status\": \"Contracted\",                                 |
|                                                                       |
| \"national_id\": \"96745a1\",                                         |
|                                                                       |
| \"sector_id\": \"5\"                                                  |
|                                                                       |
| },                                                                    |
|                                                                       |
| \"is_topup_default\": true,                                           |
|                                                                       |
| \"tax_number\": null,                                                 |
|                                                                       |
| \"loyalty_record_required\": false                                    |
|                                                                       |
| }                                                                     |
|                                                                       |
| }                                                                     |
|                                                                       |
| }                                                                     |
+-----------------------------------------------------------------------+

## 

## 

## **Wallet List By Filter**

Cüzdan bilgilerinin listelendiği ilgili endpoint ve http metod bilgisi
aşağıda verilmiştir.

**(POST)**

**Endpoint:** /v1/Wallet/ListByFilter

### İstek Parametreleri 

  -------------------------------------------------------------------------------
  **Alan Adı**              **Tipi**          **Zorunlu Mu?**   **Açıklama**
  ------------------------- ----------------- ----------------- -----------------
  order_column              String            Evet              Sıralama
                                                                Yapılacak Kolon

  tenant_id                 Integer           Hayır             Tenant Id'si

  account_type_id           Integer           Hayır             Hesap Tipi Id'si

  account_id                Integer           Hayır             Hesap Id'si

  name                      String            Hayır             Adı

  account_number            String            Hayır             Hesap Numarası

  currency_code             String            Hayır             Para Birimi

  kyc_level_code            Integer           Hayır             KYC Seviyesi

  access_level_status_ids   Integer           Hayır             Giriş Seviyesi
                                                                Statü Id'si

  start_date                String            Hayır             Başlangıç Tarihi

  end_date                  String            Hayır             Bitiş Tarihi

  is_deleted                Boolean           Hayır             Silinen

  page_size                 Integer           Evet              Sayfa Boyutu

  page_index                Integer           Evet              Sayfa Dizini

  order_by                  String            Evet              Sıralama

  min                       Decimal           Hayır             Minimum

  max                       Decimal           Hayır             Maksimum

  wallet_number             String            Hayır             Cüzdan Numarası

  first_name                String            Hayır             Adı

  last_name                 String            Hayır             Soyadı

  national_id               String            Hayır             TCKN

  tax_number                String            Hayır             Vergi Numarası
  -------------------------------------------------------------------------------

### Dönüş Parametreleri

  -------------------------------------------------------------------------
  **Alan Adı**              **Tipi**                **Açıklama**
  ------------------------- ----------------------- -----------------------
  status                    Integer                 Statü

  code                      String                  Kod

  message                   String                  Mesaj

  payload                   Object                  Veri

  results                   Object                  Sonuç

  id                        String                  Id

  name                      String                  İsim

  account_number            String                  Hesap Numarası

  account_type              String                  Hesap Tipi

  created_date_utc          String                  Oluşturulma Tarihi

  number                    String                  Cüzdan Numarası

  phone_country_code        String                  Telefon Ülke Kodu

  phone_number              String                  Telefon Numarası

  email                     String                  E-posta

  total_balance             Decimal                 Toplam Bakiye

  monthly_incoming_total    Decimal                 Aylık Hesaba Gelen
                                                    Bakiye

  monthly_outgoing_total    Decimal                 Aylık Hesaptan Giden
                                                    Bakiye

  access_level_status_id    Integer                 Hesap Durum Id

  acces_level_status        String                  Hesap Durumu (Aktif /
                                                    Pasif)

  payment_balance           Object                  Ödeme Bakiyesi

  available                 Decimal                 Ödeme Bakiyesi /
                                                    Kullanıma Uygun Olan
                                                    Bakiye

  unavailable               Decimal                 Ödeme Bakiyesi
                                                    /Kullanıma Uygun
                                                    Olmayan Bakiye

  cash_balance              Object                  Nakit Bakiye

  available                 Decimal                 Nakit Bakiye /
                                                    Kullanıma Uygun Bakiye

  unavailable               Decimal                 Nakit Bakiye /
                                                    Kullanıma Uygun Olmayan
                                                    Bakiye

  transaction_limits        Object                  İşlem Limitleri

  max_balance               Decimal                 Maksimum Bakiye

  topup_credit_limit        Decimal                 Kredi Kartıyla Para
                                                    Yükleme Limiti

  topup_cash_limit          Decimal                 Nakit Yüklenebilecek
                                                    Bakiye Limiti

  withdrawal_limit          Decimal                 Çekim Limiti

  payment_limit             Decimal                 Ödeme Limiti

  wallet_to_wallet_limit    Decimal                 Cüzdanlar Arası
                                                    Yapılabilecek Transfer
                                                    Limiti

  kyc_level_status          String                  KYC Seviye Statüsü

  currency_code             String                  Para Birimi

  user_kyc_info             Object                  KYC Detayı

  first_name                String                  Kullanıcı Adı

  last_name                 String                  Kullanıcı Soyadı

  birth_year                Integer                 Kullanıcı Doğum Tarihi
                                                    /Yıl

  kyc_level                 Integer                 KYC Seviyesi

  kyc_level_status          String                  KYC Seviye Statüsü

  national_id               String                  TCKN

  sector_id                 String                  Sektor Id'si

  is_topup_default          Boolean                 Para Yükleme Default mu
                                                    ?

  tax_number                String                  Vergi Numarası

  loyalty_record_required   Boolean                 

  page_index                Integer                 Sayfa Dizini

  last_row_index            Integer                 Son Satır Dizini

  page_count                Integer                 Sayfa Sayısı

  page_size                 Integer                 Sayfa Boyutu

  row_count                 Integer                 Satır Sayısı

  order_column              String                  Sıralama Yapılacak
                                                    Kolon

  order_by                  String                  Sıralama
  -------------------------------------------------------------------------

### Örnek:

+-----------------------------------------------------------------------+
| **Request (POST)**                                                    |
+=======================================================================+
| {                                                                     |
|                                                                       |
| \"tenant_id\": 4,                                                     |
|                                                                       |
| \"account_type_id\": 0,                                               |
|                                                                       |
| \"account_id\": 0,                                                    |
|                                                                       |
| \"name\": \"string\",                                                 |
|                                                                       |
| \"account_number\": \"7952743869\",                                   |
|                                                                       |
| \"currency_code\": \"TRY\",                                           |
|                                                                       |
| \"kyc_level_code\": 0,                                                |
|                                                                       |
| \"access_level_status_ids\": \[                                       |
|                                                                       |
| 0                                                                     |
|                                                                       |
| \],                                                                   |
|                                                                       |
| \"start_date\": \"2020-11-03T11:12:23.684Z\",                         |
|                                                                       |
| \"end_date\": \"2021-11-03T11:12:23.684Z\",                           |
|                                                                       |
| \"is_deleted\": false,                                                |
|                                                                       |
| \"page_size\": 100,                                                   |
|                                                                       |
| \"page_index\": 1,                                                    |
|                                                                       |
| \"order_column\":\"Id\",                                              |
|                                                                       |
| \"order_by\": \"desc\",                                               |
|                                                                       |
| \"min\": 0,                                                           |
|                                                                       |
| \"max\": 0,                                                           |
|                                                                       |
| \"wallet_number\": \"\",                                              |
|                                                                       |
| \"first_name\": \"string\",                                           |
|                                                                       |
| \"last_name\": \"string\",                                            |
|                                                                       |
| \"national_id\": \"string\"                                           |
|                                                                       |
| }                                                                     |
+-----------------------------------------------------------------------+
| **Response**                                                          |
+-----------------------------------------------------------------------+
| {                                                                     |
|                                                                       |
| \"status\": 0,                                                        |
|                                                                       |
| \"code\": null,                                                       |
|                                                                       |
| \"message\": null,                                                    |
|                                                                       |
| \"payload\": {                                                        |
|                                                                       |
| \"results\": \[                                                       |
|                                                                       |
| {                                                                     |
|                                                                       |
| \"id\": \"7804241227333364749\",                                      |
|                                                                       |
| \"name\": \"baris\",                                                  |
|                                                                       |
| \"account_number\": \"7952743869\",                                   |
|                                                                       |
| \"account_type\": \"Business\",                                       |
|                                                                       |
| \"created_date_utc\": \"2023-04-12T08:25:15.3981825+00:00\",          |
|                                                                       |
| \"number\": \"2039924052\",                                           |
|                                                                       |
| \"phone_country_code\": \"90\",                                       |
|                                                                       |
| \"phone_number\": \"553478467890\",                                   |
|                                                                       |
| \"email\": \"barissipaydeneme15@gmail.com\",                          |
|                                                                       |
| \"total_balance\": 0.0000,                                            |
|                                                                       |
| \"monthly_incoming_total\": 1.0000,                                   |
|                                                                       |
| \"monthly_outgoing_total\": 0.0000,                                   |
|                                                                       |
| \"access_level_status_id\": 1,                                        |
|                                                                       |
| \"access_level_status\": \"Aktif\",                                   |
|                                                                       |
| \"payment_balance\": {                                                |
|                                                                       |
| \"available\": 0.0000,                                                |
|                                                                       |
| \"unavailable\": 0.0000                                               |
|                                                                       |
| },                                                                    |
|                                                                       |
| \"cash_balance\": {                                                   |
|                                                                       |
| \"available\": 0.0000,                                                |
|                                                                       |
| \"unavailable\": 0.0000                                               |
|                                                                       |
| },                                                                    |
|                                                                       |
| \"transaction_limits\": {                                             |
|                                                                       |
| \"max_balance\": 200000.0000,                                         |
|                                                                       |
| \"topup_credit_limit\": 199999.0000,                                  |
|                                                                       |
| \"topup_cash_limit\": 199999.0000,                                    |
|                                                                       |
| \"withdrawal_limit\": 200000.0000,                                    |
|                                                                       |
| \"payment_limit\": 200000.0000,                                       |
|                                                                       |
| \"wallet_to_wallet_limit\": 200000.0000                               |
|                                                                       |
| },                                                                    |
|                                                                       |
| \"kyc_level_status\": \"Contracted\",                                 |
|                                                                       |
| \"currency_code\": \"TRY\",                                           |
|                                                                       |
| \"user_kyc_info\": {                                                  |
|                                                                       |
| \"first_name\": \"TESTO67\",                                          |
|                                                                       |
| \"last_name\": \"TOPERRRR\",                                          |
|                                                                       |
| \"birth_year\": 1967,                                                 |
|                                                                       |
| \"kyc_level\": 40,                                                    |
|                                                                       |
| \"kyc_level_status\": \"Contracted\",                                 |
|                                                                       |
| \"national_id\": \"96198a1\",                                         |
|                                                                       |
| \"sector_id\": \"5\"                                                  |
|                                                                       |
| },                                                                    |
|                                                                       |
| \"is_topup_default\": false,                                          |
|                                                                       |
| \"tax_number\": \"16\",                                               |
|                                                                       |
| \"loyalty_record_required\": false                                    |
|                                                                       |
| },                                                                    |
|                                                                       |
| {                                                                     |
|                                                                       |
| \"id\": \"2160023140844563469\",                                      |
|                                                                       |
| \"name\": \"\",                                                       |
|                                                                       |
| \"account_number\": \"7952743869\",                                   |
|                                                                       |
| \"account_type\": \"Business\",                                       |
|                                                                       |
| \"created_date_utc\": \"2023-04-12T08:19:25.401973+00:00\",           |
|                                                                       |
| \"number\": \"1469148480\",                                           |
|                                                                       |
| \"phone_country_code\": \"90\",                                       |
|                                                                       |
| \"phone_number\": \"553478467890\",                                   |
|                                                                       |
| \"email\": \"barissipaydeneme15@gmail.com\",                          |
|                                                                       |
| \"total_balance\": 1.0000,                                            |
|                                                                       |
| \"monthly_incoming_total\": 1.0000,                                   |
|                                                                       |
| \"monthly_outgoing_total\": 0.0000,                                   |
|                                                                       |
| \"access_level_status_id\": 1,                                        |
|                                                                       |
| \"access_level_status\": \"Aktif\",                                   |
|                                                                       |
| \"payment_balance\": {                                                |
|                                                                       |
| \"available\": 1.0000,                                                |
|                                                                       |
| \"unavailable\": 0.0000                                               |
|                                                                       |
| },                                                                    |
|                                                                       |
| \"cash_balance\": {                                                   |
|                                                                       |
| \"available\": 0.0000,                                                |
|                                                                       |
| \"unavailable\": 0.0000                                               |
|                                                                       |
| },                                                                    |
|                                                                       |
| \"transaction_limits\": {                                             |
|                                                                       |
| \"max_balance\": 200000.0000,                                         |
|                                                                       |
| \"topup_credit_limit\": 199999.0000,                                  |
|                                                                       |
| \"topup_cash_limit\": 199999.0000,                                    |
|                                                                       |
| \"withdrawal_limit\": 200000.0000,                                    |
|                                                                       |
| \"payment_limit\": 200000.0000,                                       |
|                                                                       |
| \"wallet_to_wallet_limit\": 200000.0000                               |
|                                                                       |
| },                                                                    |
|                                                                       |
| \"kyc_level_status\": \"Contracted\",                                 |
|                                                                       |
| \"currency_code\": \"TRY\",                                           |
|                                                                       |
| \"user_kyc_info\": {                                                  |
|                                                                       |
| \"first_name\": \"TESTO67\",                                          |
|                                                                       |
| \"last_name\": \"TOPERRRR\",                                          |
|                                                                       |
| \"birth_year\": 1967,                                                 |
|                                                                       |
| \"kyc_level\": 40,                                                    |
|                                                                       |
| \"kyc_level_status\": \"Contracted\",                                 |
|                                                                       |
| \"national_id\": \"96198a1\",                                         |
|                                                                       |
| \"sector_id\": \"5\"                                                  |
|                                                                       |
| },                                                                    |
|                                                                       |
| \"is_topup_default\": true,                                           |
|                                                                       |
| \"tax_number\": \"16\",                                               |
|                                                                       |
| \"loyalty_record_required\": false                                    |
|                                                                       |
| }                                                                     |
|                                                                       |
| \],                                                                   |
|                                                                       |
| \"page_index\": 0,                                                    |
|                                                                       |
| \"last_row_index\": 0,                                                |
|                                                                       |
| \"page_count\": 1,                                                    |
|                                                                       |
| \"page_size\": 20,                                                    |
|                                                                       |
| \"row_count\": 2,                                                     |
|                                                                       |
| \"order_column\": \"Id\",                                             |
|                                                                       |
| \"order_by\": \"desc\"                                                |
|                                                                       |
| }                                                                     |
|                                                                       |
| }                                                                     |
+-----------------------------------------------------------------------+

# **Transaction**

## **With Drawal To Bank Instant**

Para çekimi yapmak için ilgili endpoint ve http metod bilgisi aşağıda
verilmiştir.

**(POST)**

**Endpoint:** /v1/Transaction/WithdrawalToBankInstant

### İstek Parametreleri 

  -------------------------------------------------------------------------------------
  **Alan Adı**                   **Tipi**          **Zorunlu     **Açıklama**
                                                   Mu?**         
  ------------------------------ ----------------- ------------- ----------------------
  ext_transaction_id             String            Evet          İşlem Id (Benzersiz
                                                                 Olmalı)

  receiver_wallet_number         String            Evet          Alıcı Cüzdan Numarası

  receiver_national_id           String            Evet          Kullanıcı TCKN

  receiver_account_holder_name   String            Hayır         Alıcı Hesap İsmi

  receiver_iban                  String            Evet          Alıcı İban

  description                    String            Evet          Açıklama

  amount                         Decimal           Evet          İşlem Tutarı

  currency_code                  String            Evet          Para Birimi

  is_save_bank_account           Boolean           Hayır         Banka Hesabı
                                                                 Kayıtlansın mı ?

  bank_account_name              String            Hayır         Banka Hesabı Adı

  hash_key                       String            Hayır         Hash Anahtarı
  -------------------------------------------------------------------------------------

### Dönüş Parametreleri

  -------------------------------------------------------------------------
  **Alan Adı**              **Tipi**          **Açıklama**
  ------------------------- ----------------- -----------------------------
  status                    Integer           İşlem Statüsü

  code                      String            Kod

  message                   String            Mesaj

  payload                   Object            Veri

  transaction_id            String            İşlem ID

  ext_transaction_id        String            İşlem ID Numarası

  transaction_amount        Decimal           İşlem Tutarı

  transaction_fee_amount    Decimal           İşlem Ücret Tutarı

  previous_amount           Decimal           Önceki Tutar

  wallet_info               Object            Cüzdan Detay

  id                        String            Cüzdan Id

  name                      String            Cüzdan Adı

  account_number            String            Hesap Numarası

  account_type              String            Hesap Tipi

  created_date_utc          String            Oluşturma Tarihi

  number                    String            Cüzdan Numarası

  phone_country_code        String            Ülke Telefon Kodu

  phone_number              String            Telefon Numarası

  email                     String            E-Posta

  total_balance             Decimal           Toplam Miktar

  monthly_incoming_total    Decimal           Aylık Hesaba Gelen Bakiye

  monthly_outgoing_total    Decimal           Aylık Hesaba Giden Bakiye

  access_level_status_id    Integer           Hesap Durumu ID

  access_level_status       String            Hesap Durumu (Aktif/Pasif)

  payment_balance           Object            Ödeme Bakiyesi

  available                 Decimal           Ödeme Bakiyesi / Kullanıma
                                              Uygun Olan Bakiye

  unavailable               Decimal           Ödeme Bakiyesi / Kullanıma
                                              Uygun Olmayan Bakiye

  cash_balance              Object            Nakit Bakiye

  available                 Decimal           Nakit Bakiye / Kullanıma
                                              Uygun Bakiye

  unavailable               Decimal           Nakit Bakiye / Kullanıma
                                              Uygun Olmayan Bakiye

  transaction_limits        Object            İşlem Limitleri

  max_balance               Decimal           Maksimum Bakiye

  topup_credit_limit        Decimal           Kredi Kartıyla Para Yükleme
                                              Limiti

  topup_cash_limit          Decimal           Nakit Yüklenebilecek Bakiye
                                              Limiti

  withdrawal_limit          Decimal           Çekim Limiti

  payment_limit             Decimal           Ödeme Limiti

  wallet_to_wallet_limit    Decimal           Cüzdanlar Arası Yapılabilecek
                                              Transfer Limiti

  kyc_level_status          String            KYC Seviye Statüsü

  currency_code             String            Para Birimi

  user_kyc_info             String            KYC Detayı

  is_topup_default          Boolean           Para Yükleme Default mu ?

  tax_number                String            Vergi Numarası

  loyalty_record_required   Boolean           
  -------------------------------------------------------------------------

### Örnek:

+-----------------------------------------------------------------------+
| **Request (POST)**                                                    |
+=======================================================================+
| {                                                                     |
|                                                                       |
| \"ext_transaction_id\": \"aab388a8-7c54-444a-b256-304b362b0fff\",     |
|                                                                       |
| \"receiver_wallet_number\": \"1087257111\",                           |
|                                                                       |
| \"receiver_national_id\": \"11111111111\",                            |
|                                                                       |
| \"receiver_account_holder_name\": \"John Doe\",                       |
|                                                                       |
| \"receiver_iban\": \"TR06001340000058\",                              |
|                                                                       |
| \"description\": \"para çekme talebi\",                               |
|                                                                       |
| \"amount\": 0,                                                        |
|                                                                       |
| \"currency_code\": \"TRY\",                                           |
|                                                                       |
| \"is_save_bank_account\": false,                                      |
|                                                                       |
| \"bank_account_name\": \"string\",                                    |
|                                                                       |
| \"hash_key\": \"string\"                                              |
|                                                                       |
| }                                                                     |
+-----------------------------------------------------------------------+
| **Response**                                                          |
+-----------------------------------------------------------------------+
| {                                                                     |
|                                                                       |
| \"status\": 0,                                                        |
|                                                                       |
| \"code\": \"100\",                                                    |
|                                                                       |
| \"message\": \"İşlem başarılı\",                                      |
|                                                                       |
| \"payload\": {                                                        |
|                                                                       |
| \"transaction_id\": \"0\",                                            |
|                                                                       |
| \"ext_transaction_id\": null,                                         |
|                                                                       |
| \"transaction_amount\": 3.0000,                                       |
|                                                                       |
| \"transaction_fee_amount\": 0.0,                                      |
|                                                                       |
| \"previous_amount\": 0.0,                                             |
|                                                                       |
| \"wallet_info\": {                                                    |
|                                                                       |
| \"id\": \"886855225643543543634088461\",                              |
|                                                                       |
| \"name\": \"\",                                                       |
|                                                                       |
| \"account_number\": \"67678682294561\",                               |
|                                                                       |
| \"account_type\": \"Personal\",                                       |
|                                                                       |
| \"created_date_utc\": \"2022-08-08T08:06:50.289429+00:00\",           |
|                                                                       |
| \"number\": \"96297830\",                                             |
|                                                                       |
| \"phone_country_code\": null,                                         |
|                                                                       |
| \"phone_number\": null,                                               |
|                                                                       |
| \"email\": null,                                                      |
|                                                                       |
| \"total_balance\": 4.25,                                              |
|                                                                       |
| \"monthly_incoming_total\": 0.0,                                      |
|                                                                       |
| \"monthly_outgoing_total\": 0.0,                                      |
|                                                                       |
| \"access_level_status_id\": 1,                                        |
|                                                                       |
| \"access_level_status\": \"Aktif\",                                   |
|                                                                       |
| \"payment_balance\": {                                                |
|                                                                       |
| \"available\": 0.00,                                                  |
|                                                                       |
| \"unavailable\": 0.00                                                 |
|                                                                       |
| },                                                                    |
|                                                                       |
| \"cash_balance\": {                                                   |
|                                                                       |
| \"available\": 0.25,                                                  |
|                                                                       |
| \"unavailable\": 4.00                                                 |
|                                                                       |
| },                                                                    |
|                                                                       |
| \"transaction_limits\": {                                             |
|                                                                       |
| \"max_balance\": 1000000.0000,                                        |
|                                                                       |
| \"topup_credit_limit\": 999993.0000,                                  |
|                                                                       |
| \"topup_cash_limit\": 999993.0000,                                    |
|                                                                       |
| \"withdrawal_limit\": 999998.7000,                                    |
|                                                                       |
| \"payment_limit\": 999997.0000,                                       |
|                                                                       |
| \"wallet_to_wallet_limit\": 1000000.0000                              |
|                                                                       |
| },                                                                    |
|                                                                       |
| \"kyc_level_status\": null,                                           |
|                                                                       |
| \"currency_code\": \"TRY\",                                           |
|                                                                       |
| \"user_kyc_info\": null,                                              |
|                                                                       |
| \"is_topup_default\": false,                                          |
|                                                                       |
| \"tax_number\": null,                                                 |
|                                                                       |
| \"loyalty_record_required\": false                                    |
|                                                                       |
| }                                                                     |
|                                                                       |
| }                                                                     |
+-----------------------------------------------------------------------+

## **Send Money To Bank Account**

Sözleşmeli hesap sahibi kullanıcıların ilgili banka hesabına para
transferi yapmak için endpoint ve http metod bilgisi aşağıda
verilmiştir.

**(POST)**

**Endpoint:** /v1/Transaction/SendMoneyToBankAccount

### 

### İstek Parametreleri 

  ---------------------------------------------------------------------------------
  **Alan Adı**                     **Tipi**    **Zorunlu   **Açıklama**
                                               Mu?**       
  -------------------------------- ----------- ----------- ------------------------
  sender_wallet_number             String      Evet        Gönderici Cüzdan
                                                           Numarası

  ext_transaction_id               String      Evet        İşlem Id (Benzersiz
                                                           Olmalı)

  receiver_account_holder_name     String      Evet        Alıcı Hesap Sahibinin
                                                           Adı Soyadı

  receiver_iban                    String      Evet        Alıcı IBAN Numarası

  receiver_national_id_or_tax_no   String      Evet        Alıcının TCKN\'si veya
                                                           VKN\'si

  description                      String      Hayır       Açıklama

  amount                           Decimal     Evet        İşlem Tutarı

  currency_code                    String      Evet        Para Birimi

  hash_key                         String      Hayır       Hash Anahtarı
  ---------------------------------------------------------------------------------

### 

### Dönüş Parametreleri

  -------------------------------------------------------------------------
  **Alan Adı**              **Tipi**          **Açıklama**
  ------------------------- ----------------- -----------------------------
  status                    Integer           İşlem Statüsü

  code                      String            Kod

  message                   String            Mesaj

  payload                   Object            Veri

  transaction_id            String            İşlem ID

  ext_transaction_id        String            İşlem ID Numarası

  transaction_amount        Decimal           İşlem Tutarı

  transaction_fee_amount    Decimal           İşlem Ücret Tutarı

  previous_amount           Decimal           Önceki Tutar

  wallet_info               Object            Cüzdan Detay

  id                        String            Cüzdan Id

  name                      String            Cüzdan Adı

  account_number            String            Hesap Numarası

  account_type              String            Hesap Tipi

  created_date_utc          String            Oluşturma Tarihi

  number                    String            Cüzdan Numarası

  phone_country_code        String            Ülke Telefon Kodu

  phone_number              String            Telefon Numarası

  email                     String            E-Posta

  total_balance             Decimal           Toplam Miktar

  monthly_incoming_total    Decimal           Aylık Hesaba Gelen Bakiye

  monthly_outgoing_total    Decimal           Aylık Hesaba Giden Bakiye

  access_level_status_id    Integer           Hesap Durumu ID

  access_level_status       String            Hesap Durumu (Aktif/Pasif)

  payment_balance           Object            Ödeme Bakiyesi

  available                 Decimal           Ödeme Bakiyesi / Kullanıma
                                              Uygun Olan Bakiye

  unavailable               Decimal           Ödeme Bakiyesi / Kullanıma
                                              Uygun Olmayan Bakiye

  cash_balance              Object            Nakit Bakiye

  available                 Decimal           Nakit Bakiye / Kullanıma
                                              Uygun Bakiye

  unavailable               Decimal           Nakit Bakiye / Kullanıma
                                              Uygun Olmayan Bakiye

  transaction_limits        Object            İşlem Limitleri

  max_balance               Decimal           Maksimum Bakiye

  topup_credit_limit        Decimal           Kredi Kartıyla Para Yükleme
                                              Limiti

  topup_cash_limit          Decimal           Nakit Yüklenebilecek Bakiye
                                              Limiti

  withdrawal_limit          Decimal           Çekim Limiti

  payment_limit             Decimal           Ödeme Limiti

  wallet_to_wallet_limit    Decimal           Cüzdanlar Arası Yapılabilecek
                                              Transfer Limiti

  kyc_level_status          String            KYC Seviye Statüsü

  currency_code             String            Para Birimi

  user_kyc_info             String            KYC Detayı

  is_topup_default          Boolean           Para Yükleme Default mu ?

  tax_number                String            Vergi Numarası

  loyalty_record_required   Boolean           
  -------------------------------------------------------------------------

### Örnek:

+-----------------------------------------------------------------------+
| **Request (POST)**                                                    |
+=======================================================================+
| {                                                                     |
|                                                                       |
| \"sender_wallet_number\":\"123456789\",                               |
|                                                                       |
| \"ext_transaction_id\":\"20351400\",                                  |
|                                                                       |
| \"receiver_account_holder_name\":\"XXXX XXXX\",                       |
|                                                                       |
| \"receiver_iban\":\"TR1XXX062000XXX0000XXXXXXX\",                     |
|                                                                       |
| \"receiver_national_id_or_tax_no\":\"5XX6X70XXX0\",                   |
|                                                                       |
| \"description\":\"Sipay para gönderimi\",                             |
|                                                                       |
| \"amount\":1,                                                         |
|                                                                       |
| \"currency_code\":\"TRY\",                                            |
|                                                                       |
| \"hash_key\":\"\"                                                     |
|                                                                       |
| }                                                                     |
+-----------------------------------------------------------------------+
| **Response**                                                          |
+-----------------------------------------------------------------------+
| {                                                                     |
|                                                                       |
| \"status\": 0,                                                        |
|                                                                       |
| \"code\": \"100\",                                                    |
|                                                                       |
| \"message\": \"İşlem başarılı\",                                      |
|                                                                       |
| \"payload\": {                                                        |
|                                                                       |
| \"transaction_id\": \"0\",                                            |
|                                                                       |
| \"ext_transaction_id\": null,                                         |
|                                                                       |
| \"transaction_amount\": 1.0000,                                       |
|                                                                       |
| \"transaction_fee_amount\": 0.0,                                      |
|                                                                       |
| \"previous_amount\": 0.0,                                             |
|                                                                       |
| \"wallet_info\": {                                                    |
|                                                                       |
| \"id\": \"88685522566315561564088461\",                               |
|                                                                       |
| \"name\": \"\",                                                       |
|                                                                       |
| \"account_number\": \"6123156294561\",                                |
|                                                                       |
| \"account_type\": \"Personal\",                                       |
|                                                                       |
| \"created_date_utc\": \"2022-08-08T08:06:50.289429+00:00\",           |
|                                                                       |
| \"number\": \"96297830\",                                             |
|                                                                       |
| \"phone_country_code\": null,                                         |
|                                                                       |
| \"phone_number\": null,                                               |
|                                                                       |
| \"email\": null,                                                      |
|                                                                       |
| \"total_balance\": 1.25,                                              |
|                                                                       |
| \"monthly_incoming_total\": 0.0,                                      |
|                                                                       |
| \"monthly_outgoing_total\": 0.0,                                      |
|                                                                       |
| \"access_level_status_id\": 1,                                        |
|                                                                       |
| \"access_level_status\": \"Aktif\",                                   |
|                                                                       |
| \"payment_balance\": {                                                |
|                                                                       |
| \"available\": 0.00,                                                  |
|                                                                       |
| \"unavailable\": 0.00                                                 |
|                                                                       |
| },                                                                    |
|                                                                       |
| \"cash_balance\": {                                                   |
|                                                                       |
| \"available\": 0.25,                                                  |
|                                                                       |
| \"unavailable\": 1.00                                                 |
|                                                                       |
| },                                                                    |
|                                                                       |
| \"transaction_limits\": {                                             |
|                                                                       |
| \"max_balance\": 1000000.0000,                                        |
|                                                                       |
| \"topup_credit_limit\": 999996.0000,                                  |
|                                                                       |
| \"topup_cash_limit\": 999996.0000,                                    |
|                                                                       |
| \"withdrawal_limit\": 999998.7000,                                    |
|                                                                       |
| \"payment_limit\": 999997.0000,                                       |
|                                                                       |
| \"wallet_to_wallet_limit\": 1000000.0000                              |
|                                                                       |
| },                                                                    |
|                                                                       |
| \"kyc_level_status\": null,                                           |
|                                                                       |
| \"currency_code\": \"TRY\",                                           |
|                                                                       |
| \"user_kyc_info\": null,                                              |
|                                                                       |
| \"is_topup_default\": false,                                          |
|                                                                       |
| \"tax_number\": null,                                                 |
|                                                                       |
| \"loyalty_record_required\": false                                    |
|                                                                       |
| }                                                                     |
|                                                                       |
| }                                                                     |
|                                                                       |
| }                                                                     |
+-----------------------------------------------------------------------+

## **Business To Business Transfer**

Kurumsal bir hesabın Kurumsal cüzdana yapmış olduğu para transferi ile
ilgili endpoint ve http metod bilgisi aşağıda verilmiştir.

**(POST)**

**Endpoint:** /v1/Transaction/BusinessToBusinessTransfer

### 

### İstek Parametreleri 

  -----------------------------------------------------------------------------
  **Alan Adı**             **Tipi**         **Zorunlu    **Açıklama**
                                            Mu?**        
  ------------------------ ---------------- ------------ ----------------------
  sender_wallet_number     String           Evet         Para Göndermek İsteyen
                                                         Kullanıcının Cüzdan
                                                         Numarası

  ext_transaction_id       String           Evet         İşlem Id (Benzersiz
                                                         Olmalı)

  currency_code            String           Evet         Para Birimi

  amount                   Decimal          Evet         İşlem Tutarı

  description              String           Hayır        Açıklama

  receiver_wallet_number   String           Evet         Alıcı Cüzdan Numarası
  -----------------------------------------------------------------------------

### Dönüş Parametreleri

  -------------------------------------------------------------------------
  **Alan Adı**              **Tipi**                **Açıklama**
  ------------------------- ----------------------- -----------------------
  status                    Integer                 İşlem Statüsü

  code                      String                  Kod

  message                   String                  Mesaj

  payload                   Object                  Veri

  transaction_id            String                  İşlem ID

  transaction_amount        Decimal                 İşlem Tutarı

  receiver_first_name       String                  Alıcı Adı

  receiver_last_name        String                  Alıcı Soyadı

  receiver_account_number   String                  Alıcı Hesap Numarası

  receiver_wallet_number    String                  Alıcı Cüzdan Numarası

  sender_wallet_info        Object                  Gönderici Cüzdan Detayı

  id                        String                  Cüzdan Id

  name                      String                  Cüzdan Adı

  account_number            String                  Hesap Numarası

  account_type              String                  Hesap Tipi

  created_date_utc          String                  Oluşturma Tarihi

  number                    String                  Cüzdan Numarası

  phone_country_code        String                  Ülke Telefon Kodu

  phone_number              String                  Telefon Numarası

  email                     String                  E-Posta

  total_balance             Decimal                 Toplam Miktar

  monthly_incoming_total    Decimal                 Aylık Hesaba Gelen
                                                    Bakiye

  monthly_outgoing_total    Decimal                 Aylık Hesaba Giden
                                                    Bakiye

  access_level_status_id    Integer                 Hesap Durumu ID

  access_level_status       String                  Hesap Durumu
                                                    (Aktif/Pasif)

  payment_balance           Object                  Ödeme Bakiyesi

  available                 Decimal                 Ödeme Bakiyesi /
                                                    Kullanıma Uygun Olan
                                                    Bakiye

  unavailable               Decimal                 Ödeme Bakiyesi /
                                                    Kullanıma Uygun Olmayan
                                                    Bakiye

  cash_balance              Object                  Nakit Bakiye

  available                 Decimal                 Nakit Bakiye /
                                                    Kullanıma Uygun Bakiye

  unavailable               Decimal                 Nakit Bakiye /
                                                    Kullanıma Uygun Olmayan
                                                    Bakiye

  transaction_limits        Object                  İşlem Limitleri

  max_balance               Decimal                 Maksimum Bakiye

  topup_credit_limit        Decimal                 Kredi Kartıyla Para
                                                    Yükleme Limiti

  topup_cash_limit          Decimal                 Nakit Yüklenebilecek
                                                    Bakiye Limiti

  withdrawal_limit          Decimal                 Çekim Limiti

  payment_limit             Decimal                 Ödeme Limiti

  wallet_to_wallet_limit    Decimal                 Cüzdanlar Arası
                                                    Yapılabilecek Transfer
                                                    Limiti

  kyc_level_status          String                  KYC Seviye Statüsü

  currency_code             String                  Para Birimi

  user_kyc_info             String                  KYC Detayı

  is_topup_default          Boolean                 Para Yükleme Default mu
                                                    ?

  tax_number                String                  Vergi Numarası

  loyalty_record_required   Boolean                 
  -------------------------------------------------------------------------

### Örnek:

+-----------------------------------------------------------------------+
| **Request (POST)**                                                    |
+=======================================================================+
| {                                                                     |
|                                                                       |
| \"sender_wallet_number\": \"355851155\",                              |
|                                                                       |
| \"amount\": 1,                                                        |
|                                                                       |
| \"currency_code\": \"TRY\",                                           |
|                                                                       |
| \"receiver_wallet_number\": \"854543559\",                            |
|                                                                       |
| \"ext_transaction_id\": \"1555577845411\",                            |
|                                                                       |
| \"description\": \"B2B \"                                             |
|                                                                       |
| }                                                                     |
+-----------------------------------------------------------------------+
| **Response**                                                          |
+-----------------------------------------------------------------------+
| {                                                                     |
|                                                                       |
| \"status\": 0,                                                        |
|                                                                       |
| \"code\": \"100\",                                                    |
|                                                                       |
| \"message\": \"İşlem başarılı\",                                      |
|                                                                       |
| \"payload\": {                                                        |
|                                                                       |
| \"transaction_id\": \"3158192056038976525\",                          |
|                                                                       |
| \"transaction_amount\": 1.0,                                          |
|                                                                       |
| \"receiver_first_name\": \"\",                                        |
|                                                                       |
| \"receiver_last_name\": \"\",                                         |
|                                                                       |
| \"receiver_account_number\": \"0102SPYW\",                            |
|                                                                       |
| \"receiver_wallet_number\": \"814043299\",                            |
|                                                                       |
| \"sender_wallet_info\": {                                             |
|                                                                       |
| \"id\": \"7503775172255149069\",                                      |
|                                                                       |
| \"name\": \"\",                                                       |
|                                                                       |
| \"account_number\": \"SIPAYTEST0102\",                                |
|                                                                       |
| \"account_type\": \"Business\",                                       |
|                                                                       |
| \"created_date_utc\": \"2022-01-07T12:06:20.4872807+00:00\",          |
|                                                                       |
| \"number\": \"355831156\",                                            |
|                                                                       |
| \"phone_country_code\": null,                                         |
|                                                                       |
| \"phone_number\": null,                                               |
|                                                                       |
| \"email\": null,                                                      |
|                                                                       |
| \"total_balance\": 330.91,                                            |
|                                                                       |
| \"monthly_incoming_total\": 0.0,                                      |
|                                                                       |
| \"monthly_outgoing_total\": 0.0,                                      |
|                                                                       |
| \"access_level_status_id\": 1,                                        |
|                                                                       |
| \"access_level_status\": \"Aktif\",                                   |
|                                                                       |
| \"payment_balance\": {                                                |
|                                                                       |
| \"available\": 10000.00,                                              |
|                                                                       |
| \"unavailable\": 0.00                                                 |
|                                                                       |
| },                                                                    |
|                                                                       |
| \"cash_balance\": {                                                   |
|                                                                       |
| \"available\": 1000.91,                                               |
|                                                                       |
| \"unavailable\": 327.00                                               |
|                                                                       |
| },                                                                    |
|                                                                       |
| \"transaction_limits\": {                                             |
|                                                                       |
| \"max_balance\": 1000.0000,                                           |
|                                                                       |
| \"topup_credit_limit\": 1000.0000,                                    |
|                                                                       |
| \"topup_cash_limit\": 1000.0000,                                      |
|                                                                       |
| \"withdrawal_limit\": 1000.0000,                                      |
|                                                                       |
| \"payment_limit\": 1000.0000,                                         |
|                                                                       |
| \"wallet_to_wallet_limit\": 1000.0000                                 |
|                                                                       |
| },                                                                    |
|                                                                       |
| \"kyc_level_status\": null,                                           |
|                                                                       |
| \"currency_code\": \"TRY\",                                           |
|                                                                       |
| \"user_kyc_info\": null,                                              |
|                                                                       |
| \"is_topup_default\": false,                                          |
|                                                                       |
| \"tax_number\": null,                                                 |
|                                                                       |
| \"loyalty_record_required\": false                                    |
|                                                                       |
| }                                                                     |
|                                                                       |
| }                                                                     |
|                                                                       |
| }                                                                     |
+-----------------------------------------------------------------------+

## 

## **Business To Personal Transfer**

Kurumsal bir hesabın bireysel cüzdana yapmış olduğu para transferi ile
ilgili endpoint ve http metod bilgisi aşağıda verilmiştir.

**(POST)**

**Endpoint:** /v1/Transaction/BusinessToPersonalTransfer

### İstek Parametreleri 

  ------------------------------------------------------------------------------
  **Alan Adı**             **Tipi**         **Zorunlu   **Açıklama**
                                            Mu?**       
  ------------------------ ---------------- ----------- ------------------------
  sender_wallet_number     String           Evet        Para Göndermek İsteyen
                                                        Kullanıcının Cüzdan
                                                        Numarası

  ext_transaction_id       String           Evet        İşlem Id (Benzersiz
                                                        Olmalı)

  currency_code            String           Evet        Para Birimi

  amount                   Decimal          Evet        İşlem Tutarı

  description              String           Hayır       Açıklama

  receiver_wallet_number   String           Hayır       Alıcı Cüzdan Numarası
  ------------------------------------------------------------------------------

### Dönüş Parametreleri

  -------------------------------------------------------------------------
  **Alan Adı**              **Tipi**                **Açıklama**
  ------------------------- ----------------------- -----------------------
  status                    Integer                 İşlem Statüsü

  code                      String                  Kod

  message                   String                  Mesaj

  payload                   Object                  Veri

  transaction_id            String                  İşlem ID

  transaction_amount        Decimal                 İşlem Tutarı

  receiver_first_name       String                  Alıcı Adı

  receiver_last_name        String                  Alıcı Soyadı

  receiver_account_number   String                  Alıcı Hesap Numarası

  receiver_wallet_number    String                  Alıcı Cüzdan Numarası

  sender_wallet_info        Object                  Gönderici Cüzdan Detayı

  id                        String                  Cüzdan Id

  name                      String                  Cüzdan Adı

  account_number            String                  Hesap Numarası

  account_type              String                  Hesap Tipi

  created_date_utc          String                  Oluşturma Tarihi

  number                    String                  Cüzdan Numarası

  phone_country_code        String                  Ülke Telefon Kodu

  phone_number              String                  Telefon Numarası

  email                     String                  E-Posta

  total_balance             Decimal                 Toplam Miktar

  monthly_incoming_total    Decimal                 Aylık Hesaba Gelen
                                                    Bakiye

  monthly_outgoing_total    Decimal                 Aylık Hesaba Giden
                                                    Bakiye

  access_level_status_id    Integer                 Hesap Durumu ID

  access_level_status       String                  Hesap Durumu
                                                    (Aktif/Pasif)

  payment_balance           Object                  Ödeme Bakiyesi

  available                 Decimal                 Ödeme Bakiyesi /
                                                    Kullanıma Uygun Olan
                                                    Bakiye

  unavailable               Decimal                 Ödeme Bakiyesi /
                                                    Kullanıma Uygun Olmayan
                                                    Bakiye

  cash_balance              Object                  Nakit Bakiye

  available                 Decimal                 Nakit Bakiye /
                                                    Kullanıma Uygun Bakiye

  unavailable               Decimal                 Nakit Bakiye /
                                                    Kullanıma Uygun Olmayan
                                                    Bakiye

  transaction_limits        Object                  İşlem Limitleri

  max_balance               Decimal                 Maksimum Bakiye

  topup_credit_limit        Decimal                 Kredi Kartıyla Para
                                                    Yükleme Limiti

  topup_cash_limit          Decimal                 Nakit Yüklenebilecek
                                                    Bakiye Limiti

  withdrawal_limit          Decimal                 Çekim Limiti

  payment_limit             Decimal                 Ödeme Limiti

  wallet_to_wallet_limit    Decimal                 Cüzdanlar Arası
                                                    Yapılabilecek Transfer
                                                    Limiti

  kyc_level_status          String                  KYC Seviye Statüsü

  currency_code             String                  Para Birimi

  user_kyc_info             String                  KYC Detayı

  is_topup_default          Boolean                 Para Yükleme Default mu
                                                    ?

  tax_number                String                  Vergi Numarası

  loyalty_record_required   Boolean                 
  -------------------------------------------------------------------------

### Örnek:

+-----------------------------------------------------------------------+
| **Request (POST)**                                                    |
+=======================================================================+
| {                                                                     |
|                                                                       |
| \"sender_wallet_number\": \"355851155\",                              |
|                                                                       |
| \"amount\": 1,                                                        |
|                                                                       |
| \"currency_code\": \"TRY\",                                           |
|                                                                       |
| \"receiver_wallet_number\": \"854543559\",                            |
|                                                                       |
| \"ext_transaction_id\": \"1555577845411\",                            |
|                                                                       |
| \"hash_key\": \"\",                                                   |
|                                                                       |
| \"description\": \"P2B \"                                             |
|                                                                       |
| }                                                                     |
+-----------------------------------------------------------------------+
| **Response**                                                          |
+-----------------------------------------------------------------------+
| {{                                                                    |
|                                                                       |
| \"status\": 0,                                                        |
|                                                                       |
| \"code\": \"100\",                                                    |
|                                                                       |
| \"message\": \"İşlem başarılı\",                                      |
|                                                                       |
| \"payload\": {                                                        |
|                                                                       |
| \"transaction_id\": \"3158192056038976525\",                          |
|                                                                       |
| \"transaction_amount\": 1.0,                                          |
|                                                                       |
| \"receiver_first_name\": \"\",                                        |
|                                                                       |
| \"receiver_last_name\": \"\",                                         |
|                                                                       |
| \"receiver_account_number\": \"0102SPYW\",                            |
|                                                                       |
| \"receiver_wallet_number\": \"814043299\",                            |
|                                                                       |
| \"sender_wallet_info\": {                                             |
|                                                                       |
| \"id\": \"7503775172255149069\",                                      |
|                                                                       |
| \"name\": \"\",                                                       |
|                                                                       |
| \"account_number\": \"SIPAYTEST0102\",                                |
|                                                                       |
| \"account_type\": \"Business\",                                       |
|                                                                       |
| \"created_date_utc\": \"2022-01-07T12:06:20.4872807+00:00\",          |
|                                                                       |
| \"number\": \"355831156\",                                            |
|                                                                       |
| \"phone_country_code\": null,                                         |
|                                                                       |
| \"phone_number\": null,                                               |
|                                                                       |
| \"email\": null,                                                      |
|                                                                       |
| \"total_balance\": 330.91,                                            |
|                                                                       |
| \"monthly_incoming_total\": 0.0,                                      |
|                                                                       |
| \"monthly_outgoing_total\": 0.0,                                      |
|                                                                       |
| \"access_level_status_id\": 1,                                        |
|                                                                       |
| \"access_level_status\": \"Aktif\",                                   |
|                                                                       |
| \"payment_balance\": {                                                |
|                                                                       |
| \"available\": 10000.00,                                              |
|                                                                       |
| \"unavailable\": 0.00                                                 |
|                                                                       |
| },                                                                    |
|                                                                       |
| \"cash_balance\": {                                                   |
|                                                                       |
| \"available\": 1000.91,                                               |
|                                                                       |
| \"unavailable\": 327.00                                               |
|                                                                       |
| },                                                                    |
|                                                                       |
| \"transaction_limits\": {                                             |
|                                                                       |
| \"max_balance\": 1000.0000,                                           |
|                                                                       |
| \"topup_credit_limit\": 1000.0000,                                    |
|                                                                       |
| \"topup_cash_limit\": 1000.0000,                                      |
|                                                                       |
| \"withdrawal_limit\": 1000.0000,                                      |
|                                                                       |
| \"payment_limit\": 1000.0000,                                         |
|                                                                       |
| \"wallet_to_wallet_limit\": 1000.0000                                 |
|                                                                       |
| },                                                                    |
|                                                                       |
| \"kyc_level_status\": null,                                           |
|                                                                       |
| \"currency_code\": \"TRY\",                                           |
|                                                                       |
| \"user_kyc_info\": null,                                              |
|                                                                       |
| \"is_topup_default\": false,                                          |
|                                                                       |
| \"tax_number\": null,                                                 |
|                                                                       |
| \"loyalty_record_required\": false                                    |
|                                                                       |
| }                                                                     |
|                                                                       |
| }                                                                     |
|                                                                       |
| }                                                                     |
+-----------------------------------------------------------------------+

# 

# **POSTMAN KOLEKSİYONU**

Business API Postman koleksiyonunu buradan indirebilirsiniz:

![](media/image3.emf) (Görsele iki kere tıkladığınız zaman dosya açılır)

# **Dekont**

## **Transaction Receipt (Dekont)**

Dekont çıktısı için ilgili endpoint ve http metod bilgisi aşağıda
verilmiştir.

**(POST)**

**Endpoint:** v1/transactiondata/transactionreceipt

### İstek Parametreleri

  -----------------------------------------------------------------------
  **Alan Adı**      **Tipi**          **Zorunlu Mu?**   **Açıklama**
  ----------------- ----------------- ----------------- -----------------
  id                String            Evet              İşlem Numarası

  -----------------------------------------------------------------------

**Örnek Dönüş Parametresi ;**

![metin, ekran görüntüsü, yazı tipi, tasarım içeren bir resim Açıklama
otomatik olarak
oluşturuldu](media/image4.jpg){width="4.891666666666667in"
height="2.466454505686789in"}

# **Transaction Data**

## **Summary Record By Filter**

Tüm işlem geçmişini listelemek için kullanılan ilgili endpoint ve http
metod bilgisi aşağıda verilmiştir.

**(POST)**

**Endpoint:** v1/TransactionData/SummaryRecordByFilter

### İstek Parametreleri 

  -------------------------------------------------------------------------------
  **Alan Adı**              **Tipi**         **Zorunlu   **Açıklama**
                                             Mu?**       
  ------------------------- ---------------- ----------- ------------------------
  page_size                 Integer          Hayır       Sayfa Boyutu

  page_index                Integer          Hayır       Sayfa Dizini

  order_column              String           Evet        Sayfa Sütunu

  order_by                  String           Hayır       Sayfa Tarafından

  id                        Integer          Hayır       Id

  ext_transaction_id        String           Hayır       İşlem Id (Benzersiz
                                                         Olmalı)

  tenant_id                 Integer          Hayır       Tenant Id'si

  wallet_id                 Integer          Hayır       Cüzdan Id'si

  process_level_status_id   Integer          Hayır       İşlem Durum Id'si

  transaction_type_code     Integer          Hayır       İşlem Tipi Kodu

  to_wallet_id              Integer          Hayır       Cüzdan Id'si

  currency_code             String\[\]       Hayır       Para Birimi

  from_account_number       String           Hayır       Hesap Numarasından Gelen

  from_account_type_Id      Integer          Hayır       Hesap Tipi ID'sinden
                                                         Gelen

  from_account_Id           Integer          Hayır       Hesap ID\'sinden Gelen

  from_wallet_number        String           Hayır       Cüzdan Numarasından
                                                         Gelen

  to_account_type_Id        Integer          Hayır       Hesap Tipi Id'sinden
                                                         Gelen

  to_account_Id             Integer          Hayır       Hesap Id'sinden Gelen

  to_account_number         String           Hayır       Hesap Numarasına

  to_wallet_number          String           Hayır       Cüzdan Numarasına

  from_description          String           Hayır       Gelen Açıklama

  to_description            String           Hayır       Gönderilen Açıklama

  transaction_direction     String           Hayır       İşlem Yönlendirme

  start_date                String           Hayır       Başlangıç Tarihi

  end_date                  String           Hayır       Bitiş Tarihi

  min_amount                Decimal          Hayır       Minimum Tutar

  max_amount                Decimal          Hayır       Maksimum Tutar

  media_identifier          String           Hayır       Ortam Tanımlayıcısı

  provider_id               String           Hayır       Sağlayıcı Id'si
  -------------------------------------------------------------------------------

### Dönüş Parametreleri

  ------------------------------------------------------------------------------------------------------------------------
  **Alan Adı**                               **Tipi**                **Açıklama**                  
  ------------------------------------------ ----------------------- ----------------------------- -----------------------
  status                                     Integer                 İşlem Statüsü                 

  code                                       String                  Kod                           

  message                                    String                  Mesaj                         

  payload                                    Object                  Veri                          

  results                                    Object                  Sonuç                         

  id                                         String                  Id                            

  tenant_id                                  String                  Tenant Id'si                  

  tx_group_correlation_id                    String                  Korelasyon Grup ID            

  tx_ref_correlation_id                      String                  Referans Korelasyon ID        

  wallet_id                                  String                  Cüzdan Id'si                  

  transaction_type_id                        Integer                 İşlem Tipi ID\'si             

  transaction_type                           String                  İşlem Tipi                    

  transaction_status_id                      Integer                 İşlem Statüsü ID\'si          

  transaction_status                         String                  İşlem Statüsü                 

  result_code                                String                  Sonuç Kodu                    

  tx_additional_data_json                    String\[\]              Eklenilen Json Data\'sı       

  created_date_utc                           String                  Oluşturulma Tarihi            

  updated_date_utc                           String                                                Güncellenme Tarihi

  completed_date_utc                         String                  Tamamlanma Tarihi             

  financial_process_completed_date_utc       String                  Finansallaştığı Tarih         

  is_financial_process_completed             Boolean                 Finansallaşma Süreci          
                                                                     Tamamlandı mı ?               

  to_wallet_id                               String                  Cüzdan Id'sine                

  tx_base_amount                             Decimal                 Vergi Metrahı                 

  tx_additional_fee                          Decimal                 Komisyon Ücreti               

  tx_amount_with_additional_fee              Decimal                 Komisyon Eklenmiş Ücret       
                                                                     Miktarı                       

  currency_code                              String                  Para Birimi                   

  tx_end_user_preview_json                   String                  Son Kullanıcı Json Önizlemesi 

  tx_pre_financial_acquired_record_json      String                  Ön Finansallaşma Kayıtları    
                                                                     Json                          

  tx_financial_acquired_record_json          String                  Finansallaşma Kayıtları Json  

  from_description                           String                  Gelen Açıklama                

  to_description                             String                  Gönderilen Açıklama           

  kyc_level_id                               Integer                 KYC Seviyesi ID\'si           

  from_account_type_Id                       Integer                 Hesap Tipi ID\'sinden Gelen   

  from_account_Id                            String                  Hesap ID\'sinden Gelen        

  from_wallet_number                         String                  Cüzdan Numarasından Gelen     

  from_account_number                        String                  Hesap Numarasından Gelen      

  to_account_number                          String                  Hesap Numarasına              

  to_account_type_Id                         Integer                 Hesap Tipi ID'sine            

  to_account_Id                              String                  Hesap Id'sine                 

  to_wallet_number                           String                  Cüzdan Numarasına             

  is_need_settlement                         Boolean                 Hak edişe İhtiyaç var         
                                                                     mı?(Evet/Hayır)(true/false)   

  settlement_day                             String                  Hak edişe Kalan Gün           

  ext_transaction_id                         String                  İşlem ID'si                   

  from_user_kyc_info                         String                  Kullanıcıdan Gelen Kyc Detay  

  to_user_kyc_info                           String                  Kullanıcıdan Giden Kyc Detayı 

  source_type                                String                  Kaynak Tipi                   

  channel_type                               String                  Kanal Tipi                    

  media_identifier                           String                  Ortam Tanımlayıcısı           

  terminal_no                                String                  Terminal Numarası             

  media_type                                 String                  Ortam Tipi                    

  provider_id                                String                  Sağlayıcı Id'si               

  to_account_tx_base_amount                  Decimal                                               

  to_account_tx_additional_fee               Decimal                                               

  to_account_tx_amount_with_additional_fee   Decimal                                               

  page_index                                 Integer                 Sayfa Dizini                  

  last_row_index                             Integer                 Son Satır Dizini              

  page_count                                 Integer                 Sayfa Sayısı                  

  page_size                                  Integer                 Sayfa Boyutu                  

  row_count                                  Integer                 Satır Sayısı                  

  order_column                               String                  Sıralama Yapılacak Kolon      

  order_by                                   String                  Sıralama                      
  ------------------------------------------------------------------------------------------------------------------------

### Örnek:

+-----------------------------------------------------------------------+
| **Request (POST)**                                                    |
+=======================================================================+
| {                                                                     |
|                                                                       |
| \"id\": 0,                                                            |
|                                                                       |
| \"ext_transaction_id\": \"\",                                         |
|                                                                       |
| \"tenant_id\": 0,                                                     |
|                                                                       |
| \"wallet_id\": 0,                                                     |
|                                                                       |
| \"process_level_status_id\": 60,                                      |
|                                                                       |
| \"transaction_type_code\": 0,                                         |
|                                                                       |
| \"to_wallet_id\": 0,                                                  |
|                                                                       |
| \"currency_code\": \[\"TRY\"\],                                       |
|                                                                       |
| \"from_account_number\": \"\",                                        |
|                                                                       |
| \"from_account_type_Id\": 0,                                          |
|                                                                       |
| \"from_account_Id\": 0,                                               |
|                                                                       |
| \"from_wallet_number\": \"\",                                         |
|                                                                       |
| \"to_account_type_Id\": 0,                                            |
|                                                                       |
| \"to_account_Id\": 0,                                                 |
|                                                                       |
| \"to_account_number\": \"\",                                          |
|                                                                       |
| \"to_wallet_number\": \"\",                                           |
|                                                                       |
| \"from_description\": \"\",                                           |
|                                                                       |
| \"to_description\": \"\",                                             |
|                                                                       |
| \"transaction_direction\": \"\",                                      |
|                                                                       |
| \"start_date\": \"\",                                                 |
|                                                                       |
| \"end_date\": \"\",                                                   |
|                                                                       |
| \"min_amount\": 0,                                                    |
|                                                                       |
| \"max_amount\": 0,                                                    |
|                                                                       |
| \"media_identifier\": \"\",                                           |
|                                                                       |
| \"provider_id\": \"\",                                                |
|                                                                       |
| \"is_media_identifier_used\": 0,                                      |
|                                                                       |
| \"transaction_type_code_list\": \[                                    |
|                                                                       |
| 0                                                                     |
|                                                                       |
| \],                                                                   |
|                                                                       |
| \"page_size\": 100,                                                   |
|                                                                       |
| \"page_index\": 0,                                                    |
|                                                                       |
| \"order_column\": \"Id\",                                             |
|                                                                       |
| \"order_by\": \"asc\",                                                |
|                                                                       |
| \"transaction_group\": 0,                                             |
|                                                                       |
| \"transaction_type_codes\": \"\",                                     |
|                                                                       |
| \"is_local\": 0                                                       |
|                                                                       |
| }                                                                     |
+-----------------------------------------------------------------------+
| **Response**                                                          |
+-----------------------------------------------------------------------+
| {                                                                     |
|                                                                       |
| \"status\": 0,                                                        |
|                                                                       |
| \"code\": null,                                                       |
|                                                                       |
| \"message\": null,                                                    |
|                                                                       |
| \"payload\": {                                                        |
|                                                                       |
| \"results\": \[                                                       |
|                                                                       |
| {                                                                     |
|                                                                       |
| \"id\": \"12527227424023\",                                           |
|                                                                       |
| \"tenant_id\": \"5\",                                                 |
|                                                                       |
| \"tx_group_correlation_id\": \"0\",                                   |
|                                                                       |
| \"tx_ref_correlation_id\": \"0\",                                     |
|                                                                       |
| \"wallet_id\": \"46272426206222275245\",                              |
|                                                                       |
| \"transaction_type_id\": 1002,                                        |
|                                                                       |
| \"transaction_type\": \"Topup Credit Card \| IsCashinTx = true\",     |
|                                                                       |
| \"transaction_status_id\": 40,                                        |
|                                                                       |
| \"transaction_status\": \"CancelCompleted\",                          |
|                                                                       |
| \"result_code\": \"Success\",                                         |
|                                                                       |
| \"tx_additional_data_json\":                                          |
| \"{\\\"TenantId\\\":5,\\\"ExtCreditTransactionId\\\":\\\"03022021     |
| 17:21\\\",\\\"CreditCardPostTypeId\\\":\\\"b_pos_5625665ddss\\\",\\\" |
| AccountNumber\\\":\\\"ENS00012111222\\\",\\\"WalletNumber\\\":\\\"127 |
| 2712926\\\",\\\"Amount\\\":100.0,\\\"CurrencyCode\\\":\\\"TRY\\\"}\", |
|                                                                       |
| \"created_date_utc\": \"2021-08-03T14:27:37.691857Z\",                |
|                                                                       |
| \"updated_date_utc\": \"2021-12-13T12:35:35.6327799Z\",               |
|                                                                       |
| \"completed_date_utc\": \"2021-12-13T12:35:35.252742Z\",              |
|                                                                       |
| \"financial_process_completed_date_utc\": null,                       |
|                                                                       |
| \"is_financial_process_completed\": false,                            |
|                                                                       |
| \"to_wallet_id\": \"0\",                                              |
|                                                                       |
| \"tx_base_amount\": 100.00,                                           |
|                                                                       |
| \"tx_additional_fee\": -6.00,                                         |
|                                                                       |
| \"tx_amount_with_additional_fee\": 94.00,                             |
|                                                                       |
| \"currency_code\": \"TRY\",                                           |
|                                                                       |
| \"tx_end_user_preview_json\": \"\",                                   |
|                                                                       |
| \"tx_pre_financial_acquired_record_json\": null,                      |
|                                                                       |
| \"tx_financial_acquired_record_json\": null,                          |
|                                                                       |
| \"from_description\": \"\",                                           |
|                                                                       |
| \"to_description\": \"\",                                             |
|                                                                       |
| \"kyc_level_id\": 30,                                                 |
|                                                                       |
| \"from_account_type_id\": 1,                                          |
|                                                                       |
| \"from_account_id\": \"4723266248271272222\",                         |
|                                                                       |
| \"from_wallet_number\": \"1179714926\",                               |
|                                                                       |
| \"from_account_number\": \"ENS00012111222\",                          |
|                                                                       |
| \"to_account_number\": \"0\",                                         |
|                                                                       |
| \"to_account_type_id\": 0,                                            |
|                                                                       |
| \"to_account_id\": \"0\",                                             |
|                                                                       |
| \"to_wallet_number\": \"0\",                                          |
|                                                                       |
| \"is_need_settlement\": false,                                        |
|                                                                       |
| \"settlement_day\": 0,                                                |
|                                                                       |
| \"ext_transaction_id\": null,                                         |
|                                                                       |
| \"from_user_kyc_info\": null,                                         |
|                                                                       |
| \"to_user_kyc_info\": null,                                           |
|                                                                       |
| \"source_type\": null,                                                |
|                                                                       |
| \"channel_type\": null,                                               |
|                                                                       |
| \"media_identifier\": null,                                           |
|                                                                       |
| \"terminal_no\": null,                                                |
|                                                                       |
| \"media_type\": \"\",                                                 |
|                                                                       |
| \"provider_id\": null                                                 |
|                                                                       |
| \"to_account_tx_base_amount\": 3.0000,                                |
|                                                                       |
| \"to_account_tx_additional_fee\": 0.0000,                             |
|                                                                       |
| \"to_account_tx_amount_with_additional_fee\": 3.0000                  |
|                                                                       |
| },                                                                    |
|                                                                       |
| ...                                                                   |
|                                                                       |
| }                                                                     |
|                                                                       |
| \],                                                                   |
|                                                                       |
| \"page_index\": 1,                                                    |
|                                                                       |
| \"last_row_index\": 0,                                                |
|                                                                       |
| \"page_count\": 41,                                                   |
|                                                                       |
| \"page_size\": 100,                                                   |
|                                                                       |
| \"row_count\": 4001,                                                  |
|                                                                       |
| \"order_column\": \"UpdatedDateUtc\",                                 |
|                                                                       |
| \"order_by\": \"descs\"                                               |
|                                                                       |
| }                                                                     |
|                                                                       |
| }                                                                     |
+-----------------------------------------------------------------------+

## **Financial Acquired Record List By Filter**

Tüm işlem geçmişini listelemek için kullanılan ilgili endpoint ve http
metod bilgisi aşağıda verilmiştir.

**(POST)**

**Endpoint:** /v1/TransactionData/FinancialAcquiredRecordListByFilter

### İstek Parametreleri 

  -------------------------------------------------------------------------------
  **Alan Adı**              **Tipi**          **Zorunlu     **Açıklama**
                                              Mu?**         
  ------------------------- ----------------- ------------- ---------------------
  page_size                 Integer           Hayır         Sayfa Boyutu

  page_index                Integer           Hayır         Sayfa Dizini

  order_column              String            Evet          Sıralama Yapılaca
                                                            Kolon

  order_by                  String            Hayır         Sıralama

  tenant_id                 Integer           Hayır         Tenant Id'si

  wallet_id                 Integer           Hayır         Cüzdan Id'si

  process_level_status_id   Integer           Hayır         İşlem Durum Id\'si

  transaction_type_codes    Integer\[\]       Hayır         İşlem Tipi Kodu

  to_wallet_id              String            Hayır         Cüzdan ID\'si

  currency_code             String\[\]        Hayır         Para Birimi / ÖRN:
                                                            \[\"TRY\"\]

  from_account_number       String            Hayır         Hesap Numarasından
                                                            Gelen

  from_account_type_Id      Integer           Hayır         Hesap Tipi ID\'sinden
                                                            Gelen

  from_account_Id           String            Hayır         Hesap ID\'sinden
                                                            Gelen

  from_wallet_number        String            Hayır         Cüzdan Numarasından
                                                            Gelen

  to_account_type_Id        Integer           Hayır         Hesap Tipi ID\'sine

  to_account_Id             Integer           Hayır         Hesap ID\'sine

  to_account_number         String            Hayır         Hesap Numarasına

  to_wallet_number          String            Hayır         Cüzdan Numarasına

  description               String            Hayır         Açıklama

  start_date                String            Hayır         Başlangıç Tarihi

  end_date                  String            Hayır         Bitiş Tarihi
  -------------------------------------------------------------------------------

### Dönüş Parametreleri

  --------------------------------------------------------------------------------
  **Alan Adı**                             **Tipi**        **Açıklama**
  ---------------------------------------- --------------- -----------------------
  status                                   Integer         İşlem Statüsü

  code                                     String          Kod

  message                                  String          Mesaj

  payload                                  Object          Veri

  results                                  Object          Sonuç

  id                                       String          Id

  tenant_id                                String          Tenant Id'si

  record_type                              String          

  record_owner_id                          String          

  balance_movement_direction               String          

  tx_correlation_id                        String          Korelasyon Id'si

  tx_ref_correlation_id                    String          Referans Korelasyon ID

  tx_group_id                              String          Grup ID

  tx_sender_wallet_id                      String          Gönderici Cüzdan ID

  tx_receiver_wallet_id                    String          Alıcı Cüzdan ID

  tx_owner_account_type                    Integer         

  tx_owner_kyc_level                       Integer         

  commission_type_level                    Integer         

  currency                                 String          Para Birimi

  transaction_type                         String          İşlem Tipi

  current_commision_rate                   Decimal         

  current_commision_fixed_amount           Decimal         

  current_min_amount                       Decimal         

  current_max_amount                       Decimal         

  transaction_base_amount                  Decimal         

  transaction_amount_with_additional_fee   Decimal         

  total_additional_fee                     Decimal         

  commission_rate_amount                   Decimal         

  commission_fixed_amount                  Decimal         

  commission_income_amount                 Decimal         

  commission_cost_amount                   Decimal         

  commission_net_amount                    Decimal         

  balance_movement_amount                  Decimal         

  is_wallet_master_can_get_commission      Boolean         

  is_tenant_can_get_commission             Boolean         

  is_business_account_can_get_commission   Boolean         

  is_personal_account_can_get_commission   Boolean         

  tx_owner_balance_type                    Integer         

  tx_to_balance_type                       Integer         

  tx_to_pre_atran_balance_type             Integer         

  get_commission_fee_from_tx_amount        Boolean         

  balance_movement_amount_sign             Integer         

  tx_owner_additional_fee_movement_sign    Integer         

  is_need_settlement                       Boolean         

  balance_to_account_type                  Integer         

  settlement_day                           Integer         

  is_cancelled                             Boolean         

  tx_completed_date_utc                    String          

  is_atran_record_completed                Boolean         

  created_date_utc                         String          Oluşturulma Tarihi

  updated_date_utc                         String          Güncellenme Tarihi

  financial_acquired_record_json           String          Finansallaşma Kayıtları
                                                           JSON

  page_index                               Integer         Sayfa Dizini

  last_row_index                           Integer         Son Satır Dizini

  page_count                               Integer         Sayfa Sayısı

  page_size                                Integer         Sayfa Boyutu

  row_count                                Integer         Satır Sayısı

  order_column                             String          Sıralama Yapılacak
                                                           Kolon

  order_by                                 String          Sıralama
  --------------------------------------------------------------------------------

### 

### 

### Örnek:

+-----------------------------------------------------------------------+
| **Request (POST)**                                                    |
+=======================================================================+
| {                                                                     |
|                                                                       |
| \"tenant_id\": 5,                                                     |
|                                                                       |
| \"wallet_id\": 0,                                                     |
|                                                                       |
| \"process_level_status_id\": 0,                                       |
|                                                                       |
| \"transaction_type_codes\": \[1001\],                                 |
|                                                                       |
| \"to_wallet_id\": \"875811113161513293\",                             |
|                                                                       |
| \"currency_code\": \[\"TRY\"\],                                       |
|                                                                       |
| \"from_account_number\": \"\",                                        |
|                                                                       |
| \"from_account_type_Id\": 1,                                          |
|                                                                       |
| \"from_account_Id\": \"8161053541111356685\",                         |
|                                                                       |
| \"from_wallet_number\": \"\",                                         |
|                                                                       |
| \"to_account_type_Id\": 0,                                            |
|                                                                       |
| \"to_account_Id\": 0,                                                 |
|                                                                       |
| \"to_account_number\": \"\",                                          |
|                                                                       |
| \"to_wallet_number\": \"\",                                           |
|                                                                       |
| \"description\": \"\",                                                |
|                                                                       |
| \"start_date\": \"2022-06-05T14:51:01.6066667+00:00\",                |
|                                                                       |
| \"end_date\": \"\",                                                   |
|                                                                       |
| \"page_size\": 10,                                                    |
|                                                                       |
| \"page_index\": 0,                                                    |
|                                                                       |
| \"order_column\": \"Id\",                                             |
|                                                                       |
| \"order_by\": \"\"                                                    |
|                                                                       |
| }                                                                     |
+-----------------------------------------------------------------------+
| **Response**                                                          |
+-----------------------------------------------------------------------+
| {                                                                     |
|                                                                       |
| \"status\": 0,                                                        |
|                                                                       |
| \"code\": null,                                                       |
|                                                                       |
| \"message\": null,                                                    |
|                                                                       |
| \"payload\": {                                                        |
|                                                                       |
| \"results\": \[                                                       |
|                                                                       |
| {                                                                     |
|                                                                       |
| \"id\": \"21843\",                                                    |
|                                                                       |
| \"tenant_id\": \"5\",                                                 |
|                                                                       |
| \"record_type\": \"Commission\",                                      |
|                                                                       |
| \"record_owner\": \"Business\",                                       |
|                                                                       |
| \"record_owner_id\": \"8758825793660513293\",                         |
|                                                                       |
| \"balance_movement_direction\": \"\",                                 |
|                                                                       |
| \"tx_correlation_id\": \"8924702030542007309\",                       |
|                                                                       |
| \"tx_referance_corelation_id\": \"0\",                                |
|                                                                       |
| \"tx_group_id\": \"0\",                                               |
|                                                                       |
| \"tx_sender_wallet_id\": \"3481114581900911789\",                     |
|                                                                       |
| \"tx_receiver_wallet_id\": \"8758115791660513293\",                   |
|                                                                       |
| \"tx_owner_account_type\": 2,                                         |
|                                                                       |
| \"tx_owner_kyc_level\": 40,                                           |
|                                                                       |
| \"commission_type_level\": 3,                                         |
|                                                                       |
| \"currency\": \"TRY\",                                                |
|                                                                       |
| \"transaction_type\": \"B2P Send Money To Wallet \| IsCashinTx =      |
| false\",                                                              |
|                                                                       |
| \"current_commision_rate\": 0.00,                                     |
|                                                                       |
| \"current_commision_fixed_amount\": 0.00,                             |
|                                                                       |
| \"current_min_amount\": 0.00,                                         |
|                                                                       |
| \"current_max_amount\": 100000000000.00,                              |
|                                                                       |
| \"transaction_base_amount\": 800.75,                                  |
|                                                                       |
| \"transaction_amount_with_additional_fee\": 800.75,                   |
|                                                                       |
| \"total_additional_fee\": 0.00,                                       |
|                                                                       |
| \"commission_rate_amount\": 0.00,                                     |
|                                                                       |
| \"commission_fixed_amount\": 0.00,                                    |
|                                                                       |
| \"commission_income_amount\": 0.00,                                   |
|                                                                       |
| \"commission_cost_amount\": 0.00,                                     |
|                                                                       |
| \"commission_net_amount\": 0.00,                                      |
|                                                                       |
| \"balance_movement_amount\": -800.75,                                 |
|                                                                       |
| \"is_wallet_master_can_get_commission\": true,                        |
|                                                                       |
| \"is_tenant_can_get_commission\": true,                               |
|                                                                       |
| \"is_business_account_can_get_commission\": false,                    |
|                                                                       |
| \"is_personal_account_can_get_commission\": false,                    |
|                                                                       |
| \"tx_owner_balance_type\": 10,                                        |
|                                                                       |
| \"tx_to_balance_type\": 0,                                            |
|                                                                       |
| \"tx_to_pre_atran_balance_type\": 0,                                  |
|                                                                       |
| \"get_commission_fee_from_tx_amount\": false,                         |
|                                                                       |
| \"balance_movement_amount_sign\": -1,                                 |
|                                                                       |
| \"tx_owner_additional_fee_movement_sign\": 1,                         |
|                                                                       |
| \"is_need_settlement\": false,                                        |
|                                                                       |
| \"balance_to_account_type\": 1,                                       |
|                                                                       |
| \"settlement_day\": 0,                                                |
|                                                                       |
| \"is_cancelled\": false,                                              |
|                                                                       |
| \"tx_completed_date_utc\": \"2022-06-05T14:51:01.6166667+00:00\",     |
|                                                                       |
| \"is_atran_record_completed\": false,                                 |
|                                                                       |
| \"created_date_utc\": \"2022-06-05T14:51:01.6066667+00:00\",          |
|                                                                       |
| \"updated_date_utc\": null,                                           |
|                                                                       |
| \"financial_acquired_record_json\": null                              |
|                                                                       |
| }                                                                     |
|                                                                       |
| \],                                                                   |
|                                                                       |
| \"page_index\": 1,                                                    |
|                                                                       |
| \"last_row_index\": 0,                                                |
|                                                                       |
| \"page_count\": 1,                                                    |
|                                                                       |
| \"page_size\": 10,                                                    |
|                                                                       |
| \"row_count\": 1,                                                     |
|                                                                       |
| \"order_column\": \"Id\",                                             |
|                                                                       |
| \"order_by\": \"\"                                                    |
|                                                                       |
| }                                                                     |
|                                                                       |
| }                                                                     |
+-----------------------------------------------------------------------+

## 

## ***Tenant Bank***

##  **Get All**

Business hesabına para yükleyebilmek için ibanların listelendiği ilgili
endpoint ve http metod bilgisi aşağıda verilmiştir.

**(POST)**

**Endpoint:** /v1/TenantBank/GetAll

### İstek Parametreleri 

  ------------------------------------------------------------------------
  **Alan Adı**       **Tipi**          **Zorunlu     **Açıklama**
                                       Mu?**         
  ------------------ ----------------- ------------- ---------------------
  page_size          Integer           Hayır         Sayfa Boyutu

  page_index         Integer           Hayır         Sayfa Dizini

  order_column       String            Evet          Sıralama Yapılaca
                                                     Kolon

  order_by           String            Hayır         Sıralama

  access_status_id   Integer           Hayır         Aktif / Pasif
                                                     Seviyesi

  start_date         String            Hayır         Başlangıç Tarihi

  end_date           String            Hayır         Bitiş Tarihi
  ------------------------------------------------------------------------

### Dönüş Parametreleri

  -----------------------------------------------------------------------
  **Alan Adı**                    **Tipi**        **Açıklama**
  ------------------------------- --------------- -----------------------
  status                          Integer         İşlem Statüsü

  code                            String          Kod

  message                         String          Mesaj

  payload                         Object          Veri

  results                         Object          Sonuç

  id                              String          Id

  bank_name                       String          Banka Adı

  bank_code                       String          Banka Kodu

  tenant_id                       String          Tenant ID'si

  bank_id                         String          Banka ID'si

  currency_code                   String          Para Birimi

  name                            String          Adı

  account_holder_name             String          Hesap Sahibinin Adı

  iban                            String          IBAN Numarası

  logo_url                        String          Banka Logosu URL

  account_no                      String          Hesap Numarası

  swift_code                      String          Swift Kodu

  branch_code                     String          Şube Kodu

  is_active                       Boolean         Hesap Aktif mi ?

  created_date_utc                String          Oluşturulma Tarihi

  Updated_date_utc                String          Güncellenme Tarihi

  is_deleted                      Boolean         Hesap Silindi mi ?

  is_available_for_topup          Boolean         Para Yükleme İçin Uygun
                                                  mu ?

  is_available_for_withdraw       Boolean         Para Çekmek İçin Uygun
                                                  mu ?

  ext_api_bank_code               String          Banka Kodu API

  tenant_bank_code                String          Tenant Banka Kodu

  page_index                      Integer         Sayfa Dizini

  last_row_index                  Integer         Son Satır Dizini

  page_count                      Integer         Sayfa Sayısı

  page_size                       Integer         Sayfa Boyutu

  row_count                       Integer         Satır Sayısı

  order_column                    String          Sıralama Yapılacak
                                                  Kolon

  order_by                        String          Sıralama
  -----------------------------------------------------------------------

### Örnek:

+-----------------------------------------------------------------------+
| **Request (POST)**                                                    |
+=======================================================================+
| {                                                                     |
|                                                                       |
| \"page_size\": 0,                                                     |
|                                                                       |
| \"page_index\": 10,                                                   |
|                                                                       |
| \"order_column\": \"Id\",                                             |
|                                                                       |
| \"order_by\": \"desc\",                                               |
|                                                                       |
| \"access_status_id\":1                                                |
|                                                                       |
| //\"start_date\": \"2023-07-10T06:54:26.808Z\",                       |
|                                                                       |
| //\"end_date\": \"2023-07-10T06:54:26.808Z\"                          |
|                                                                       |
| }                                                                     |
+-----------------------------------------------------------------------+
| **Response**                                                          |
+-----------------------------------------------------------------------+
| {                                                                     |
|                                                                       |
| \"status\": 0,                                                        |
|                                                                       |
| \"code\": null,                                                       |
|                                                                       |
| \"message\": null,                                                    |
|                                                                       |
| \"payload\": {                                                        |
|                                                                       |
| \"results\": \[                                                       |
|                                                                       |
| {                                                                     |
|                                                                       |
| \"id\": \"8343343847290039309\",                                      |
|                                                                       |
| \"bank_name\": \"ZİRAAT BANKASI\",                                    |
|                                                                       |
| \"bank_code\": \"10\",                                                |
|                                                                       |
| \"tenant_id\": \"5\",                                                 |
|                                                                       |
| \"bank_id\": \"24\",                                                  |
|                                                                       |
| \"currency_code\": \"TRY\",                                           |
|                                                                       |
| \"name\": \"ZİRAAT BANKASI\",                                         |
|                                                                       |
| \"account_holder_name\": \"Sipay Elektronik Para ve Ödeme Hizmetleri  |
| A.Ş.\",                                                               |
|                                                                       |
| \"iban\": \"TR780001000917888886225018\",                             |
|                                                                       |
| \"logo_url\": \"https:                                                |
| //walletgatestatic.s3.eu-west-1.amazonaws.com/bank_logos/10.png\",    |
|                                                                       |
| \"account_no\": \"88888622\",                                         |
|                                                                       |
| \"swift_code\": \"SWIFT01\",                                          |
|                                                                       |
| \"branch_code\": \"917\",                                             |
|                                                                       |
| \"is_active\": true,                                                  |
|                                                                       |
| \"created_date_utc\": \"2022-01-26T08:15:22Z\",                       |
|                                                                       |
| \"updated_date_utc\": \"2022-01-26T08:15:41.0099387Z\",               |
|                                                                       |
| \"is_deleted\": false,                                                |
|                                                                       |
| \"is_available_for_topup\": true,                                     |
|                                                                       |
| \"is_available_for_withdraw\": false,                                 |
|                                                                       |
| \"ext_api_bank_code\": \"01\",                                        |
|                                                                       |
| \"tenant_bank_code\": null                                            |
|                                                                       |
| },                                                                    |
|                                                                       |
| {                                                                     |
|                                                                       |
| \"id\": \"7868865603076484109\",                                      |
|                                                                       |
| \"bank_name\": \"Mehmet\",                                            |
|                                                                       |
| \"bank_code\": \"124\",                                               |
|                                                                       |
| \"tenant_id\": \"5\",                                                 |
|                                                                       |
| \"bank_id\": \"2\",                                                   |
|                                                                       |
| \"currency_code\": \"TRY\",                                           |
|                                                                       |
| \"name\": \"Mehmet\",                                                 |
|                                                                       |
| \"account_holder_name\": \"Sipay Elektronik Para ve Ödeme Hizmetleri  |
| A.Ş.\",                                                               |
|                                                                       |
| \"iban\": \"TR330006100519786457841326\",                             |
|                                                                       |
| \"logo_url\": \"https:                                                |
| //walletgatestatic.s3.eu-west-1.amazonaws.com/bank_logos/124.png\",   |
|                                                                       |
| \"account_no\": \"123456\",                                           |
|                                                                       |
| \"swift_code\": \"\",                                                 |
|                                                                       |
| \"branch_code\": \"\",                                                |
|                                                                       |
| \"is_active\": true,                                                  |
|                                                                       |
| \"created_date_utc\": \"2022-08-04T07:40:59.7914066Z\",               |
|                                                                       |
| \"updated_date_utc\": \"2022-08-04T07:40:59.7025022Z\",               |
|                                                                       |
| \"is_deleted\": false,                                                |
|                                                                       |
| \"is_available_for_topup\": false,                                    |
|                                                                       |
| \"is_available_for_withdraw\": false,                                 |
|                                                                       |
| \"ext_api_bank_code\": \"-\",                                         |
|                                                                       |
| \"tenant_bank_code\": null                                            |
|                                                                       |
| },                                                                    |
|                                                                       |
| {                                                                     |
|                                                                       |
| \"id\": \"7172233409587702797\",                                      |
|                                                                       |
| \"bank_name\": \"İŞBANKASI\",                                         |
|                                                                       |
| \"bank_code\": \"64\",                                                |
|                                                                       |
| \"tenant_id\": \"5\",                                                 |
|                                                                       |
| \"bank_id\": \"30\",                                                  |
|                                                                       |
| \"currency_code\": \"TRY\",                                           |
|                                                                       |
| \"name\": \"İŞBANKASI\",                                              |
|                                                                       |
| \"account_holder_name\": \"Sipay Elektronik Para ve Ödeme Hizmetleri  |
| A.Ş.\",                                                               |
|                                                                       |
| \"iban\": \"TR180006400000110240820227\",                             |
|                                                                       |
| \"logo_url\": \"https:                                                |
| //walletgatestatic.s3.eu-west-1.amazonaws.com/bank_logos/64.png\",    |
|                                                                       |
| \"account_no\": \"0820227\",                                          |
|                                                                       |
| \"swift_code\": \"SWIFT\",                                            |
|                                                                       |
| \"branch_code\": \"1024\",                                            |
|                                                                       |
| \"is_active\": true,                                                  |
|                                                                       |
| \"created_date_utc\": \"2021-12-27T14:34:39Z\",                       |
|                                                                       |
| \"updated_date_utc\": \"2023-03-22T07:36:31.7286284Z\",               |
|                                                                       |
| \"is_deleted\": false,                                                |
|                                                                       |
| \"is_available_for_topup\": false,                                    |
|                                                                       |
| \"is_available_for_withdraw\": false,                                 |
|                                                                       |
| \"ext_api_bank_code\": \"02\",                                        |
|                                                                       |
| \"tenant_bank_code\": null                                            |
|                                                                       |
| },                                                                    |
|                                                                       |
| {                                                                     |
|                                                                       |
| \"id\": \"6581539728370822157\",                                      |
|                                                                       |
| \"bank_name\": \"FİBABANK\",                                          |
|                                                                       |
| \"bank_code\": \"103\",                                               |
|                                                                       |
| \"tenant_id\": \"5\",                                                 |
|                                                                       |
| \"bank_id\": \"11\",                                                  |
|                                                                       |
| \"currency_code\": \"TRY\",                                           |
|                                                                       |
| \"name\": \"FİBABANK\",                                               |
|                                                                       |
| \"account_holder_name\": \"Sipay Elektronik Para ve Ödeme Hizmetleri  |
| A.Ş.\",                                                               |
|                                                                       |
| \"iban\": \"TR950010300000000038875247\",                             |
|                                                                       |
| \"logo_url\": \"https:                                                |
| //walletgatestatic.s3.eu-west-1.amazonaws.com/bank_logos/103.png\",   |
|                                                                       |
| \"account_no\": \"38875247\",                                         |
|                                                                       |
| \"swift_code\": \"SWIFT01\",                                          |
|                                                                       |
| \"branch_code\": \"0031\",                                            |
|                                                                       |
| \"is_active\": true,                                                  |
|                                                                       |
| \"created_date_utc\": \"2022-02-03T13:29:53Z\",                       |
|                                                                       |
| \"updated_date_utc\": \"2022-02-03T13:30:03.4989528Z\",               |
|                                                                       |
| \"is_deleted\": false,                                                |
|                                                                       |
| \"is_available_for_topup\": true,                                     |
|                                                                       |
| \"is_available_for_withdraw\": false,                                 |
|                                                                       |
| \"ext_api_bank_code\": \"12\",                                        |
|                                                                       |
| \"tenant_bank_code\": null                                            |
|                                                                       |
| },                                                                    |
|                                                                       |
| {                                                                     |
|                                                                       |
| \"id\": \"6353998034680540173\",                                      |
|                                                                       |
| \"bank_name\": \"QNB FİNANSBANK A.Ş.\",                               |
|                                                                       |
| \"bank_code\": \"111\",                                               |
|                                                                       |
| \"tenant_id\": \"5\",                                                 |
|                                                                       |
| \"bank_id\": \"20\",                                                  |
|                                                                       |
| \"currency_code\": \"TRY\",                                           |
|                                                                       |
| \"name\": \"QNB FİNANSBANK A.Ş.\",                                    |
|                                                                       |
| \"account_holder_name\": \"Sipay Elektronik Para ve Ödeme Hizmetleri  |
| A.Ş.\",                                                               |
|                                                                       |
| \"iban\": \"TR400011100000000104831956\",                             |
|                                                                       |
| \"logo_url\": \"https:                                                |
| //walletgatestatic.s3.eu-west-1.amazonaws.com/bank_logos/111.png\",   |
|                                                                       |
| \"account_no\": \"104831956\",                                        |
|                                                                       |
| \"swift_code\": \"SWIFT01\",                                          |
|                                                                       |
| \"branch_code\": \"123\",                                             |
|                                                                       |
| \"is_active\": true,                                                  |
|                                                                       |
| \"created_date_utc\": \"2022-01-25T13:37:26Z\",                       |
|                                                                       |
| \"updated_date_utc\": \"2022-02-03T13:27:10.4250357Z\",               |
|                                                                       |
| \"is_deleted\": false,                                                |
|                                                                       |
| \"is_available_for_topup\": true,                                     |
|                                                                       |
| \"is_available_for_withdraw\": false,                                 |
|                                                                       |
| \"ext_api_bank_code\": \"06\",                                        |
|                                                                       |
| \"tenant_bank_code\": null                                            |
|                                                                       |
| },                                                                    |
|                                                                       |
| {                                                                     |
|                                                                       |
| \"id\": \"5012828830749551629\",                                      |
|                                                                       |
| \"bank_name\": \"DENİZBANK\",                                         |
|                                                                       |
| \"bank_code\": \"134\",                                               |
|                                                                       |
| \"tenant_id\": \"5\",                                                 |
|                                                                       |
| \"bank_id\": \"9\",                                                   |
|                                                                       |
| \"currency_code\": \"TRY\",                                           |
|                                                                       |
| \"name\": \"DENİZBANK\",                                              |
|                                                                       |
| \"account_holder_name\": \"Sipay Elektronik Para ve Ödeme Hizmetleri  |
| A.Ş.\",                                                               |
|                                                                       |
| \"iban\": \"TR680013400001820900300036\",                             |
|                                                                       |
| \"logo_url\": \"https:                                                |
| //walletgatestatic.s3.eu-west-1.amazonaws.com/bank_logos/134.png\",   |
|                                                                       |
| \"account_no\": \"18209003\",                                         |
|                                                                       |
| \"swift_code\": \"SWIFT01\",                                          |
|                                                                       |
| \"branch_code\": \"9520\",                                            |
|                                                                       |
| \"is_active\": true,                                                  |
|                                                                       |
| \"created_date_utc\": \"2022-01-21T17:08:59Z\",                       |
|                                                                       |
| \"updated_date_utc\": \"2023-03-22T13:28:55.1759013Z\",               |
|                                                                       |
| \"is_deleted\": false,                                                |
|                                                                       |
| \"is_available_for_topup\": false,                                    |
|                                                                       |
| \"is_available_for_withdraw\": false,                                 |
|                                                                       |
| \"ext_api_bank_code\": \"07\",                                        |
|                                                                       |
| \"tenant_bank_code\": null                                            |
|                                                                       |
| },                                                                    |
|                                                                       |
| {                                                                     |
|                                                                       |
| \"id\": \"4921558611046034445\",                                      |
|                                                                       |
| \"bank_name\": \"TÜRKİYE FİNANS KATILIM BANKASI A.Ş.\",               |
|                                                                       |
| \"bank_code\": \"206\",                                               |
|                                                                       |
| \"tenant_id\": \"5\",                                                 |
|                                                                       |
| \"bank_id\": \"50\",                                                  |
|                                                                       |
| \"currency_code\": \"TRY\",                                           |
|                                                                       |
| \"name\": \"TÜRKİYE FİNANS KATILIM BANKASI A.Ş.\",                    |
|                                                                       |
| \"account_holder_name\": \"Sipay Elektronik Para ve Ödeme Hizmetleri  |
| A.Ş.\",                                                               |
|                                                                       |
| \"iban\": \"TR380020600139036934920018\",                             |
|                                                                       |
| \"logo_url\": \"https:                                                |
| //walletgatestatic.s3.eu-west-1.amazonaws.com/bank_logos/206.png\",   |
|                                                                       |
| \"account_no\": \"3693492\",                                          |
|                                                                       |
| \"swift_code\": \"SWIFT01\",                                          |
|                                                                       |
| \"branch_code\": \"139\",                                             |
|                                                                       |
| \"is_active\": true,                                                  |
|                                                                       |
| \"created_date_utc\": \"2022-01-21T17:12:32Z\",                       |
|                                                                       |
| \"updated_date_utc\": \"2023-03-22T13:31:11.0209516Z\",               |
|                                                                       |
| \"is_deleted\": false,                                                |
|                                                                       |
| \"is_available_for_topup\": false,                                    |
|                                                                       |
| \"is_available_for_withdraw\": false,                                 |
|                                                                       |
| \"ext_api_bank_code\": \"14\",                                        |
|                                                                       |
| \"tenant_bank_code\": null                                            |
|                                                                       |
| },                                                                    |
|                                                                       |
| {                                                                     |
|                                                                       |
| \"id\": \"3728755345798589453\",                                      |
|                                                                       |
| \"bank_name\": \"AKBANK\",                                            |
|                                                                       |
| \"bank_code\": \"46\",                                                |
|                                                                       |
| \"tenant_id\": \"5\",                                                 |
|                                                                       |
| \"bank_id\": \"1\",                                                   |
|                                                                       |
| \"currency_code\": \"TRY\",                                           |
|                                                                       |
| \"name\": \"AKBANK\",                                                 |
|                                                                       |
| \"account_holder_name\": \"Sipay Elektronik Para ve Ödeme Hizmetleri  |
| A.Ş.\",                                                               |
|                                                                       |
| \"iban\": \"TR850004600175888000241963\",                             |
|                                                                       |
| \"logo_url\": \"https:                                                |
| //walletgatestatic.s3.eu-west-1.amazonaws.com/bank_logos/46.png\",    |
|                                                                       |
| \"account_no\": \"241963\",                                           |
|                                                                       |
| \"swift_code\": \"SWIFT\",                                            |
|                                                                       |
| \"branch_code\": \"175\",                                             |
|                                                                       |
| \"is_active\": true,                                                  |
|                                                                       |
| \"created_date_utc\": \"2021-12-27T14:27:22Z\",                       |
|                                                                       |
| \"updated_date_utc\": \"2023-03-22T13:31:19.1318072Z\",               |
|                                                                       |
| \"is_deleted\": false,                                                |
|                                                                       |
| \"is_available_for_topup\": false,                                    |
|                                                                       |
| \"is_available_for_withdraw\": false,                                 |
|                                                                       |
| \"ext_api_bank_code\": \"05\",                                        |
|                                                                       |
| \"tenant_bank_code\": null                                            |
|                                                                       |
| },                                                                    |
|                                                                       |
| {                                                                     |
|                                                                       |
| \"id\": \"3688077843682159629\",                                      |
|                                                                       |
| \"bank_name\": \"ALTERNATİFBANK\",                                    |
|                                                                       |
| \"bank_code\": \"124\",                                               |
|                                                                       |
| \"tenant_id\": \"5\",                                                 |
|                                                                       |
| \"bank_id\": \"2\",                                                   |
|                                                                       |
| \"currency_code\": \"TRY\",                                           |
|                                                                       |
| \"name\": \"ALTERNATİFBANK\",                                         |
|                                                                       |
| \"account_holder_name\": \"Sipay Elektronik Para ve Ödeme Hizmetleri  |
| A.Ş.\",                                                               |
|                                                                       |
| \"iban\": \"TR650012400000567293400007\",                             |
|                                                                       |
| \"logo_url\": \"https:                                                |
| //walletgatestatic.s3.eu-west-1.amazonaws.com/bank_logos/124.png\",   |
|                                                                       |
| \"account_no\": \"5672934354\",                                       |
|                                                                       |
| \"swift_code\": \"SWIFT01\",                                          |
|                                                                       |
| \"branch_code\": \"9280\",                                            |
|                                                                       |
| \"is_active\": true,                                                  |
|                                                                       |
| \"created_date_utc\": \"2022-02-03T13:31:00Z\",                       |
|                                                                       |
| \"updated_date_utc\": \"2023-03-22T13:31:27.6242314Z\",               |
|                                                                       |
| \"is_deleted\": false,                                                |
|                                                                       |
| \"is_available_for_topup\": false,                                    |
|                                                                       |
| \"is_available_for_withdraw\": false,                                 |
|                                                                       |
| \"ext_api_bank_code\": \"11\",                                        |
|                                                                       |
| \"tenant_bank_code\": null                                            |
|                                                                       |
| },                                                                    |
|                                                                       |
| {                                                                     |
|                                                                       |
| \"id\": \"2244527979603029005\",                                      |
|                                                                       |
| \"bank_name\": \"YAPI VE KREDİ BANKASI A.Ş.\",                        |
|                                                                       |
| \"bank_code\": \"67\",                                                |
|                                                                       |
| \"tenant_id\": \"5\",                                                 |
|                                                                       |
| \"bank_id\": \"32\",                                                  |
|                                                                       |
| \"currency_code\": \"TRY\",                                           |
|                                                                       |
| \"name\": \"YAPI VE KREDİ BANKASI A.Ş.\",                             |
|                                                                       |
| \"account_holder_name\": \"Sipay Elektronik Para ve Ödeme Hizmetleri  |
| A.Ş.\",                                                               |
|                                                                       |
| \"iban\": \"TR980006701000000079244521\",                             |
|                                                                       |
| \"logo_url\": \"https:                                                |
| //walletgatestatic.s3.eu-west-1.amazonaws.com/bank_logos/67.png\",    |
|                                                                       |
| \"account_no\": \"79244521\",                                         |
|                                                                       |
| \"swift_code\": \"SWIFT01\",                                          |
|                                                                       |
| \"branch_code\": \"1217\",                                            |
|                                                                       |
| \"is_active\": true,                                                  |
|                                                                       |
| \"created_date_utc\": \"2022-01-21T17:15:45Z\",                       |
|                                                                       |
| \"updated_date_utc\": \"2023-03-22T13:31:36.1438437Z\",               |
|                                                                       |
| \"is_deleted\": false,                                                |
|                                                                       |
| \"is_available_for_topup\": false,                                    |
|                                                                       |
| \"is_available_for_withdraw\": false,                                 |
|                                                                       |
| \"ext_api_bank_code\": \"04\",                                        |
|                                                                       |
| \"tenant_bank_code\": null                                            |
|                                                                       |
| },                                                                    |
|                                                                       |
| {                                                                     |
|                                                                       |
| \"id\": \"1587653396430187533\",                                      |
|                                                                       |
| \"bank_name\": \"GARANTİ\",                                           |
|                                                                       |
| \"bank_code\": \"62\",                                                |
|                                                                       |
| \"tenant_id\": \"5\",                                                 |
|                                                                       |
| \"bank_id\": \"28\",                                                  |
|                                                                       |
| \"currency_code\": \"TRY\",                                           |
|                                                                       |
| \"name\": \"GARANTİ\",                                                |
|                                                                       |
| \"account_holder_name\": \"Sipay Elektronik Para ve Ödeme Hizmetleri  |
| A.Ş.\",                                                               |
|                                                                       |
| \"iban\": \"TR530006200159300006299130\",                             |
|                                                                       |
| \"logo_url\": \"https:                                                |
| //walletgatestatic.s3.eu-west-1.amazonaws.com/bank_logos/62.png\",    |
|                                                                       |
| \"account_no\": \"6299130\",                                          |
|                                                                       |
| \"swift_code\": \"SWIFT\",                                            |
|                                                                       |
| \"branch_code\": \"01593\",                                           |
|                                                                       |
| \"is_active\": false,                                                 |
|                                                                       |
| \"created_date_utc\": \"2021-12-27T14:35:35Z\",                       |
|                                                                       |
| \"updated_date_utc\": \"2023-03-22T13:20:26.9337672Z\",               |
|                                                                       |
| \"is_deleted\": false,                                                |
|                                                                       |
| \"is_available_for_topup\": false,                                    |
|                                                                       |
| \"is_available_for_withdraw\": false,                                 |
|                                                                       |
| \"ext_api_bank_code\": \"03\",                                        |
|                                                                       |
| \"tenant_bank_code\": null                                            |
|                                                                       |
| },                                                                    |
|                                                                       |
| {                                                                     |
|                                                                       |
| \"id\": \"1033659240095017997\",                                      |
|                                                                       |
| \"bank_name\": \"ALBARAKATÜRK\",                                      |
|                                                                       |
| \"bank_code\": \"203\",                                               |
|                                                                       |
| \"tenant_id\": \"5\",                                                 |
|                                                                       |
| \"bank_id\": \"47\",                                                  |
|                                                                       |
| \"currency_code\": \"TRY\",                                           |
|                                                                       |
| \"name\": \"ALBARAKATÜRK\",                                           |
|                                                                       |
| \"account_holder_name\": \"Sipay Elektronik Para ve Ödeme Hizmetleri  |
| A.Ş.\",                                                               |
|                                                                       |
| \"iban\": \"TR490020300008325149000542\",                             |
|                                                                       |
| \"logo_url\": \"https:                                                |
| //walletgatestatic.s3.eu-west-1.amazonaws.com/bank_logos/203.png\",   |
|                                                                       |
| \"account_no\": \"8325149\",                                          |
|                                                                       |
| \"swift_code\": \"SWIFT\",                                            |
|                                                                       |
| \"branch_code\": \"1\",                                               |
|                                                                       |
| \"is_active\": false,                                                 |
|                                                                       |
| \"created_date_utc\": \"2021-12-27T14:29:01Z\",                       |
|                                                                       |
| \"updated_date_utc\": \"2023-03-22T13:20:16.4787281Z\",               |
|                                                                       |
| \"is_deleted\": false,                                                |
|                                                                       |
| \"is_available_for_topup\": false,                                    |
|                                                                       |
| \"is_available_for_withdraw\": false,                                 |
|                                                                       |
| \"ext_api_bank_code\": \"15\",                                        |
|                                                                       |
| \"tenant_bank_code\": null                                            |
|                                                                       |
| },                                                                    |
|                                                                       |
| {                                                                     |
|                                                                       |
| \"id\": \"761936227148098573\",                                       |
|                                                                       |
| \"bank_name\": \"ODEABANK\",                                          |
|                                                                       |
| \"bank_code\": \"146\",                                               |
|                                                                       |
| \"tenant_id\": \"5\",                                                 |
|                                                                       |
| \"bank_id\": \"19\",                                                  |
|                                                                       |
| \"currency_code\": \"TRY\",                                           |
|                                                                       |
| \"name\": \"ODEABANK\",                                               |
|                                                                       |
| \"account_holder_name\": \"Sipay Elektronik Para ve Ödeme Hizmetleri  |
| A.Ş.\",                                                               |
|                                                                       |
| \"iban\": \"TR240014600000143352200011\",                             |
|                                                                       |
| \"logo_url\": \"https:                                                |
| //walletgatestatic.s3.eu-west-1.amazonaws.com/bank_logos/146.png\",   |
|                                                                       |
| \"account_no\": \"1433522359\",                                       |
|                                                                       |
| \"swift_code\": \"SWIFT01\",                                          |
|                                                                       |
| \"branch_code\": \"2180\",                                            |
|                                                                       |
| \"is_active\": false,                                                 |
|                                                                       |
| \"created_date_utc\": \"2022-02-03T13:29:02Z\",                       |
|                                                                       |
| \"updated_date_utc\": \"2023-04-05T12:39:48.4565903Z\",               |
|                                                                       |
| \"is_deleted\": false,                                                |
|                                                                       |
| \"is_available_for_topup\": false,                                    |
|                                                                       |
| \"is_available_for_withdraw\": false,                                 |
|                                                                       |
| \"ext_api_bank_code\": \"09\",                                        |
|                                                                       |
| \"tenant_bank_code\": null                                            |
|                                                                       |
| }                                                                     |
|                                                                       |
| \],                                                                   |
|                                                                       |
| \"page_index\": 0,                                                    |
|                                                                       |
| \"last_row_index\": 0,                                                |
|                                                                       |
| \"page_count\": 0,                                                    |
|                                                                       |
| \"page_size\": 0,                                                     |
|                                                                       |
| \"row_count\": 0,                                                     |
|                                                                       |
| \"order_column\": \"Id\",                                             |
|                                                                       |
| \"order_by\": \"desc\"                                                |
|                                                                       |
| }                                                                     |
|                                                                       |
| }                                                                     |
+-----------------------------------------------------------------------+

##  

## 

## 

## 

## **Get By Id**

Verilen Id değerine göre tenanta tanımlı iban bilgisinin listelendiği
ilgili endpoint ve http metod bilgisi aşağıda verilmiştir.

**(POST)**

**Endpoint:** /v1/TenantBank/GetAll

### İstek Parametreleri 

  -----------------------------------------------------------------------
  **Alan Adı**      **Tipi**          **Zorunlu     **Açıklama**
                                      Mu?**         
  ----------------- ----------------- ------------- ---------------------
  id                Integer           Evet          Id

  -----------------------------------------------------------------------

### Dönüş Parametreleri

  -----------------------------------------------------------------------
  **Alan Adı**                    **Tipi**        **Açıklama**
  ------------------------------- --------------- -----------------------
  status                          Integer         İşlem Statüsü

  code                            String          Kod

  message                         String          Mesaj

  payload                         Object          Veri

  results                         Object          Sonuç

  id                              String          Id

  bank_name                       String          Banka Adı

  bank_code                       String          Banka Kodu

  tenant_id                       String          Tenant ID'si

  bank_id                         String          Banka ID'si

  currency_code                   String          Para Birimi

  name                            String          Adı

  account_holder_name             String          Hesap Sahibinin Adı

  iban                            String          IBAN Numarası

  logo_url                        String          Banka Logosu URL

  account_no                      String          Hesap Numarası

  swift_code                      String          Swift Kodu

  branch_code                     String          Şube Kodu

  is_active                       Boolean         Hesap Aktif mi ?

  created_date_utc                String          Oluşturulma Tarihi

  Updated_date_utc                String          Güncellenme Tarihi

  is_deleted                      Boolean         Hesap Silindi mi ?

  is_available_for_topup          Boolean         Para Yükleme İçin Uygun
                                                  mu ?

  is_available_for_withdraw       Boolean         Para Çekmek İçin Uygun
                                                  mu ?

  ext_api_bank_code               String          Banka Kodu API

  tenant_bank_code                String          Tenant Banka Kodu
  -----------------------------------------------------------------------

### Örnek:

+-----------------------------------------------------------------------+
| **Request (POST)**                                                    |
+=======================================================================+
| {                                                                     |
|                                                                       |
| \"id\": 8343343847290039309                                           |
|                                                                       |
| }                                                                     |
+-----------------------------------------------------------------------+
| **Response**                                                          |
+-----------------------------------------------------------------------+
| {                                                                     |
|                                                                       |
| \"status\": 0,                                                        |
|                                                                       |
| \"code\": null,                                                       |
|                                                                       |
| \"message\": null,                                                    |
|                                                                       |
| \"payload\": {                                                        |
|                                                                       |
| \"id\": \"8343343847290039309\",                                      |
|                                                                       |
| \"bank_name\": null,                                                  |
|                                                                       |
| \"bank_code\": null,                                                  |
|                                                                       |
| \"tenant_id\": \"5\",                                                 |
|                                                                       |
| \"bank_id\": \"24\",                                                  |
|                                                                       |
| \"currency_code\": \"TRY\",                                           |
|                                                                       |
| \"name\": \"ZİRAAT BANKASI\",                                         |
|                                                                       |
| \"account_holder_name\": \"Sipay Elektronik Para ve Ödeme Hizmetleri  |
| A.Ş.\",                                                               |
|                                                                       |
| \"iban\": \"TR780001000917888886225018\",                             |
|                                                                       |
| \"logo_url\": \"https://staticmedia.walletgate.io/bank_logos/-.png\", |
|                                                                       |
| \"account_no\": \"88888622\",                                         |
|                                                                       |
| \"swift_code\": \"SWIFT01\",                                          |
|                                                                       |
| \"branch_code\": \"917\",                                             |
|                                                                       |
| \"is_active\": true,                                                  |
|                                                                       |
| \"created_date_utc\": \"2022-01-26T08:15:22Z\",                       |
|                                                                       |
| \"updated_date_utc\": \"2022-01-26T08:15:41.0099387Z\",               |
|                                                                       |
| \"is_deleted\": false,                                                |
|                                                                       |
| \"is_available_for_topup\": false,                                    |
|                                                                       |
| \"is_available_for_withdraw\": false,                                 |
|                                                                       |
| \"ext_api_bank_code\": null,                                          |
|                                                                       |
| \"tenant_bank_code\": null                                            |
|                                                                       |
| }                                                                     |
|                                                                       |
| }                                                                     |
+-----------------------------------------------------------------------+
