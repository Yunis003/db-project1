# Caspian Bank — Fasiləsizlik Arxitekturası: Ətraflı Çıxış Mətni (5 Nəfərlik Geniş Versiya)

**Hədəf auditoriya:** Bankın İdarə Heyəti (CEO, CFO, CTO) və ya geniş müdafiə auditoriyası  
**Ümumi müddət:** ~10–12 dəqiqə (hər çıxışçı ~2–2,5 dəqiqə)  
**Qeyd:** Ekranda `"Spiker"` yazısı görünmür — slaydlar təmiz biznes bölmələri (`01 Giriş` … `07 Nəticə`) ilə gedir, komanda bölgüsü yalnız bu sənədə əsaslanır.  
**Klaviatura idarəetməsi:** `→` / `Space` növbəti slayd · `←` əvvəlki slayd · `1`–`7` bölmələrə birbaşa keçid · `Esc` bağla

---

## Ümumi Bölgü Cədvəli

| Çıxışçı | Mərhələ | Slaydlar | Müddət | Əsas məqsəd |
| :--- | :--- | :--- | :--- | :--- |
| **Spiker 1** | Giriş, Problem və Ziyan | Slayd 1–3 | ~2:30 | Əlövsət dayı ssenarisi ilə diqqət çəkmək, 3 saatlıq boşluqları və `13M ₼` riski açmaq |
| **Spiker 2** | Həll və Arxitektura | Slayd 4–5 | ~2:20 | İnteraktiv HA/DR hədəflərini və dairəvi 3-DB failover sistemini canlı göstərmək |
| **Spiker 3** | Sübut və Müqayisə | Slayd 6–7 | ~2:20 | SQL Server 2025 canlı sınağı ilə Log Shipping-in çatışmazlığını və 4-lük müqayisəni sübut etmək |
| **Spiker 4** | İnvestisiya və ROI | Slayd 8–9 | ~2:00 | `$241,968` lisenziya modelini, SA qənaətini və `3,2% / 31×` ROI məntiqini əsaslandırmaq |
| **Spiker 5** | İcra Planı və Nəticə | Slayd 10–11 | ~2:10 | 8 həftəlik sıfır fasiləli yol xəritəsini göstərib yekun sloqanla satışı bağlamaq |

---

## Spiker 1 — Giriş, Problem və Banka Dəyən Ziyan (~2:30)

### [Slayd 1 — Giriş · Ekranda: Əlövsət dayı 450 ₼ göndərir → 503 Xəta + `#@%?!` buludu → "SON XƏBƏR"]
> *(Animasiyanın `1. Ödəniş → 2. Xəta → 3. Son xəbər` mərhələlərinin axmasına imkan verin; istəsəniz yuxarıdakı 1/2/3 düymələri ilə öz nitqinizə uyğun keçin.)*
>
> Salam, hörmətli rəhbərlik və dəyərli qonaqlar. Bu gün texniki terminlərlə deyil, hər birimizin həyatında yaşana biləcək real bir bank səhnəsi ilə başlamaq istəyirik.
>
> Təsəvvür edin: iş gününün ən qızğın vaxtıdır, saat 14:15. Müştərimiz **Əlövsət dayı** Caspian Bank mobil tətbiqinə daxil olub təcili 450 manat köçürmə etmək istəyir. Düyməni basır — ekranda **"503 Xəta · Sistem cavab vermir"** yazılır. Əlövsət dayının reaksiyasını ekranda görürsünüz (`#@%?!`) — tamamilə haqlıdır, çünki insan öz puluna çata bilmir.
>
> Bir neçə dəqiqə sonra isə artıq tək Əlövsət dayının yox, bütün ölkənin xəbəri olur: **"SON XƏBƏR — Caspian Bank-ın əsas sistemi 3 saatdır çöküb, kart və köçürmə əməliyyatları dayandı."**
>
> Bu gün biz sizə Caspian Bank-ın **1,5 terabaytlıq** əsas bank bazasını 24/7 fasiləsiz qoruyan və belə bir günü tarixdə qoyan **üç mərkəzli fasiləsizlik arxitekturasını** təqdim edirik.

