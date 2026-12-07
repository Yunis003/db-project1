export const pillars = [
  {
    title: "Fasiləsiz işləyin.",
    label: "YÜKSƏK ƏLÇATANLIQ",
    metric: "40 km",
    summary: "Sinxron qoruma. Avtomatik keçid.",
    detail:
      "Sinxron HA nüsxəsi təsdiqlənmiş əməliyyatları qoruyur. Hədəf: RPO ≈ 0 və ən gec 5 dəqiqəyə bərpa.",
    tag: "RPO ≈ 0 · RTO ≤ 5 dəq",
  },
  {
    title: "İnamla bərpa edin.",
    label: "FƏLAKƏTDƏN BƏRPA",
    metric: "400 km",
    summary: "Coğrafi ayrılıq. Hazır ehtiyat mərkəz.",
    detail:
      "Asinxron nüsxə regional fəlakət zamanı bərpanı təmin etmək üçün nəzərdə tutulur. Keçidə CTO və baş DBA qərar verir.",
    tag: "RPO ≤ 15 dəq · RTO ≤ 1 saat",
  },
  {
    title: "Hesabatları ayırın.",
    label: "OXUNA BİLƏN EHTİYAT NÜSXƏ",
    metric: "Yalnız oxuma",
    summary: "Hesabat yükü əsas bazadan ayrılır.",
    detail:
      "Read-Only Routing hesabatları HA nüsxəsinə yönəldir. Əsas serverin resursları bank əməliyyatlarına ayrılır.",
    tag: "Ayrı hesabat nüsxəsi",
  },
  {
    title: "İnvestisiyanı əsaslandırın.",
    label: "NƏZARƏTLİ BÜDCƏ",
    metric: "3 mərkəz",
    summary: "İki aktiv lisenziya. Bir passiv DR nüsxəsi.",
    detail:
      "Əsas server və hesabat nüsxəsi Enterprise ilə lisenziyalaşdırılır. Passiv DR hüquqları Software Assurance şərtlərinə əsaslanır.",
    tag: "Enterprise Always On AG",
  },
];
export const scenarios = [
  {
    name: "Normal iş rejimi",
    label: "ƏMƏLİYYATLAR VƏ HESABATLAR",
    title: "Bir bağlantı. Üç qoruma səviyyəsi.",
    text: "AG Listener əməliyyatları DC1-ə, yalnız oxunan hesabatları DC2-yə yönəldir. DC3 dəyişiklikləri asinxron qəbul edir.",
    roles: ["Əsas · oxuma / yazma", "HA · oxunan nüsxə", "DR · passiv nüsxə"],
    status: "Sinxron təsdiqləmə",
    note: "40 km · iki fiber xətt · hədəf < 2 ms",
  },
  {
    name: "Lokal keçid",
    label: "LOKAL SERVER NASAZLIĞI",
    title: "HA nüsxəsi işi üzərinə götürür.",
    text: "Kvorum və sinxronlaşma şərtləri ödənəndə DC2 əsas server olur. Listener tətbiqlərin yeni əsas serverə yenidən qoşulmasına imkan verir.",
    roles: [
      "DC1 əlçatan deyil",
      "Yeni əsas · oxuma / yazma",
      "DR · bərpa nüsxəsi",
    ],
    status: "Avtomatik keçid",
    note: "HA hədəfi · RPO ≈ 0 · RTO ≤ 5 dəq",
  },
  {
    name: "Regional bərpa",
    label: "REGİONAL FƏLAKƏT",
    title: "Regiondan kənarda bərpa.",
    text: "Yaxınlıqdakı hər iki mərkəz dayansa, CTO və baş DBA DC3-də bərpaya qərar verir. Mümkün məlumat itkisi qəbul edilməzdən əvvəl replikasiya gecikməsi yoxlanılır.",
    roles: [
      "DC1 əlçatan deyil",
      "DC2 əlçatan deyil",
      "DR aktivdir · oxuma / yazma",
    ],
    status: "İdarə olunan bərpa",
    note: "DR hədəfi · RPO ≤ 15 dəq · RTO ≤ 1 saat",
  },
];
export const deck = [
  [
    "Fasiləsizliyə hesablanıb.",
    "Caspian Bank · Yüksək əlçatanlıq və fəlakətdən bərpa",
    "1,5 TB əsas bank bazası üçün üç mərkəzli Enterprise Always On arxitekturası.",
  ],
  [
    "Üç saat çox uzundur.",
    "Problem və tələblər",
    "Server nasazlığı əsas bank bazasını 3 saat dayandırıb. Ssenari lokal HA, uzaq DR, hesabatların ayrılması və əsaslandırılmış büdcə tələb edir.",
  ],
  [
    "İki risk. İki bərpa hədəfi.",
    "HA və DR · RPO və RTO",
    "40 km HA: RPO ≈ 0, RTO ≤ 5 dəq. 400 km DR: RPO ≤ 15 dəq, RTO ≤ 1 saat. RPO mümkün məlumat itkisini, RTO isə bərpa müddətini göstərir.",
  ],
  [
    "Üç mərkəz. Bir arxitektura.",
    "Tövsiyə olunan həll",
    "DC1 əsas serverdir. DC2 sinxron və oxuna bilən HA nüsxəsidir. DC3 asinxron DR nüsxəsidir. AG Listener bağlantıları yönəldir; WSFC və Witness kvorumu idarə edir.",
  ],
  [
    "Bütün tələbləri birlikdə qarşılayın.",
    "Dörd yanaşmanın müqayisəsi",
    "Log Shipping sıfıra yaxın itki tələbini ödəmir. FCI + Log Shipping ortaq yaddaşdan asılıdır. Hibrid AG + LS idarəetməni mürəkkəbləşdirir. Enterprise AG HA, DR və hesabatları birləşdirir.",
  ],
  [
    "Fasiləsizliyə investisiya.",
    "Təqdimatdakı lisenziya hesablaması",
    "SQL Server 2022: 2 nüvəlik paket Standard üçün $3,945, Enterprise üçün $15,123. İki aktiv 16 nüvəli Enterprise server: $241,968. SA, infrastruktur, vergi və xidmətlər əlavədir.",
  ],
  [
    "Nəzəriyyəni sınaqdan keçirin.",
    "Eksperimentin qurulması",
    "SQL Server 2025 · iki lokal instansiya · CaspianBank_Test · FULL bərpa rejimi · TransactionsLog · hər dəqiqə Backup / Copy / Restore · Standby / Read-Only.",
  ],
  [
    "2 dəqiqə. 21 saniyə.",
    "Müşahidə olunan Log Shipping gecikməsi",
    "19:29:01: yeni sətirlər yazıldı. 19:30:27: ehtiyatda hələ görünmürdü. 19:31:22: göründü. Bu lokal ölçmə istehsal mühitində DR və ya AG keçidini təsdiqləmir.",
  ],
  [
    "Hazır nüsxə. Daha sürətli bərpa.",
    "Niyə Enterprise AG?",
    "Sıxılmış seeding 1,5 TB ilkin köçürməni dəstəkləyir. Sinxron HA sıfıra yaxın itkiyə, asinxron DR coğrafi ayrılığa xidmət edir. Read-Only Routing hesabatları ayırır; passiv DR hüquqları xərci azaldır.",
  ],
  [
    "Səkkiz həftəyə hazırlıq.",
    "Tətbiq və idarəetmə",
    "1–2-ci həftə: lisenziya, şəbəkə, WSFC, Witness. 3–4: AG və yönləndirmə sınaqları. 5–6: seeding və Listener keçidi. 7–8: bərpa sınaqları və işə salma. Rüblük sınaqlarda faktiki RPO/RTO qeydə alınır.",
  ],
  [
    "Növbəti əməliyyatı qoruyun.",
    "Yekun qərar",
    "Şəbəkə yoxlaması, bərpa sınaqları və lisenziya şərtlərinin dəqiqləşdirilməsi ilə üç mərkəzli Enterprise AG tövsiyə olunur. Təqdimatdakı 1 dəqiqədən az HA keçidi sınaqda yoxlanılmalı hədəfdir.",
  ],
  [
    "Sübutlara əsaslanan təklif.",
    "Mənbələr və komanda",
    "Microsoft Learn: AG, FCI, SQL Server 2022 buraxılışları və Log Shipping. Microsoft SQL Server 2022 qiymətləri. Qrup 546 · Nəzrin, Səidə, Tahir, Yunis, Ramal.",
  ],
];
// Gələcək təqdimat dəyişiklikləri üçün məzmun yerləri.
export const contentSlots = {
  Giriş: "[PPTX SLAYD 1 ÜÇÜN ƏSAS MƏQAMLARI BURAYA ƏLAVƏ EDİN]",
  Tələblər: "[PPTX SLAYD 2 ÜÇÜN ƏSAS MƏQAMLARI BURAYA ƏLAVƏ EDİN]",
  Arxitektura: "[PPTX SLAYD 4 ÜÇÜN ƏSAS MƏQAMLARI BURAYA ƏLAVƏ EDİN]",
  Eksperiment: "[PPTX SLAYD 8 ÜÇÜN ƏSAS MƏQAMLARI BURAYA ƏLAVƏ EDİN]",
  Yekun: "[PPTX SLAYD 11 ÜÇÜN ƏSAS MƏQAMLARI BURAYA ƏLAVƏ EDİN]",
};

