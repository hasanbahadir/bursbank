
### Yöntem 2: En Profesyonel ve Önerilen: Firebase App Distribution

Zaten Firebase ekosistemini kullandığınız için bu sizin için **en ideal yöntemdir**. Bu servis, tam olarak bu iş için tasarlanmıştır.

**Nasıl Yapılır?**

1.  **Firebase Konsolu'nda Etkinleştirin:**

      * Firebase projenize gidin.
      * Sol menüden **Sürüm ve İzleme (Release & Monitor)** \> **App Distribution**'a tıklayın.
      * "Başlayın" butonuna tıklayarak servisi etkinleştirin.

2.  **Uygulama Paketini Oluşturun:** Yöntem 1'deki gibi bir APK veya daha modern olan **AAB (Android App Bundle)** dosyası oluşturun (`eas build` bunu da yapabilir).

3.  **Uygulamayı Yükleyin:** Oluşturduğunuz `.apk` veya `.aab` dosyasını App Distribution sayfasındaki alana sürükleyip bırakın.

4.  **Test Kullanıcıları Ekleyin:**

      * "Test Kullanıcıları ve Gruplar" (Testers & Groups) sekmesine gidin.
      * Test etmek istediğiniz kişilerin e-posta adreslerini girerek onları bir gruba ekleyin (örn: "QA Ekibi").

5.  **Sürümü Dağıtın:** Uygulamayı yükledikten sonra, hangi test grubuyla paylaşmak istediğinizi seçin ve bir sürüm notu ekleyerek dağıtımı başlatın.

6.  **Kullanıcının Yapması Gerekenler:**

      * Test kullanıcısı, Firebase'den "Uygulamayı Test Etmeye Davet Edildiniz" başlıklı bir e-posta alır.
      * E-postadaki linke tıklar ve adımları izleyerek uygulamayı **güvenli bir şekilde** telefonuna indirir. "Bilinmeyen kaynaklar" ayarını değiştirmesine genellikle gerek kalmaz.
      * Firebase, kullanıcılara güncellemeler olduğunda bildirim bile gönderebilir.

**Avantajları:**

  * **Çok güvenli ve profesyoneldir.**
  * Kimlerin daveti kabul ettiğini, hangi sürümü yüklediğini panelden görebilirsiniz.
  * Yeni sürümleri dağıtmak çok kolaydır.
  * Test kullanıcıları için süreç çok basittir.
  * Firebase Crashlytics ile entegre çalışarak hangi test kullanıcısının hangi hatayı aldığını görebilirsiniz.

**Dezavantajları:**

  * İlk kurulum birkaç dakika sürer (ama kesinlikle değer).

-----

