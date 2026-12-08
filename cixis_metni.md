# Caspian Bank — Fasiləsizlik Arxitekturası: Çıxış Mətni (5 Nəfərlik Qısa Versiya)

**Hədəf auditoriya:** Bankın İdarə Heyəti (CEO, CFO, CTO)  
**Ümumi müddət:** ~6 dəqiqə 35 saniyə (hər çıxışçı ~1–1,5 dəqiqə)  
**Qeyd:** Ekranda "Spiker" yazısı görünmür — slaydlar təmiz biznes bölmələri (`01 Giriş` … `07 Nəticə`) ilə gedir, bölgü yalnız bu sənəd əsasında aparılır.  
**Klaviatura:** `→` / `Space` növbəti slayd · `←` əvvəlki slayd · `1`–`7` bölmələrə birbaşa keçid · `Esc` bağla

---

## Ümumi Bölgü Cədvəli

| Çıxışçı | Mərhələ | Slaydlar | Müddət | Əsas məqsəd |
| :--- | :--- | :--- | :--- | :--- |
| **Spiker 1** | Giriş, Problem və Ziyan | Slayd 1–3 | 1:30 | Əlövsət dayı ssenarisi + 3 saatlıq dayanmanın `13M ₼` ziyanı |
| **Spiker 2** | Həll və Arxitektura | Slayd 4–5 | 1:20 | İnteraktiv HA/DR hədəfləri + dairəvi 3-DB failover simulyasiyası |
| **Spiker 3** | Sübut və Müqayisə | Slayd 6–7 | 1:20 | SQL Server 2025 canlı sınağı + 4-lük müqayisə |
| **Spiker 4** | İnvestisiya və ROI | Slayd 8–9 | 1:10 | `$241,968` büdcə + `3,2% / 31×` ROI tərəzisi |
| **Spiker 5** | İcra Planı və Nəticə | Slayd 10–11 | 1:15 | 8 həftəlik plan + yekun sloqanla satışı bağlamaq |

---

## Spiker 1 — Giriş, Problem və Banka Dəyən Ziyan (1:30)

### [Slayd 1 — Giriş · Ekranda: Əlövsət dayı 450 ₼ göndərir → 503 Xəta + `#@%?!` buludu → "SON XƏBƏR"]
> *(Animasiyanın `1. Ödəniş → 2. Xəta → 3. Son xəbər` axmasına imkan verin və ya 1/2/3 düymələri ilə özünüz keçin)*
>
> Salam hörmətli rəhbərlik. Gəlin real bir ssenari ilə başlayaq. Saat 14:15-dir. Müştərimiz **Əlövsət dayı** Caspian Bank tətbiqinə girib təcili 450 manat köçürmə etmək istəyir. Düyməni basır — **503 xətası**. Əlövsət dayının reaksiyasını ekranda görürsünüz (`#@%?!`) — haqlıdır da. Bir neçə dəqiqə sonra isə xəbər çıxır: *"Caspian Bank-ın əsas sistemi 3 saatdır çöküb, bütün kart ödənişləri dayandı."*

### [Slayd 2 — Problem Nədir? · Ekranda: Əlövsət dayı yenidən cəhd edir, DC1 dayanıb]
> *(Danışarkən **"Yenidən cəhd et ↻"** düyməsinə klikləyin ki, TIMEOUT və yeni `#@%?!` buludu canlı görünsün)*
>
> Problem nədir? Əlövsət dayı yenidən cəhd edir, amma sorğu divara dəyib qayıdır — çünki bütün bank tək əsas mərkəzdən (DC1) asılıdır. 1,5 terabaytlıq bazanı yalnız backup-dan dəqiqələr içində qaldırmaq olmur, üstəlik ağır hesabatlar da elə bu bazanı yükləyir.