### [Slayd 2 — Problem Nədir? · Ekranda: Əlövsət dayı yenidən cəhd edir, DC1 dayanıb]
> *(Danışarkən sağdakı **"Yenidən cəhd et ↻"** düyməsinə 1–2 dəfə klikləyin ki, TIMEOUT paketi divardan qayıtsın və bulud yenilənsin.)*
>
> Gəlin səbəbə baxaq: niyə bir server nasazlığı bütün bankı 3 saat dayandırdı? Ekranda gördüyünüz kimi, Əlövsət dayı yenidən cəhd edir, amma sorğu divara dəyib qayıdır — çünki bütün əməliyyatlar tək bir əsas mərkəzdən (**DC1**) asılıdır.
>
> Burada bir-birini gücləndirən **üç kritik problem** var:
> 1. **Adi backup xilas etmir:** 1,5 terabaytlıq bazanı backup-dan bərpa etmək dəqiqələr yox, saatlar çəkir. Hazır, isti ehtiyat nüsxə olmadan 3 saatlıq dayanma qaçılmazdır.
> 2. **Məlumat itkisi və etibar riski:** Qəza anında hələ backup olunmamış əməliyyatların itməsi bank üçün həm maliyyə, həm də hüquqi riskdir.
> 3. **Hesabat yükü əsas bazanı boğur:** Bankın gündəlik analitik və maliyyə hesabatları elə kart ödənişlərinin getdiyi əsas serverin üzərində işləyir və sistemi əlavə yükləyir.

### [Slayd 3 — Banka Dəyən Ziyan · Ekranda: `13,0 milyon ₼` + `1 saat / 3 saat / 6 saat` kalkulyatoru]
> *(Standart olaraq **3 saat — 13,0 milyon ₼** açıqdır. Əvvəlcə **"1 saat"** düyməsinə klikləyin, sonra **"3 saat"**-a qayıdın, sonda qısaca **"6 saat"**-ı göstərib yenidən **"3 saat"**-da saxlayın.)*
>
> İndi ən vacib biznes sualına gələk: **bu 3 saatlıq dayanma banka real olaraq nəyə başa gəlir?**
>
> Ekrandakı kalkulyator göstərir ki, dayanma uzandıqca ziyan xətti yox, sıçrayışla artır. 1 saatda təxmini kumulyativ risk `4,5 milyon ₼` idisə, yaşadığımız **3 saatlıq dayanmada** bu rəqəm **13 milyon manata** çatır (6 saatlıq böhranda isə `28,5 milyon ₼`-ə qalxır).
>
> 13 milyon manatın strukturu tam şəffafdır:
> - **4,2 milyon ₼** — pik saatlarda dayanmış kart, POS, köçürmə komissiyaları, çağrı mərkəzi və fövqəladə IT xərcləri;
> - **5,8 milyon ₼** — narazı qalıb əsas kartını və illik dövriyyəsini rəqib banka aparan müştərilərin (churn) gəlir itkisi;
> - **3,0 milyon ₼** — brend etibarı zərbəsi və tənzimləyici orqanın HA/DR tələblərinə görə cərimə riski.
>
> **Keçid:** Göründüyü kimi, dəyişməmək ən bahalı seçimdir. Bu 13 milyon manatlıq riski necə bağladığımızı və arxitekturamızı indi növbəti bölmədə canlı görəcəyik.

### [Sual gəlsə — Spiker 1 cavablandırır]
1. **CFO / Müəllim: "Riski necə hesablamısınız? 13 milyon ₼ rəqəmi haradan çıxdı?"**
   - *Cavab:* Biz 13 milyon manatı təkcə 3 saatın kassa itkisi kimi yox, bank sektoru üzrə **3 qatlı kumulyativ dayanma riski modeli** ilə hesablamışıq: birbaşa əməliyyat itkisi (`4,2M ₼` — pik saatlarda dayanan kart/POS dövriyyəsi, komissiyalar, çağrı mərkəzi və IT bərpa xərcləri), müştəri itkisi / Churn LTV (`5,8M ₼` — narazı müştərilərin cəmi 1–2%-nin 12 aylıq dövriyyəsini rəqib banka aparması) və etibar/tənzimləyici risk (`3,0M ₼` — HA/DR cərimə riski və brend bərpası). **Ən güclü bağlayıcı arqument:** *"Hətta daha konservativ yanaşıb bu 13 milyon ₼ rəqəmini **5 dəfə azaltsaq belə** (tutaq ki, cəmi 2,5M ₼), bizim Enterprise AG lisenziyamız (`$241,968 ≈ 411 min ₼`) yenə də tək bir dayanmada özünü **6 dəfədən çox** doğruldur."*
