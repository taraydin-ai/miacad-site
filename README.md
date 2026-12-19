<p align="center"><img src="assets/img/logo-miacad.png" alt="MIACAD" height="80"></p>

# MIACAD Tanıtım Sitesi

Statik bir sitedir (HTML/CSS/JS, sunucu gerektirmez). TR/EN dil anahtarı sağ üstte.

## GitHub Pages ile yayınlama

1. GitHub'da yeni bir repo oluşturun, örn. `miacad-site` (Public).
2. 2. Bu klasördeki dosyaları (`index.html`, `styles.css`, `script.js`, `assets/`, bu README) repoya yükleyin
   3.    (GitHub web arayüzünden "Add file > Upload files" ile sürükleyip bırakabilirsiniz, ya da:)
   4.   ```bash
      git init
      git add .
      git commit -m "MIACAD tanitim sitesi"
      git branch -M main
      git remote add origin https://github.com/<kullanici-adiniz>/miacad-site.git
      git push -u origin main
      ```
      3. Repo ayarlarında **Settings > Pages** bölümüne girin.
      4. "Source" olarak **Deploy from a branch** seçin, branch `main`, klasör `/ (root)` yapın, Save'e basın.
      5. Birkaç dakika içinde site şu adreste yayında olur: `https://<kullanici-adiniz>.github.io/miacad-site/`

      ## Kendi alan adınızı (ör. miacad.com) bağlama

      1. Alan adını bir kayıt şirketinden (Namecheap, Cloudflare Registrar, GoDaddy vb.) satın alın.
      2. Alan adı sağlayıcınızın DNS ayarlarına gidin ve şu kayıtları ekleyin:
         - **Kök alan adı için** (`miacad.com`) → A kayıtları, GitHub Pages'in IP adreslerine:
              ```
                   185.199.108.153
                        185.199.109.153
                             185.199.110.153
                                  185.199.111.153
                                       ```
                                          - **www alt alan adı için** (`www.miacad.com`) → CNAME kaydı: `<kullanici-adiniz>.github.io`
                                          3. Repo köküne, içinde yalnızca alan adınızın yazılı olduğu bir `CNAME` dosyası ekleyin (örn. içeriği tek satır: `miacad.com`), ya da GitHub Pages ayarlarındaki "Custom domain" kutusuna alan adını yazıp kaydedin (GitHub bu dosyayı otomatik oluşturur).
                                          4. DNS yayılması birkaç saat sürebilir. Ayarlar sayfasında "Enforce HTTPS" kutusunu işaretleyerek ücretsiz SSL alabilirsiniz.

                                          ## İçerik güncelleme

                                          - Ekran görüntüleri: `assets/img/` klasöründeki dosyaları değiştirip aynı adla üzerine yazmanız yeterli.
                                          - Yeni video eklemek için `index.html` içindeki `#videos` bölümüne yeni bir `<a>` satırı ekleyin.
                                          - Microsoft Store linki onaylandığında, `#download` bölümündeki "Microsoft Store" düğmesinin `href="#"` kısmını gerçek Store linkiyle değiştirip `disabled` class'ını ve `onclick="return false;"` kısmını kaldırın.
                                          