### [Slayd 3 — Banka Dəyən Ziyan · Ekranda: `13,0 milyon ₼` + `1 saat / 3 saat / 6 saat` kalkulyatoru]
> *(Standart olaraq **3 saat — 13,0 milyon ₼** açıqdır. Qısaca **"1 saat"** və **"6 saat"** düymələrinə klikləyib ziyanın necə sıçradığını göstərin, sonra **"3 saat"**-a qayıdın)*
>
> Bəs bu 3 saatlıq dayanma **banka nəyə başa gəlir?** Kumulyativ risk ssenarimizə görə təkcə bir 3 saatlıq dayanmanın bank üçün ümumi zərbəsi **13 milyon manata** çatır:
> - **4,2 milyon ₼** — birbaşa dayanmış kart dövriyyəsi və itirilən komissiyalar;
> - **5,8 milyon ₼** — əsəbiləşib rəqib banka keçən müştərilərin (churn) itkisi;
> - **3,0 milyon ₼** — brend etibarı zərbəsi və tənzimləyici cərimə riski.
>
> **Keçid:** Bu 13 milyon manatlıq riski bir daha yaşamamaq üçün təklif etdiyimiz həlli növbəti hissədə görək.

### [Sual gəlsə — Spiker 1 cavablandırır]
1. **CFO / Müəllim: "Riski necə hesablamısınız? 13 milyon ₼ haradan çıxdı?"**
   - *Cavab:* Bunu tək 3 saatlıq kassa itkisi kimi yox, **3 qatlı kumulyativ dayanma riski modeli** ilə hesablamışıq: birbaşa əməliyyat və komissiya itkisi (`4,2M ₼`), 1–2% narazı müştərinin 12 aylıq dövriyyəsini rəqib banka aparması (`5,8M ₼`) və etibar/tənzimləyici cərimə riski (`3,0M ₼`). **Ən əsası:** hətta bu 13 milyon rəqəmini **5 dəfə azaltsaq belə** (cəmi 2,5M ₼), bizim Enterprise AG lisenziyamız (`$241,968 ≈ 411 min ₼`) yenə də tək bir dayanmada özünü **6 dəfədən çox** doğruldur.
2. **CEO / Müəllim: "Adi backup ilə 1,5 TB bazanı niyə 5 dəqiqəyə qaldırmaq olmur?"**
   - *Cavab:* 1,5 TB faylı diskdən oxuyub bərpa etmək və tranzaksiya loglarını tətbiq etmək fiziki olaraq saatlar çəkir. Dəqiqələrə düşmək üçün əvvəlcədən hazır, isti ehtiyat nüsxə lazımdır.

---

## Spiker 2 — Həll və Arxitektura (1:20)

### [Slayd 4 — Həllin Hədəfləri · Ekranda: İnteraktiv `Lokal HA · 40 km` / `Uzaq DR · 400 km` + `⚡ Əməliyyat göndər`]
> *(Standart olaraq **Lokal HA · 40 km** seçilidir; danışarkən **"⚡ Əməliyyat göndər"** düyməsinə klikləyin, sonra **Uzaq DR · 400 km** kartına klikləyib fərqi canlı göstərin)*
>
> Təşəkkürlər. Bu 13 milyon manatlıq riski bağlamaq üçün iki fərqli qəzaya iki dəqiq hədəf qoyuruq:
> - **Lokal qəza — 40 km (HA):** İki müstəqil fiber xəttlə (`< 2 ms`) sinxron qoruma. Hər əməliyyat DC2-də təsdiqlənir — yəni məlumat itkisi sıfra yaxın (`RPO ≈ 0`), bərpa **5 dəqiqədən az** (`RTO ≤ 5 dəq`) və keçid tam avtomatikdir.
> - *(İndi **Uzaq DR · 400 km** kartına klikləyin)* **Regional fəlakət — 400 km (DR):** Asinxron köçürmə. Ödənişlər DC1-də gözləmədən bitir, dəyişikliklər arxa planda 400 km uzaqdakı DC3-ə axır — `RPO ≤ 15 dəq`, `RTO ≤ 1 saat`, keçid isə CTO və baş DBA qərarı ilə.

