export type SlideVisualKind =
  | "scenario-crash"
  | "elovset-problem"
  | "bank-damage"
  | "sla-targets"
  | "failover-sim"
  | "lab-timeline"
  | "compare-bars"
  | "budget-card"
  | "roi-balance"
  | "roadmap-stepper"
  | "result-thumbsup";

export interface PitchChapter {
  id: string;
  num: string;
  label: string;
  startSlide: number;
  summary: string;
}

export interface PitchSlide {
  id: string;
  chapterIndex: number;
  stage: string;
  title: string;
  subtitle: string;
  points: string[];
  metrics?: { value: string; label: string }[];
  visual: SlideVisualKind;
  footnote?: string;
}

export const chapters: PitchChapter[] = [
  {
    id: "intro",
    num: "01",
    label: "Giriş",
    startSlide: 0,
    summary: "Real ssenari: sistem çökəndə nə baş verir?",
  },
  {
    id: "problem",
    num: "02",
    label: "Problem",
    startSlide: 1,
    summary: "3 saatlıq dayanma və müştəri xətaları",
  },
  {
    id: "damage",
    num: "03",
    label: "Ziyan",
    startSlide: 2,
    summary: "3 saatlıq dayanmanın gəlir və etibar zərbəsi",
  },
  {
    id: "solution",
    num: "04",
    label: "Həll",
    startSlide: 3,
    summary: "3 mərkəzli Enterprise Always On AG",
  },
  {
    id: "proof",
    num: "05",
    label: "Sübut",
    startSlide: 5,
    summary: "SQL Server 2025 sınağı və müqayisə",
  },
  {
    id: "investment",
    num: "06",
    label: "İnvestisiya",
    startSlide: 7,
    summary: "$241,968 büdcə və biznes məntiqi",
  },
  {
    id: "result",
    num: "07",
    label: "Nəticə",
    startSlide: 9,
    summary: "8 həftəlik icra və yekun qərar",
  },
];