// Scroll hekayəsi: hər mərhələdə mərkəzlərin rolu və aktiv xətlər.
export const story = [
  {
    title: "Hər əməliyyat iki yerdə yazılır.",
    text: "AG Listener yazıları DC1-ə yönəldir. DC2 təsdiqləyəndə əməliyyat bitmiş sayılır. DC3 dəyişiklikləri arxadan, asinxron qəbul edir.",
    analogy: "Sinxron — telefon danışığı: hər sözün eşidildiyinə əminsən. Asinxron — WhatsApp: yazıb işinə davam edirsən.",
    chips: ["RPO ≈ 0", "40 km sinxron", "400 km asinxron"],
    nodes: ["primary", "ready", "ready"],
    links: ["sync", "a13"],
  },
  {
    title: "Hesabatlar əsas serveri yormur.",
    text: "Read-Only Routing hesabat sorğularını oxuna bilən DC2 nüsxəsinə göndərir. Kart və köçürmə əməliyyatları DC1-də sürətli qalır.",
    analogy: "Log Shipping Standby rejimi hər restore zamanı oxuyanları sistemdən atır; AG-nin oxunan nüsxəsi isə canlı qalır.",
    chips: ["Ayrı hesabat yükü", "Əsas server azaddır"],
    nodes: ["primary", "reader", "ready"],
    links: ["sync", "a13", "report"],
  },
  {
    title: "DC1 dayansa, DC2 işi götürür.",
    text: "Kvorum və sinxronlaşma şərtləri ödənəndə keçid avtomatik baş verir. Listener tətbiqləri yeni əsas serverə yönəldir.",
    analogy: "İki mühərrikli təyyarə: biri dayansa, sərnişin hiss etmir. Witness isə iki serverin 'ikimiz də rəisik' deməsinin (split-brain) qarşısını alır.",
    chips: ["RPO ≈ 0", "RTO ≤ 5 dəq", "Avtomatik keçid"],
    nodes: ["offline", "primary", "ready"],
    links: ["a23"],
  },
  {
    title: "Region dayansa, DC3 işə düşür.",
    text: "DC1 və DC2 əlçatan olmasa, CTO və baş DBA 400 km uzaqdakı DC3-ə keçidə qərar verir. Qərardan əvvəl replikasiya gecikməsi yoxlanılır.",
    analogy: "Ehtiyat nüsxə başqa şəhərdəki bank seyfində saxlanılır. Keçid əllədir, çünki mümkün itki əvvəlcədən qiymətləndirilməlidir.",
    chips: ["RPO ≤ 15 dəq", "RTO ≤ 1 saat", "Əl ilə qərar"],
    nodes: ["offline", "offline", "primary"],
    links: [],
  },
];

