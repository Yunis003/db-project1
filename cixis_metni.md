# Caspian Bank — Fasiləsizlik Arxitekturası: Çıxış Mətni (5 Nəfərlik Bölgü)

**Hədəf auditoriya:** Bankın İdarə Heyəti (CEO, CFO, CTO)  
**Ümumi müddət:** ~6 dəqiqə 35 saniyə (hər çıxışçı ~1–1,5 dəqiqə)  
**Qeyd:** Ekranda "Spiker" yazısı görünmür — slaydlar təmiz biznes bölmələri (`01 Giriş` … `07 Nəticə`) ilə gedir, bölgü yalnız bu sənəd əsasında aparılır.  
**Klaviatura:** `→` / `Space` növbəti slayd · `←` əvvəlki slayd · `1`–`7` bölmələrə birbaşa keçid · `Esc` bağla

---

## Ümumi Bölgü Cədvəli

| Çıxışçı | Mərhələ | Slaydlar | Müddət | Əsas məqsəd |
| :--- | :--- | :--- | :--- | :--- |
| **Spiker 1** | Giriş, Problem və Ziyan | Slayd 1–3 | 1:30 | Əlövsət dayının real ssenarisi + 3 saatlıq dayanmanın banka ziyanı |
| **Spiker 2** | Həll və Arxitektura | Slayd 4–5 | 1:20 | 3 mərkəzli Enterprise Always On AG-ni canlı simulyasiya etmək |
| **Spiker 3** | Sübut və Müqayisə | Slayd 6–7 | 1:20 | Real SQL Server 2025 sınağı ilə ucuz yolun niyə işləmədiyini sübut etmək |
| **Spiker 4** | İnvestisiya və ROI | Slayd 8–9 | 1:10 | `$241,968` büdcənin biznes məntiqini və tərəzisini göstərmək |
| **Spiker 5** | İcra Planı və Nəticə | Slayd 10–11 | 1:15 | 8 həftəlik planı verib yekun sloqanla satışı bağlamaq |

---

## Spiker 1 — Giriş, Problem və Banka Dəyən Ziyan (1:30)

### [Slayd 1 — Giriş · Ekranda: Əlövsət dayı 450 ₼ göndərir → 503 Xəta + `#@%?!` buludu → "SON XƏBƏR"]
> *(Animasiyanın 3 mərhələsinin — Ödəniş → Xəta → Son xəbər — axmasına imkan verin və ya 1/2/3 düymələri ilə özünüz keçin)*
>
> Salam hörmətli rəhbərlik. Gəlin real bir ssenari ilə başlayaq. Saat 14:15-dir. Müştərimiz **Əlövsət dayı** Caspian Bank tətbiqinə girib təcili 450 manat köçürmə etmək istəyir. Düyməni basır — **503 xətası**. Əlövsət dayının reaksiyasını ekranda görürsünüz (`#@%?!`) — haqlıdır da. Bir neçə dəqiqə sonra isə xəbər çıxır: *"Caspian Bank-ın əsas sistemi 3 saatdır çöküb, bütün kart ödənişləri dayandı."*

### [Slayd 2 — Problem Nədir? · Ekranda: Əlövsət dayı yenidən cəhd edir, DC1 dayanıb]
> *(Danışarkən **"Yenidən cəhd et ↻"** düyməsinə klikləyin ki, TIMEOUT və yeni `#@%?!` buludu canlı görünsün)*
>
> Problem nədir? Əlövsət dayı yenidən cəhd edir, amma sorğu divara dəyib qayıdır — çünki bütün bank tək əsas mərkəzdən (DC1) asılıdır. 1,5 terabaytlıq bazanı yalnız backup-dan dəqiqələr içində qaldırmaq olmur, üstəlik ağır hesabatlar da elə bu bazanı yükləyir.