2. **CEO / Müəllim: "Adi backup ilə 1,5 TB bazanı niyə 5 dəqiqəyə qaldırmaq olmur?"**
   - *Cavab:* 1,5 TB tam backup faylını diskdən oxuyub bərpa etmək və son tranzaksiya loglarını ardıcıl tətbiq etmək fiziki I/O sürətinə görə saatlar çəkir. Dəqiqələrə düşmək üçün əvvəlcədən sinxron hazır olan isti nüsxə (HA replica) vacibdir.

---

## Spiker 2 — Həll və Arxitektura (~2:20)

### [Slayd 4 — Həllin Hədəfləri · Ekranda: İnteraktiv `Lokal HA · 40 km` / `Uzaq DR · 400 km` + `⚡ Əməliyyat göndər`]
> *(Standart olaraq **Lokal HA · 40 km** seçilidir. Danışarkən **"⚡ Əməliyyat göndər"** düyməsinə klikləyin ki, 1.4 ms sinxron gediş-gəliş canlansın. Sonra **Uzaq DR · 400 km** kartına klikləyib asinxron fərqi göstərin.)*
>
> Təşəkkürlər. Bu 13 milyon manatlıq riski bağlamaq üçün iki fərqli təhlükəyə iki dəqiq bərpa hədəfi qoyuruq. Burada iki əsas göstəricimiz var: **RPO** — qəzada ən çox nə qədər məlumat itə bilər, **RTO** — sistem nə qədər tez açılmalıdır.
>
> 1. **Lokal qəza — 40 km məsafədə Yüksək Əlçatanlıq (HA):** *(**"⚡ Əməliyyat göndər"** düyməsinə klikləyin)*  
>    DC1 ilə 40 km uzaqdakı DC2 arasında iki müstəqil fiber xəttlə (`< 2 ms` gecikmə) **sinxron** əlaqə qurulur. Bunu telefon danışığı kimi düşünün: qarşı tərəf "eşitdim" deməyincə söhbət bitmir. Yəni hər əməliyyat həm DC1-də, həm DC2-də təsdiqlənir. Nəticədə məlumat itkisi **sıfra yaxın (`RPO ≈ 0`)**, bərpa müddəti **5 dəqiqədən az (`RTO ≤ 5 dəq`)**, keçid isə **tam avtomatik** olur.
>
> 2. **Regional fəlakət — 400 km məsafədə Fəlakətdən Bərpa (DR):** *(İndi **Uzaq DR · 400 km** kartına klikləyin)*  
>    400 km məsafədə sinxron işləmək olmaz, çünki hər kart ödənişi uzaq şəhərdən cavab gözləyib ləngiyərdi. Ona görə DC3-ə **asinxron** köçürmə edirik — eynilə WhatsApp mesajı kimi: ödəniş DC1-də dərhal təsdiqlənir, dəyişikliklər arxa planda DC3-ə ötürülür. Burada hədəfimiz **`RPO ≤ 15 dəq`** və **`RTO ≤ 1 saat`**-dır. Keçid isə avtomatik yox, **CTO və baş DBA qərarı** ilə edilir ki, mümkün gecikmə əvvəlcədən qiymətləndirilsin.