export const pitchSlides: PitchSlide[] = [
  {
    id: "intro",
    chapterIndex: 0,
    stage: "GİRİŞ · REAL SSENARİ",
    title: "Bir nasazlıq. Bütün bank dayanır.",
    subtitle: "1,5 TB əsas bank bazası üçün fasiləsizlik təklifi.",
    points: [],
    metrics: [
      { value: "1,5 TB", label: "Əsas baza" },
      { value: "3 mərkəz", label: "HA + DR qoruma" },
      { value: "24/7", label: "Fasiləsiz əməliyyat" },
    ],
    visual: "scenario-crash",
  },
  {
    id: "problem",
    chapterIndex: 1,
    stage: "PROBLEM NƏDİR?",
    title: "3 saatlıq dayanma.",
    subtitle: "Əlövsət dayı ödəniş etməyə çalışır — sistem cavab vermir.",
    points: [
      "Müştəri ödənişləri və kart axını 3 saat dayandı",
      "Yalnız backup ilə 1,5 TB tez bərpa olunmur",
      "Hesabat sorğuları əsas əməliyyat bazasını yükləyir",
    ],
    visual: "elovset-problem",
  },
  {
    id: "damage",
    chapterIndex: 2,
    stage: "BANKA DƏYƏN ZİYAN · 3 SAAT",
    title: "13 milyon ₼ risk. Bir dayanmada.",
    subtitle: "Dayanan yalnız server deyil — gəlir, müştəri və etibar itir.",
    points: [
      "Birbaşa dayanmış əməliyyat və komissiya itkisi",
      "Rəqib banka keçən narazı müştərilər",
      "Brend etibarı zərbəsi və tənzimləyici cərimə riski",
    ],
    visual: "bank-damage",
    footnote:
      "13M ₼ — birbaşa dayanma, müştəri axını və etibar təsirini birləşdirən kumulyativ risk ssenarisidir.",
  },
  {
    id: "targets",
    chapterIndex: 3,
    stage: "HƏLLİN HƏDƏFLƏRİ · HA VƏ DR",
    title: "İki risk. İki dəqiq hədəf.",
    subtitle: "Lokal qəzada dəqiqələr, regional fəlakətdə idarə olunan bərpa.",
    points: [
      "Lokal HA (40 km): RPO ≈ 0 · RTO ≤ 5 dəq",
      "Uzaq DR (400 km): RPO ≤ 15 dəq · RTO ≤ 1 saat",
    ],
    visual: "sla-targets",
    footnote: "Hədəflər rüblük keçid sınaqlarında təsdiqlənir.",
  },
  {
    id: "architecture",
    chapterIndex: 3,
    stage: "ARXİTEKTURA · ENTERPRISE ALWAYS ON AG",
    title: "3 mərkəz. 1 vahid bağlantı.",
    subtitle: "DC1 əməliyyatlar, DC2 sinxron HA + hesabatlar, DC3 uzaq DR.",
    points: [
      "AG Listener bağlantıları avtomatik yönəldir",
      "Read-Only Routing hesabatları DC2-yə ayırır",
      "WSFC + Witness split-brain riskini aradan qaldırır",
    ],
    visual: "failover-sim",
  },
  {
    id: "experiment",
    chapterIndex: 4,
    stage: "REAL SINAQ · SQL SERVER 2025",
    title: "2 dəq 21 san gecikmə.",
    subtitle: "Log Shipping lokal sınaqda sıfır itki tələbini ödəmədi.",
    points: [
      "Hər dəqiqəlik Backup / Copy / Restore cədvəli",
      "Standby oxuyanları restore anında kəsilir",
    ],
    visual: "lab-timeline",
    footnote: "Lokal sınaq nəticəsidir; istehsal DR ölçməsi deyil.",
  },
  {
    id: "comparison",
    chapterIndex: 4,
    stage: "MÜQAYİSƏ · NİYƏ ENTERPRISE AG?",
    title: "Niyə ucuz yol işləmir?",
    subtitle: "Yalnız Enterprise AG bütün 4 tələbi birlikdə qarşılayır.",
    points: [
      "Log Shipping — məlumat itkisi və əl ilə keçid",
      "FCI + LS — ortaq disk (SAN) tək nöqtə riski",
      "Hibrid — eyni lisenziya, ikiqat idarəetmə yükü",
    ],
    visual: "compare-bars",
  },
  {
    id: "budget",
    chapterIndex: 5,
    stage: "İNVESTİSİYA · ŞƏFFAF LİSENZİYA",
    title: "$241,968",
    subtitle: "2 aktiv 16-nüvəli Enterprise server + passiv DR hüququ.",
    points: [
      "Enterprise (2 nüvə paketi): $15,123",
      "2 aktiv server (32 nüvə): $241,968",
      "DC3 passiv DR: SA ilə əlavə lisenziyasız",
    ],
    visual: "budget-card",
    footnote:
      "SQL Server 2022 tarixi qiymətləridir; SA, infrastruktur və xidmətlər əlavədir.",
  },
  {
    id: "roi",
    chapterIndex: 5,
    stage: "BİZNES MƏNTİQİ · DƏYƏR VƏ RİSK",
    title: "Ucuz seçim baha başa gəlir.",
    subtitle: "Standard ($63,120) qənaət deyil — 3 əsas tələb açıq qalır.",
    points: [
      "Basic AG yalnız 2 serverlidir, 3-cü mərkəz yoxdur",
      "Ehtiyat nüsxə oxunmur, hesabatlar əsas bazaya düşür",
      "13M ₼ riskə qarşı $241,968 (~411 min ₼) cəmi ~3,2% sığortadır",
    ],
    visual: "roi-balance",
  },
  {
    id: "roadmap",
    chapterIndex: 6,
    stage: "İCRA PLANI · 8 HƏFTƏ",
    title: "Sıfır fasilə ilə 4 mərhələ.",
    subtitle: "Həftəsonu sıxılmış köçürmə, rüblük bərpa təlimləri.",
    points: [
      "İki müstəqil fiber xətt (< 2 ms SLA hədəfi)",
      "Witness kvorumu + CTO / baş DBA DR nəzarəti",
    ],
    visual: "roadmap-stepper",
  },
  {
    id: "result",
    chapterIndex: 6,
    stage: "NƏTİCƏ",
    title: "Sağlam və etibarlı sistem üçün bizə güvənin.",
    subtitle: "3 mərkəz · 8 həftə · fasiləsiz Caspian Bank.",
    points: [
      "Əlövsət dayının ödənişi kəsintisiz, saniyələrdə təsdiqlənir",
      "RPO ≈ 0 lokal qoruma · 400 km regional təhlükəsizlik",
      "Həftə 1-dən başlayaraq tam nəzarətli tətbiq",
    ],
    visual: "result-thumbsup",
  },
];