### [Slayd 3 — Banka Dəyən Ziyan · Ekranda: 14:15 eniş qrafiki + itki göstəriciləri]
> Bəs bu 3 saatlıq dayanma **banka nəyə başa gəlir?** Dayanan yalnız server deyil:
> - **Birbaşa gəlir itkisi:** 180 dəqiqə ərzində dayanmış kart dövriyyəsi və itirilən komissiyalar.
> - **Müştəri itkisi:** Əsəbiləşən Əlövsət dayı kimi yüzlərlə müştəri çağrı mərkəzini doldurur, sosial şəbəkədə yazır və rəqib banka keçir.
> - **Tənzimləyici və etibar riski:** Sektor təhlillərinə görə kritik bank dayanmasının saatlıq xərci yüz minlərlə dollarla ölçülür.
>
> **Keçid:** Bu zərbəni bir daha yaşamamaq üçün təklif etdiyimiz həlli növbəti hissədə görək.

---

## Spiker 2 — Həll və Arxitektura (1:20)

### [Slayd 4 — Həllin Hədəfləri · Ekranda: HA 40 km vs DR 400 km dairələr + canlı siqnal yarışı]
> Təşəkkürlər. Biz iki fərqli riskə iki dəqiq bərpa hədəfi qoyuruq:
> - **Lokal qəza (40 km · HA):** Sinxron qoruma (`< 2 ms`), məlumat itkisi sıfra yaxın (`RPO ≈ 0`), bərpa **5 dəqiqədən az** (`RTO ≤ 5 dəq`) və tam avtomatik keçid.
> - **Regional fəlakət (400 km · DR):** Asinxron köçürmə, maksimum 15 dəqiqəlik məlumat həddi (`RPO ≤ 15 dəq`) və **1 saatdan az** bərpa (`RTO ≤ 1 saat`), CTO və baş DBA qərarı ilə.

### [Slayd 5 — Arxitektura · Ekranda: Canlı 3-mərkəzli simulyasiya]
> *(Əvvəlcə **Normal** rejimi göstərin)*  
> Həllimiz **SQL Server Enterprise Always On Availability Groups** üzərində qurulur. Bütün tətbiqlər tək ünvana — **AG Listener**-ə qoşulur. Yazılar **DC1**-ə gedir, **DC2** hər əməliyyatı sinxron saxlayır və hesabatları öz üzərinə götürür. **DC3** isə 400 km uzaqda asinxron yenilənir.
>
> *(İndi **"DC1 qəzası"** düyməsinə klikləyin — Witness kvorumu görünür)*  
> DC1 dayanan kimi Witness kvorumu təsdiqlənir, **DC2 avtomatik əsas server olur**. Əlövsət dayı heç nə hiss etmir.
>
> *(Qısaca **"Regional DR"** düyməsinə klikləyin)*  
> Regional fəlakətdə isə rəhbərlik gecikməni yoxlayıb DC3-ü aktivləşdirir.
>
> **Keçid:** Bəs niyə daha ucuz həllər bu işi görmür? Bunu real sınaq nəticələri ilə göstərək.

---

## Spiker 3 — Sübut və Müqayisə (1:20)

### [Slayd 6 — Real Sınaq · Ekranda: 2 dəq 21 san canlı izləmə + Primary/Secondary sətirləri]
> Biz təklifimizi təkcə nəzəriyyəyə yox, **SQL Server 2025**-də keçirdiyimiz lokal Log Shipping sınağına əsaslandırdıq. Backup, Copy və Restore tapşırıqlarını ən sıx — **hər 1 dəqiqəlik** cədvəllə işlətdik.
>
> Nəticə ekrandadır: saat **19:29:01**-də yazılan 4 sətir **19:30:27**-də ehtiyatda hələ görünmürdü, yalnız **19:31:22**-də çatdı — **2 dəqiqə 21 saniyə** gecikmə. Bu lokal sınaq qəti göstərir: Log Shipping HA üçün sıfır itki tələbini ödəmir, üstəlik Standby rejimində hər restore zamanı hesabat oxuyanları sistemdən atır.