### [Slayd 5 — Arxitektura · Ekranda: Mərkəzi dairə (`AG Listener`) + 3 DB silindri (`DC1`, `DC2`, `DC3`)]
> *(Əvvəlcə **Normal** rejimdə izah edin. Sonra addım-addım **"1-ci xəta"** və **"2-ci xəta"** düymələrinə klikləyin — və ya **"⚡ Ardıcıl göstər"** ilə avtomatik göstərin.)*
>
> İndi bu sistemin canlı olaraq necə işlədiyinə baxaq. Tövsiyə etdiyimiz texnologiya **SQL Server Enterprise Always On Availability Groups**-dur.
>
> - **Normal rejim:** Mərkəzdə gördüyünüz dairə — **AG Listener** — bütün mobil tətbiqlərin, filialların və kart sistemlərinin qoşulduğu **tək vahid ünvandır** (şirkətin qaynar xətti kimi: operator dəyişsə də nömrə eynidir). Normal işdə bütün yazılar sol yuxarıdakı **DC1 bazasına** gedir. Eyni anda **DC2 bazası** sinxron nüsxəni saxlayır və **Read-Only Routing** sayəsində bütün hesabat sorğularını öz üzərinə götürür. Beləliklə, hesabatlar əsas ödəniş bazasını zərrə qədər yükləmir. Aşağıdakı **DC3** isə 400 km uzaqda asinxron yenilənir.
>
> - **1-ci xəta (DC1 qəzası):** *(İndi **"1-ci xəta"** düyməsinə klikləyin)*  
>   Təsəvvür edin, DC1 serveri və ya enerji xətti dayandı. Eyni anda **WSFC və Witness kvorumu** (üçüncü hakim) dövrəyə girir — iki serverin "ikimiz də əsasıq" deməsinin, yəni *split-brain* riskinin qarşısını alır. Gördüyünüz kimi, mərkəzi dairədən çıxan trafik **avtomatik olaraq DC2 bazasına** yönlənir. Bu, iki mühərrikli təyyarə kimidir: biri dayansa belə, sərnişin — yəni Əlövsət dayı — uçuşun kəsildiyini hiss etmir.
>
> - **2-ci xəta (Regional fəlakət):** *(İndi **"2-ci xəta"** düyməsinə klikləyin)*  
>   Əgər bütün Bakı regionunda böyük fəlakət baş verib həm DC1, həm DC2 sıradan çıxsa, **CTO və baş DBA** replikasiya gecikməsini yoxlayıb təsdiq verir və mərkəzi trafik 400 km uzaqdakı **DC3 bazasına** yönəldilir.
>
> **Keçid:** Haqlı bir sual yaranır: niyə daha ucuz, sadə bir texnologiya — məsələn Log Shipping — seçmirik? Bunu fərziyyə ilə yox, öz keçirdiyimiz real sınaqla sübut edək.

### [Sual gəlsə — Spiker 2 cavablandırır]
1. **CTO: "400 km uzaqdakı DC3-ü də sinxron etsək, DR-də də RPO = 0 olmaz?"**
   - *Cavab:* Fiziki şəbəkə gecikməsi buna imkan vermir. 400 km məsafədə round-trip gecikmə 10–25 ms-ə çatır. Sinxron rejimdə hər bir kart ödənişi uzaq şəhərdən təsdiq gözləyərdi, üstəlik uzaq xətt qırılsa Bakıdakı əsas bank sistemi donardı. Buna görə 40 km sinxron (`< 2 ms`), 400 km asinxron optimaldır.
2. **CTO: "DC1 ilə DC2 arasında əlaqə qırılsa, ikisi də özünü əsas sayıb məlumatı korlamaz (split-brain)?"**
   - *Cavab:* Xeyr. Buna qarşı **WSFC (Windows Server Failover Clustering) + Witness** (Cloud və ya File Share Witness) kvorumu qurulur. 3 səsli sistemdə ən azı 2 səs toplayan tərəf əsas qalır, digəri avtomatik yazmanı dayandırır — *split-brain* mümkün deyil.

---

## Spiker 3 — Sübut və Müqayisə (~2:20)