export const findings = [
  ["HA üçün yaramır", "Ən sıx 1 dəqiqəlik cədvəldə belə 2 dəq 21 san gecikmə yarandı. Sıfıra yaxın itki tələbi ödənmir."],
  ["DR üçün yararlıdır", "Müşahidə olunan ≈ 2,5 dəqiqə 15 dəqiqəlik DR həddinin daxilindədir. Qeyd: lokal sınaqdır."],
  ["Hesabatlar üçün narahatdır", "Standby rejimində oxumaq olur, lakin hər restore anında oxuyan istifadəçilər sistemdən atılır."],
];

export const alternatives = [
  ["Standard + yalnız Log Shipping", "Ən ucuz yoldur, amma avtomatik keçid yoxdur. Sınaqda 2 dəq 21 san itki; gecə nasazlığında əl ilə bərpa 15–40 dəq çəkə bilər."],
  ["Standard + Basic AG", "Maksimum iki server. Bizə üç mərkəz lazımdır; ehtiyat nüsxə oxunmur, hesabatlar əsas serverə düşür."],
  ["Standard + FCI + Log Shipping", "Ortaq disk (SAN) tək nöqtə riskidir: sıradan çıxsa, hər iki server dayanır. Passiv server hesabat oxumur."],
  ["Enterprise AG + Log Shipping (hibrid)", "Əsas lisenziya xərci eynidir, real qənaət yoxdur. Komanda iki texnologiyanı idarə edir, DR-də əl ilə bərpa riski artır."],
  ["Database Mirroring / Replication", "Mirroring köhnəlib və ikiserverlidir. Replication HA/DR üçün deyil, cədvəl köçürmək üçündür."],
  ["400 km DR-i də sinxron etmək", "Hər ödəniş 400 km-dən cavab gözləyər (10–25 ms). Xətt qırılsa, Bakıdakı əsas sistem belə donar."],
];