### [Slayd 5 — Arxitektura · Ekranda: Mərkəzi dairə (`AG Listener`) + 3 DB silindri (`DC1`, `DC2`, `DC3`)]
> *(Əvvəlcə **Normal** rejimi göstərin, sonra ardıcıl **"1-ci xəta"** və **"2-ci xəta"** düymələrinə klikləyin)*
>
> Həllimiz **SQL Server Enterprise Always On Availability Groups** üzərində qurulur. Mərkəzdə gördüyünüz dairə — **AG Listener** — bütün bank tətbiqlərinin tək giriş nöqtəsidir. Normal rejimdə yazılar **DC1** bazasına gedir, 40 km uzaqdakı **DC2** sinxron nüsxəni saxlayır və hesabatları öz üzərinə götürür. 400 km uzaqdakı **DC3** isə asinxron yenilənir.
>
> *(İndi **"1-ci xəta"** düyməsinə klikləyin — DC1 çökür, Witness Kvorumu çıxır, mərkəzi xətt DC2 DB-yə dönür)*  
> Birinci xətada — DC1 dayanan kimi **Witness kvorumu** təsdiqlənir və mərkəzi trafik avtomatik **DC2 bazasına** yönlənir. Əlövsət dayının tətbiqi kəsilmir.
>
> *(İndi **"2-ci xəta"** düyməsinə klikləyin — DC1 və DC2 dayanır, trafik 400 km uzaqdakı DC3 DB-yə enir)*  
> İkinci xətada — regional fəlakətdə isə **CTO və baş DBA** təsdiqi ilə sistem 400 km uzaqdakı **DC3 bazasında** qaldırılır.
>
> **Keçid:** Bəs niyə daha ucuz həllər bu işi görmür? Bunu real sınaq nəticələri ilə göstərək.

### [Sual gəlsə — Spiker 2 cavablandırır]
1. **CTO: "400 km uzaqdakı DC3-ü də sinxron etsək, DR-də də RPO = 0 olmaz?"**
   - *Cavab:* Fiziki şəbəkə gecikməsi buna imkan vermir. 400 km məsafədə round-trip gecikmə 10–25 ms-ə çatır. Sinxron rejimdə hər bir kart ödənişi uzaq şəhərdən təsdiq gözləyərdi, üstəlik uzaq xətt qırılsa Bakıdakı əsas bank sistemi donardı. Buna görə 40 km sinxron (`< 2 ms`), 400 km asinxron optimaldır.
2. **CTO: "DC1 ilə DC2 arasında əlaqə qırılsa, ikisi də özünü əsas sayıb məlumatı korlamaz (split-brain)?"**
   - *Cavab:* Xeyr. Buna qarşı **WSFC + Witness** (Cloud və ya File Share Witness) kvorumu qurulur. 3 səsli sistemdə ən azı 2 səs toplayan tərəf əsas qalır, digəri avtomatik yazmanı dayandırır — *split-brain* mümkün deyil.

---

## Spiker 3 — Sübut və Müqayisə (1:20)

### [Slayd 6 — Real Sınaq · Ekranda: SQL Server 2025 canlı `log.trn` simulyatoru (`Backup → Copy → Restore`)]
> *(Danışarkən **"▶ Sınağı işlət"** düyməsinə klikləyin və ya 3 zaman düyməsindən ardıcıl keçin)*
>
> Biz təklifimizi təkcə nəzəriyyəyə yox, **SQL Server 2025**-də keçirdiyimiz lokal Log Shipping sınağına əsaslandırdıq. Backup, Copy və Restore tapşırıqlarını ən sıx — **hər 1 dəqiqəlik** cədvəllə işlətdik.
>
> Nəticə ekrandadır: saat **19:29:01**-də yazılan 4 sətir **19:30:27**-də ehtiyatda hələ görünmürdü, yalnız **19:31:22**-də çatdı — **2 dəqiqə 21 saniyə** gecikmə. Bu lokal sınaq qəti göstərir: Log Shipping HA üçün sıfır itki tələbini ödəmir, üstəlik Standby rejimində hər restore zamanı hesabat oxuyanları sistemdən atır.