### [Slayd 6 — Real Sınaq · Ekranda: SQL Server 2025 canlı `log.trn` simulyatoru (`Backup → Copy → Restore`)]
> *(Danışarkən **"▶ Sınağı işlət"** düyməsinə klikləyin ki, `log.trn` faylı Primary-dən Secondary-yə canlı getsin, və ya aşağıdakı 3 zaman düyməsinə (`19:29:01`, `19:30:27`, `19:31:22`) ardıcıl klikləyin.)*
>
> Biz təklifimizi təkcə sənədlər üzərində qurmadıq — özümüz **SQL Server 2025**-də iki lokal instansiya (`Primary` və `Secondary · Standby`) arasında real **Log Shipping** sınağı qurduq. Backup, Copy və Restore tapşırıqlarını mümkün olan ən sıx — **hər 1 dəqiqəlik** cədvəllə işlətdik.
>
> Log Shipping necə işləyir? Eynilə çekləri zərfə qoyub kuryerlə göndərmək kimi: fayl əvvəl yığılır (`Backup`), sonra kopyalanır (`Copy`), sonra qarşı tərəfə yüklənir (`Restore`). Kuryer yoldaykən qəza baş versə, son dəqiqələrin məlumatı itir.
>
> Sınaqda ölçdüyümüz faktiki nəticə ekrandadır:
> - **19:29:01** — Əsas bazaya yeni əməliyyatlar yazıldı (`Primary: 4 sətir`).
> - **19:30:27** — Üstündən 1 dəqiqə 26 saniyə keçsə də, ehtiyat bazada hələ köhnə 2 sətir görünürdü.
> - **19:31:22** — Yeni sətirlər yalnız **2 dəqiqə 21 saniyə** gecikmə ilə çatdı.
>
> Və ən vacibi — aşağıdakı qırmızı xəbərdarlığa baxın: **Standby rejimində hər restore anında hesabat oxuyan bütün istifadəçilər sistemdən atılır.** Dürüst qeyd edək ki, bu lokal sınaqdır, istehsal DR ölçməsi deyil; amma bir həqiqəti qəti sübut edir: **Log Shipping lokal HA-nın sıfır itki (`RPO ≈ 0`) və fasiləsiz hesabat tələbini ödəmir.**

### [Slayd 7 — Müqayisə · Ekranda: Sol tərəfdə 4-lük kliklənən cədvəl, sağ tərəfdə canlı Xal dairəsi və RTO barı]
> *(Danışarkən sol cədvəldə əvvəlcə **Log Shipping** (`1/4`), sonra **FCI + LS** (`2/4`), sonra **Hibrid AG+LS** (`3/4`) sətrlərinə klikləyin, sonda **Enterprise AG** (`4/4`) üzərində saxlayın.)*
>
> Dörd mümkün yanaşmanı eyni dörd meyara görə müqayisə etdik: Lokal HA, Uzaq DR, Fasiləsiz Hesabat və Vahid İdarəetmə:
> 1. **Log Shipping (`1/4`):** Ən ucuzdur, amma məlumat itkisi var, keçid əl ilədir (gecə nasazlığında 15–40 dəqiqə çəkə bilər) və hesabatlar kəsilir.
> 2. **FCI + Log Shipping (`2/4`):** İki server bir ortaq diskdən (SAN) istifadə edir — iki aşpaz, bir soyuducu kimi: soyuducu sıradan çıxsa, hər iki server eyni anda dayanır. Üstəlik passiv server hesabat oxumur.
> 3. **Hibrid: Enterprise AG + Log Shipping (`3/4`):** Bəzən soruşulur ki, DR hissəsini Log Shipping edib qənaət edək? Xeyr! Çünki DC1 və DC2 yenə Enterprise lisenziyası tələb edir — real qənaət olmur, əvəzində komanda iki fərqli texnologiyanı idarə etmək məcburiyyətində qalır.
> 4. **Enterprise Always On AG (`4/4 · TÖVSİYƏ OLUNUR`):** Bərpa müddətini 3 saatdan 5 dəqiqəyə — yəni **97% aşağı** salır və dörd tələbin hamısını vahid sistemdə qarşılayır.
>
> **Keçid:** Texniki olaraq qalib aydındır. Bəs maliyyə baxımından bu investisiya özünü necə doğruldur? Sözü maliyyə hissəsinə ötürürəm.