export const pillars = [
  {
    title: "Fasiləsiz əməliyyat.",
    label: "YÜKSƏK ƏLÇATANLIQ",
    metric: "40 km",
    summary: "Sinxron qoruma. Avtomatik keçid.",
    detail:
      "DC2 təsdiqlənmiş hər əməliyyatı sinxron saxlayır. Hədəf: RPO ≈ 0, RTO ≤ 5 dəq.",
    tag: "RPO ≈ 0 · RTO ≤ 5 dəq",
  },
  {
    title: "Regional təhlükəsizlik.",
    label: "FƏLAKƏTDƏN BƏRPA",
    metric: "400 km",
    summary: "Coğrafi ayrılıq. İdarə olunan bərpa.",
    detail:
      "DC3 asinxron nüsxə ilə regional fəlakətdən qoruyur. Keçidə CTO və baş DBA qərar verir.",
    tag: "RPO ≤ 15 dəq · RTO ≤ 1 saat",
  },
  {
    title: "Sürətli hesabatlar.",
    label: "OXUNA BİLƏN NÜSXƏ",
    metric: "Yalnız oxuma",
    summary: "Hesabat yükü əsas bazadan ayrılır.",
    detail:
      "Read-Only Routing hesabatları DC2-yə yönəldir; DC1 yalnız ödəniş və kartlara işləyir.",
    tag: "Ayrı hesabat yükü",
  },
  {
    title: "Əsaslandırılmış büdcə.",
    label: "NƏZARƏTLİ İNVESTİSİYA",
    metric: "3 mərkəz",
    summary: "2 aktiv lisenziya. 1 passiv DR.",
    detail:
      "DC1 və DC2 Enterprise ilə lisenziyalaşdırılır; passiv DC3 Software Assurance hüququ ilə qorunur.",
    tag: "$241,968 · Enterprise AG",
  },
];

export const scenarios = [
  {
    name: "Normal iş rejimi",
    label: "ƏMƏLİYYATLAR VƏ HESABATLAR",
    title: "Bir bağlantı. Üç qoruma səviyyəsi.",
    text: "AG Listener yazıları DC1-ə, hesabatları DC2-yə yönəldir. DC3 dəyişiklikləri asinxron qəbul edir.",
    roles: ["Əsas · oxuma / yazma", "HA · oxunan nüsxə", "DR · passiv nüsxə"],
    status: "Sinxron təsdiqləmə",
    note: "40 km · iki fiber xətt · hədəf < 2 ms",
  },
  {
    name: "Lokal keçid",
    label: "LOKAL SERVER NASAZLIĞI",
    title: "DC2 işi avtomatik götürür.",
    text: "Kvorum və sinxronlaşma ödənəndə DC2 əsas olur. Listener tətbiqləri əl müdaxiləsiz yönləndirir.",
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
    title: "400 km uzaqdan bərpa.",
    text: "Hər iki lokal mərkəz dayansa, CTO və baş DBA replikasiya gecikməsini yoxlayıb DC3-ü aktivləşdirir.",
    roles: [
      "DC1 əlçatan deyil",
      "DC2 əlçatan deyil",
      "DR aktivdir · oxuma / yazma",
    ],
    status: "İdarə olunan bərpa",
    note: "DR hədəfi · RPO ≤ 15 dəq · RTO ≤ 1 saat",
  },
];