### [Slayd 7 — Müqayisə · Ekranda: Sol tərəfdə kliklənən 4-lük cədvəl, sağ tərəfdə canlı Xal dairəsi və RTO barı]
> *(Sol cədvəldə **Log Shipping** → **FCI + LS** → **Hibrid AG+LS** sətrlərinə klikləyib sonda **Enterprise AG (`4/4`)** üzərində saxlayın)*
>
> Dörd yanaşmanın müqayisəsi aydındır:
> - **Log Shipping (`1/4`):** itki və əl ilə keçid yaradır.
> - **FCI + Log Shipping (`2/4`):** ortaq diskdən (SAN) asılıdır — disk dayansa, iki server birlikdə dayanır.
> - **Hibrid (`3/4`):** əsas lisenziya xərcini azaltmır, əksinə iki texnologiya yükü yaradır.
>
> Yalnız **Enterprise Always On AG (`4/4`)** bərpa müddətini 3 saatdan 5 dəqiqəyə — yəni **97% aşağı** salır və bütün dörd tələbi bir dam altında qarşılayır.
>
> **Keçid:** İndi bu seçimin maliyyə əsaslandırmasına baxaq.

### [Sual gəlsə — Spiker 3 cavablandırır]
1. **Auditor / Müəllim: "2 dəq 21 san ölçdüyünüz Log Shipping sınağı istehsal mühiti deyil axı?"**
   - *Cavab:* Tamamilə doğrudur və bunu slaydda da açıq qeyd etmişik. Bu, SQL Server 2025-də iki lokal instansiya arasında keçirilmiş praktiki sınaqdır. Məqsədi istehsal DR sürətini iddia etmək yox, ən sıx 1 dəqiqəlik cədvəldə belə Log Shipping-in lokal HA üçün `RPO ≈ 0` tələbini ödəmədiyini və Standby oxuyanlarını kəsdiyini faktla göstərməkdir.
2. **CTO: "FCI + Log Shipping niyə keçmir?"**
   - *Cavab:* FCI-də iki server tək ortaq SAN yaddaşından asılıdır (tək nöqtə riski: SAN sıradan çıxsa hər iki server dayanır), üstəlik passiv server hesabat oxumur.

---

## Spiker 4 — İnvestisiya və ROI (1:10)

### [Slayd 8 — İnvestisiya · Ekranda: `$241,968` + 2 aktiv / 1 passiv DR axını]
> Rəqəmlərimiz tam şəffafdır. SQL Server 2022 qiymətləri ilə Enterprise 2-nüvəlik paket `$15,123`-dir. İki aktiv 16-nüvəli server (DC1 və DC2) cəmi **$241,968** edir.
>
> Əsas optimizasiya: 400 km uzaqdakı **DC3** passiv DR nüsxəsidir və **Software Assurance** şərtləri ilə ona əlavə lisenziya ödənilmir. Qeyd edək ki, SA, infrastruktur və xidmətlər satınalma mərhələsində ayrıca dəqiqləşdirilir.

### [Slayd 9 — Biznes Məntiqi · Ekranda: `13,0M ₼` vs `~411 min ₼` tərəzisi + `3,2%` sığorta xətti]
> Haqlı sual yaranır: niyə `$63,120`-lik Standard versiyanı seçməyək? Çünki Standard-dakı Basic AG maksimum **2 server** dəstəkləyir — 3-cü DR mərkəzi olmur, ehtiyat nüsxə oxunmur və **13 milyon manatlıq** risk yenə açıq qalır.
>
> Ekrandakı tərəzi hər şeyi deyir: `$241,968` təxminən **411 min manatdır** — bu, bir 3 saatlıq dayanmanın 13 milyon manatlıq riskinin **cəmi 3,2%-idir**. Yəni tək bir qəzanın qarşısını almaq sistemi **31 dəfə** ödəyir.
>
> **Keçid:** İndi bu sistemi bankı dayandırmadan 8 həftəyə necə tətbiq edəcəyimizi və yekun nəticəni görək.

### [Sual gəlsə — Spiker 4 cavablandırır]
1. **CFO: "$241,968 çoxdur, Standard və ya Hibrid (AG + Log Shipping) ilə ucuz başa gətirmək olmaz?"**
   - *Cavab:* Standard Edition-dakı Basic AG maksimum 2 server dəstəkləyir (3-cü DR mərkəzi olmur) və ehtiyat nüsxəsi oxunmur. Hibrid variantda isə DC1 və DC2 yenə Enterprise lisenziyası tələb etdiyi üçün **heç bir lisenziya qənaəti yaranmır** — əksinə komanda iki fərqli texnologiyanı idarə edir və DR-də əl ilə bərpa riski artır.