export const glossary = [
  ["RPO", "Qəzada ən çox nə qədər məlumat itirə bilərik?", "Telefon 15 dəqiqə əvvəl iCloud-a yazılıbsa, son 15 dəqiqənin şəkilləri itir."],
  ["RTO", "Qəzadan sonra sistem nə qədər tez açılmalıdır?", "İşıq sönəndə generatorun neçə dəqiqəyə işə düşməsi."],
  ["Transaction Log", "Bazadakı hər dəyişikliyin ardıcıl yazıldığı jurnal.", "Təyyarənin qara qutusu, kassanın çek lenti."],
  ["Log Shipping", "Jurnalı fayl kimi kopyalayıb ehtiyat serverə yükləyən üsul.", "Çekləri zərfə qoyub kuryerlə göndərmək: kuryer yoldadırsa, son dəqiqələr itir."],
  ["FCI və SAN", "İki server bir ortaq diskdən istifadə edir.", "İki aşpaz, bir soyuducu: soyuducu xarab olsa, ikisi də dayanır."],
  ["AG Listener", "Tətbiqlərin qoşulduğu vahid ünvan.", "Şirkətin qaynar xətti: operator dəyişsə də nömrə eynidir."],
  ["Witness", "Kvorumda üçüncü hakim; kimin əsas olduğunu müəyyən edir.", "İki mübahisə edən arasında səsvermə tək rəqəmli olsun deyə üçüncü hakim."],
  ["Software Assurance", "Passiv DR serverə əlavə lisenziya ödəməmək hüququ.", "Gözləyən ehtiyat server üçün ayrıca bilet almamaq."],
];