### [Slayd 7 — Müqayisə · Ekranda: −97% RTO azalması + Enterprise AG cədvəli]
> Dörd yanaşmanın müqayisəsi aydındır:
> - **Log Shipping** itki və əl ilə keçid yaradır.
> - **FCI + Log Shipping** ortaq diskdən (SAN) asılıdır — disk dayansa, iki server birlikdə dayanır.
> - **Hibrid (AG + LS)** əsas lisenziya xərcini azaltmır, əksinə iki texnologiya yükü yaradır.
>
> Yalnız **Enterprise Always On AG** bərpa müddətini 3 saatdan 5 dəqiqəyə — yəni **97% aşağı** salır və bütün dörd tələbi bir dam altında qarşılayır.
>
> **Keçid:** İndi bu seçimin maliyyə əsaslandırmasına baxaq.

---

## Spiker 4 — İnvestisiya və ROI (1:10)

### [Slayd 8 — İnvestisiya · Ekranda: $241,968 + 2 aktiv / 1 passiv DR axını]
> Rəqəmlərimiz tam şəffafdır. SQL Server 2022 qiymətləri ilə Enterprise 2-nüvəlik paket `$15,123`-dir. İki aktiv 16-nüvəli server (DC1 və DC2) cəmi **$241,968** edir.
>
> Əsas optimizasiya: 400 km uzaqdakı **DC3** passiv DR nüsxəsidir və **Software Assurance** şərtləri ilə ona əlavə lisenziya ödənilmir. Qeyd edək ki, SA, infrastruktur və xidmətlər satınalma mərhələsində ayrıca dəqiqləşdirilir.

### [Slayd 9 — Biznes Məntiqi · Ekranda: Ziyan vs Qoruma tərəzisi + Standard $63,120 vs Enterprise $241,968]
> Haqlı sual yaranır: niyə `$63,120`-lik Standard versiyanı seçməyək? Çünki Standard-dakı Basic AG maksimum **2 server** dəstəkləyir — 3-cü DR mərkəzi olmur, ehtiyat nüsxə oxunmur və hesabatlar yenə əsas bazaya düşür.
>
> Ekrandakı tərəzi hər şeyi deyir: bir 3 saatlıq bank dayanmasının ziyanı və etibar itkisi bu lisenziya fərqindən qat-qat ağırdır.
>
> **Keçid:** İndi bu sistemi bankı dayandırmadan 8 həftəyə necə tətbiq edəcəyimizi və yekun nəticəni görək.

---

## Spiker 5 — İcra Planı və Nəticə (1:15)

### [Slayd 10 — İcra Planı · Ekranda: 8 həftə / 4 mərhələ yol xəritəsi]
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

---

## Rəhbərliyin Mümkün Çətin Sualları (Q&A Hazırlığı)

1. **CFO: "$241,968 çoxdur, hibrid və ya Standard ilə başlaya bilmərik?"**  
   *Cavab:* Standard 3-cü DR mərkəzini və oxunan hesabat nüsxəsini dəstəkləmir. Hibrid (Enterprise AG + Log Shipping) isə lisenziya xərcini azaltmır, çünki DC1 və DC2 yenə Enterprise tələb edir — əvəzində iki texnologiya idarə etmə riski yaradır.
2. **CTO: "1,5 TB bazanı köçürəndə bankın gündəlik işi ləngiməyəcək?"**  
   *Cavab:* Xeyr. İlkin köçürmə (compressed seeding) həftəsonu, aşağı trafik pəncərəsində planlaşdırılır və 3–4-cü həftədə şəbəkə ötürmə gücü öncədən yoxlanılır.
3. **CTO: "400 km uzaqdakı DC3-ü də sinxron etsək olmaz?"**  
   *Cavab:* 400 km məsafədə gecikmə 10–25 ms-ə çatır. Sinxron rejimdə hər ödəniş uzaq mərkəzi gözləyər, xətt qırılsa əsas bank sistemi donar. Buna görə 40 km sinxron, 400 km asinxron seçilib.
4. **Auditor / Müəllim: "2 dəq 21 san sınağınız istehsal mühitidir?"**  
   *Cavab:* Xeyr, dürüst qeyd etmişik: bu, SQL Server 2025-də lokal sınaq müşahidəsidir. Məqsədi planlı Log Shipping-in HA üçün sıfır itki tələbini ödəmədiyini praktiki göstərməkdir.