export const story = [
  {
    title: "Hər əməliyyat iki yerdə yazılır.",
    text: "AG Listener yazıları DC1-ə göndərir. DC2 təsdiqləyəndə əməliyyat tamamlanır; DC3 asinxron yenilənir.",
    analogy: "Sinxron — telefon zəngi. Asinxron — mesaj göndərib işinə davam etmək.",
    chips: ["RPO ≈ 0", "40 km sinxron", "400 km asinxron"],
    nodes: ["primary", "ready", "ready"],
    links: ["sync", "a13"],
  },
  {
    title: "Hesabatlar əsas serveri yormur.",
    text: "Read-Only Routing hesabatları DC2-yə ayırır. Kart və köçürmələr DC1-də sürətli qalır.",
    analogy: "Log Shipping Standby hər restore zamanı oxuyanları kəsir; AG-də hesabatlar canlı qalır.",
    chips: ["Ayrı hesabat yükü", "DC1 azaddır"],
    nodes: ["primary", "reader", "ready"],
    links: ["sync", "a13", "report"],
  },
  {
    title: "DC1 dayansa, DC2 işi götürür.",
    text: "Kvorum təsdiqlənəndə keçid avtomatik baş verir. Listener tətbiqləri yeni əsas serverə qoşur.",
    analogy: "İki mühərrikli təyyarə: biri dayansa, uçuş davam edir. Witness split-brain-i önləyir.",
    chips: ["RPO ≈ 0", "RTO ≤ 5 dəq", "Avtomatik keçid"],
    nodes: ["offline", "primary", "ready"],
    links: ["a23"],
  },
  {
    title: "Region dayansa, DC3 işə düşür.",
    text: "DC1 və DC2 dayanarsa, CTO və baş DBA gecikməni yoxlayıb 400 km uzaqdakı DC3-ə keçir.",
    analogy: "Başqa şəhərdəki ehtiyat seyf: qərar əllə verilir ki, mümkün itki əvvəlcədən bilinsin.",
    chips: ["RPO ≤ 15 dəq", "RTO ≤ 1 saat", "CTO + DBA qərarı"],
    nodes: ["offline", "offline", "primary"],
    links: [],
  },
];

export const findings = [
  [
    "HA üçün yaramır",
    "1 dəqiqəlik cədvəldə belə 2 dəq 21 san gecikmə yarandı. Sıfır itki tələbi ödənmir.",
  ],
  [
    "DR həddi daxilindədir",
    "≈ 2,5 dəqiqə 15 dəqiqəlik DR həddindən kiçikdir (lokal sınaq müşahidəsi).",
  ],
  [
    "Hesabatları kəsir",
    "Standby rejimində hər restore anında oxuyan istifadəçilər sistemdən atılır.",
  ],
];

export const alternatives = [
  [
    "Standard + Log Shipping",
    "Ən ucuzdur, amma avtomatik keçid yoxdur. Sınaqda 2 dəq 21 san gecikmə; əl ilə bərpa 15–40 dəq çəkə bilər.",
  ],
  [
    "Standard + Basic AG",
    "Maksimum 2 server. 3-cü DR mərkəzi yoxdur, ehtiyat nüsxə oxunmur.",
  ],
  [
    "Standard + FCI + Log Shipping",
    "Ortaq disk (SAN) tək nöqtə riskidir: sıradan çıxsa, hər iki server dayanır.",
  ],
  [
    "Hibrid: Enterprise AG + Log Shipping",
    "Əsas lisenziya xərcini azaltmır, qənaət yoxdur; iki texnologiya əməliyyat riskini artırır.",
  ],
  [
    "400 km DR-i sinxron etmək",
    "Hər ödəniş 400 km cavab gözləyər (10–25 ms); xətt qırılsa, əsas bank sistemi donar.",
  ],
];

export const glossary = [
  ["RPO", "Maksimum məlumat itkisi həddi.", "Son backup-dan qəzaya qədər olan zaman."],
  ["RTO", "Maksimum bərpa müddəti.", "İşıq sönəndə generatorun açılma vaxtı."],
  ["AG Listener", "Tətbiqlərin vahid bağlantı ünvanı.", "Operator dəyişsə də dəyişməyən qaynar xətt."],
  ["Witness", "Kvorumda üçüncü hakim.", "Split-brain-in qarşısını alan tək səs."],
  ["Read-Only Routing", "Hesabatların ayrıca nüsxəyə yönlənməsi.", "Kassanı ləngitməyən ayrıca mühasibat xətti."],
  ["Software Assurance", "Passiv DR lisenziya hüququ.", "Gözləyən ehtiyat serverə əlavə bilet ödəməmək."],
];