### [Sual gəlsə — Spiker 3 cavablandırır]
1. **Auditor / Müəllim: "2 dəq 21 san ölçdüyünüz Log Shipping sınağı istehsal mühiti deyil axı?"**
   - *Cavab:* Tamamilə doğrudur və bunu slaydda da açıq qeyd etmişik. Bu, SQL Server 2025-də iki lokal instansiya arasında keçirilmiş praktiki sınaqdır. Məqsədi istehsal DR sürətini iddia etmək yox, ən sıx 1 dəqiqəlik cədvəldə belə Log Shipping-in lokal HA üçün `RPO ≈ 0` tələbini ödəmədiyini və Standby oxuyanlarını kəsdiyini faktla göstərməkdir.
2. **CTO: "FCI + Log Shipping niyə keçmir?"**
   - *Cavab:* FCI ortaq SAN yaddaşından asılıdır — SAN sıradan çıxsa, hər iki server eyni anda dayanır (tək nöqtə riski). Üstəlik passiv server hesabatları oxuya bilmir, yük yenə əsas bazada qalır.

---

## Spiker 4 — İnvestisiya və ROI (~2:00)

### [Slayd 8 — İnvestisiya · Ekranda: `$241,968` sayğacı + DC1/DC2 Aktiv ↔ DC3 Passiv DR (`$0 əlavə*`) axını]
> Təşəkkürlər. Maliyyə tərəfində heç bir gizli rəqəm yoxdur — Microsoft-un rəsmi SQL Server 2022 per-core qiymətləri ilə dəqiq hesablamanı təqdim edirik.
>
> Enterprise Edition 2 nüvəlik paket **`$15,123`** təşkil edir. Bankın əsas əməliyyat serveri (**DC1 · 16 nüvə**) və sinxron HA + hesabat serveri (**DC2 · 16 nüvə**) birlikdə 32 aktiv nüvə edir — cəmi **`$241,968`**.
>
> Burada ağıllı bir lisenziya optimizasiyamız var: 400 km uzaqdakı üçüncü mərkəz (**DC3**) passiv DR nüsxəsidir. **Software Assurance (SA)** hüququ sayəsində gözləyən ehtiyat serverə əlavə lisenziya ödənilmir (`$0 əlavə lisenziya`). Eyni zamanda şəffaflıq üçün qeyd edirik: bu rəqəm tarixi SQL Server 2022 baza lisenziya hesablamasıdır; SA paketi, avadanlıq/fiber xətti, vergi və tətbiq xidmətləri satınalma mərhələsində ayrıca dəqiqləşdirilir.

### [Slayd 9 — Biznes Məntiqi / ROI · Ekranda: `13,0M ₼ risk` vs `~411 min ₼` tərəzisi + `3,2%` yaşıl xətt + Standard vs Enterprise]
> İndi CFO baxışından ən vacib sual: **niyə `$63,120`-lik Standard Edition seçməyək?**
>
> Çünki Standard versiyadakı Basic AG maksimum **2 serverlə** məhdudlaşır — yəni 3-cü DR mərkəzi olmur, ehtiyat nüsxədən hesabat oxunmur və hesabat yükü yenə əsas bazanın üstündə qalır. Başqa sözlə, Standard qənaət deyil — **13 milyon manatlıq riski açıq saxlamaqdır.**
>
> Ekrandakı tərəziyə və nisbət xəttinə baxın:
> - Bizim Enterprise lisenziyamız (`$241,968`) manat ekvivalentində təxminən **`411 min manat`** edir (`1 USD = 1.70 AZN`).
> - Tək bir 3 saatlıq dayanmanın kumulyativ riski isə **`13 milyon manat`**-dır.
> - Bu o deməkdir ki, fasiləsizlik investisiyamız bir dayanmanın ziyanının **cəmi 3,2%-idir**. Yəni sistem təkcə **bir dəfə** bankı 3 saatlıq çöküşdən qoruyanda öz xərcini **31 dəfə** çıxarmış olur.
>
> **Keçid:** Büdcə əsaslandırıldı. Bəs bu sistemi bankın gündəlik işini bir dəqiqə belə dayandırmadan necə qururuq? Son hissəni təqdim edək.