2. **CFO: "Bu `$241,968`-ə bütün xərclər daxildir?"**
   - *Cavab:* Şəffaf qeyd etmişik: bu, Microsoft SQL Server 2022 per-core tarixi qiyməti ilə 2 aktiv 16-nüvəli serverin baza lisenziyasıdır. SA paketi, fiber xətt, avadanlıq və xidmətlər satınalma mərhələsində ayrıca dəqiqləşdirilir.

---

## Spiker 5 — İcra Planı və Nəticə (1:15)

### [Slayd 10 — İcra Planı · Ekranda: 8 həftəlik yolda sürən `1,5 TB` maşın]
> *(Maşın avtomatik sürür; istəsəniz aşağıdakı həftə düymələrinə klikləyib uyğun mərhələni göstərin)*
>
> Tətbiq prosesini risksiz **8 həftəlik 4 mərhələyə** bölmüşük:
> - **Həftə 1–2:** Lisenziya təsdiqi, iki müstəqil fiber xəttin `< 2 ms` yoxlaması, WSFC və Witness.
> - **Həftə 3–4:** AG replikasiyası və Read-Only Routing sınaqları.
> - **Həftə 5–6:** 1,5 terabayt bazanın **həftəsonu sıxılmış seeding** ilə köçürülməsi — iş günlərində bank dayanmadan.
> - **Həftə 7–8:** Keçid sınaqları, canlı istismar və rüblük bərpa təlimləri.

### [Slayd 11 — Nəticə · Ekranda: "Sağlam və etibarlı sistem üçün bizə güvənin." + gülümsəyən Əlövsət dayı 👍 "Bu proqram dəhşətdieee, işlədin!"]
> Başlanğıcdakı ssenariyə qayıdaq. Bu arxitektura ilə Əlövsət dayı 450 manatlıq köçürməni basanda sistem **0,4 saniyədə** təsdiqləyir — arxa planda server nasazlığı baş versə belə, müştəri bunu hiss etmir.
>
> 3 mərkəz, 1 vahid arxitektura və 8 həftəlik aydın yol xəritəsi hazırdır. 1-ci mərhələyə başlamaq üçün təsdiqinizi gözləyirik.
>
> **Sağlam və etibarlı sistem üçün bizə güvənin.** Diqqətinizə görə təşəkkür edirik!

### [Sual gəlsə — Spiker 5 cavablandırır]
1. **CTO: "1,5 TB bazanı köçürəndə bankın gündəlik işi ləngiməyəcək?"**
   - *Cavab:* Xeyr. İlkin köçürmə (**compressed seeding**) 5–6-cı həftələrdə, həftəsonu aşağı trafik pəncərəsində planlaşdırılır. Ondan əvvəl 3–4-cü həftədə şəbəkə ötürmə gücü və disk sürəti sınaqdan keçirilir.
2. **CEO: "HA üçün hədəfiniz 5 dəqiqədən azdır, bəs realda neçə saniyə çəkir?"**
   - *Cavab:* Always On AG-də sinxron avtomatik failover adətən saniyələr (1 dəqiqədən az) ərzində baş verir, lakin tətbiq bağlantılarının yenidən qoşulması daxil olmaqla təhlükəsiz SLA hədəfimiz `≤ 5 dəq`-dir. Dəqiq istehsal müddəti 7–8-ci həftənin canlı failover sınağında və rüblük təlimlərdə ölçülüb rəsmiləşdiriləcək.

---

## Sual-Cavab Bölgüsü (Kim hansı sualı tutur?)

| Çıxışçı | Sual gələndə dərhal cavablandıracağı mövzular |
| :--- | :--- |
| **Spiker 1** | `13 milyon ₼` risk hesablama düsturu + niyə adi backup 1,5 TB-ı tez qaldırmır |
| **Spiker 2** | 400 km niyə sinxron deyil + split-brain və Witness kvorumu |
| **Spiker 3** | Lokal Log Shipping sınağının sərhədi (`2 dəq 21 san`) + FCI / SAN riski |
| **Spiker 4** | `$241,968` vs Standard / Hibrid qiymət müqayisəsi + SA və əlavə xərclər |
| **Spiker 5** | 1,5 TB həftəsonu köçürmə təsiri + real HA failover saniyələri və rüblük təlimlər |