### [Sual gəlsə — Spiker 4 cavablandırır]
1. **CFO: "$241,968 çoxdur, Standard və ya Hibrid (AG + Log Shipping) ilə ucuz başa gətirmək olmaz?"**
   - *Cavab:* Standard Edition-dakı Basic AG maksimum 2 server dəstəkləyir (3-cü DR mərkəzi olmur) və ehtiyat nüsxəsi oxunmur. Hibrid variantda isə DC1 və DC2 yenə Enterprise lisenziyası tələb etdiyi üçün **heç bir lisenziya qənaəti yaranmır** — əksinə komanda iki fərqli texnologiyanı idarə edir və DR-də əl ilə bərpa riski artır.
2. **CFO: "Bu `$241,968`-ə hər şey daxildir?"**
   - *Cavab:* Tam şəffaf qeyd etmişik: bu rəqəm Microsoft SQL Server 2022 per-core tarixi qiyməti ilə 2 aktiv 16-nüvəli serverin baza lisenziyasıdır. SA paketi, fiber xətt, server avadanlığı, vergi və tətbiq xidmətləri satınalma mərhələsində ayrıca təkliflə dəqiqləşdirilir.

---

## Spiker 5 — İcra Planı və Nəticə (~2:10)

### [Slayd 10 — İcra Planı · Ekranda: 8 həftəlik yolda sürən `1,5 TB` maşın + 4 stansiya]
> *(Maşın avtomatik sürür; danışdığınız mərhələyə uyğun olaraq aşağıdakı **Həftə 1–2**, **Həftə 3–4**, **Həftə 5–6**, **Həftə 7–8** düymələrinə klikləyib maşını həmin dayanacağa sürə bilərsiniz.)*
>
> Belə böyük bir bank bazasını dəyişmək qorxulu görünə bilər, ona görə tətbiqi **sıfır sürprizli, 8 həftəlik 4 mərhələyə** bölmüşük:
> - **Həftə 1–2 (Təməl):** Lisenziya və SA şərtlərinin rəsmiləşdirilməsi, DC1–DC2 arasında iki müstəqil fiber xəttin `< 2 ms` gecikmə sınağı, WSFC klasteri və Witness kvorumunun qurulması.
> - **Həftə 3–4 (Sınaq):** AG replikasiyası və Read-Only Routing-in test mühitində tam yoxlanılması.
> - **Həftə 5–6 (1,5 TB Köçürmə):** Əsas 1,5 terabayt bazanın **həftəsonu, aşağı trafik pəncərəsində sıxılmış seeding** ilə köçürülməsi və AG Listener keçidi — yəni iş günlərində bank dayanmadan.
> - **Həftə 7–8 (Canlı Keçid):** Real failover sınaqları, rəsmi qəbul və canlı istismar.
>
> İş bununla bitmir: canlıya keçəndən sonra **hər rüb planlı bərpa təlimi (drill)** keçiriləcək və faktiki RPO/RTO rəqəmləri rəhbərliyə hesabat veriləcək.

### [Slayd 11 — Nəticə · Ekranda: "Sağlam və etibarlı sistem üçün bizə güvənin." + gülümsəyən Əlövsət dayı 👍 "Bu proqram dəhşətdieee, işlədin!"]
> İndi təqdimatın əvvəlindəki ssenariyə qayıdaq. Bu arxitektura işə düşəndən sonra Əlövsət dayı tətbiqi açıb 450 manat köçürməni basanda əməliyyat **0,4 saniyədə** təsdiqlənir. Arxa planda server nasazlığı baş versə belə, DC2 işi saniyələr içində götürür və müştəri heç nə hiss etmir — əksinə, ekranda gördüyünüz kimi məmnun qalıb başqalarına da tövsiyə edir.
>
> Yekun olaraq qarşınızda aydın bir seçim var:
> - **3 mərkəz**, **1 vahid arxitektura**;
> - **13 milyon manatlıq riskə** qarşı cəmi **3,2% qoruma xərci**;
> - **8 həftəlik** sıfır fasiləli icra planı.
>
> Bu gün sizdən istədiyimiz qərar konkretdir: **1-ci mərhələyə start verək** — lisenziya və SA şərtlərini təsdiqləyək, iki fiber xəttin gecikmə testinə başlayaq.
>
> **Sağlam və etibarlı sistem üçün bizə güvənin.** Diqqətinizə görə təşəkkür edirik, suallarınızı cavablandırmağa hazırıq!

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
