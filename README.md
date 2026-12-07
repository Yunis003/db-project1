# Caspian — Fasiləsizlik layihəsi

React + TypeScript + Vite. Sayt Azərbaycan dilindədir və təqdimatla izah sənədi əsasında hazırlanıb.

## Noutbukda işə salmaq

1. Node.js 22 və ya daha yeni versiyanı quraşdırın. npm onunla birlikdə gəlir.
2. ZIP faylını çıxarın və `caspian-continuity` qovluğunu VS Code-da açın.
3. Həmin qovluqda terminalı açın:

```sh
npm ci
npm run dev
```

Terminalda göstərilən lokal ünvanı açın — adətən http://localhost:5173.
Dayandırmaq üçün Ctrl+C basın.

`npm ci` bütün asılılıqları `package-lock.json` faylında göstərilən dəqiq versiyalarla quraşdırır. Bundan sonra ayrıca `npm install` işlətmək lazım deyil. Node.js və npm əvvəlcədən quraşdırılmalıdır.

ChatGPT hesabı, API açarı və ya server xidməti tələb olunmur. İlkin paket quraşdırılmasından sonra sayt lokal işləyir. İnternet olduqda Google Fonts şriftləri yüklənir; olmadıqda sistem şriftləri istifadə edilir.

## İstehsal versiyası

```sh
npm run build
```

Hazır fayllar `dist/` qovluğunda yaranır.

## Fayllar

- `src/main.tsx` — səhifə bölmələri və mətnlər.
- `src/content.ts` — əsas məqamlar, ssenarilər və təqdimat slaydları.
- `src/styles.css` — dizayn, adaptiv görünüş və animasiyalar.
- `src/components/Orbit.tsx` — parlaq oxlar, orbitlər və hərəkət edən işıq zərrəcikləri.
- `src/components/RecoveryChart.tsx` — RTO/RPO müqayisə qrafiki.
- `src/components/Presentation.tsx` — təqdimat rejimi. Ox düymələri ilə keçid, Escape ilə bağlama.
- `public/Caspian-HA-DR.pptx` — orijinal təqdimat.

Animasiya məhdudiyyəti seçən istifadəçilər üçün `prefers-reduced-motion` dəstəklənir.

Qrafikdə 3 saatlıq dayanma, HA üçün ≤ 5 dəq və DR üçün ≤ 1 saat RTO hədəfləri göstərilir. RPO görünüşündə HA ≈ 0, DR ≤ 15 dəq və lokal Log Shipping sınağında 2 dəq 21 san gecikmə ayrıca işarələnir. Hədəflər ölçülmüş istehsal nəticələri deyil. Lisenziya qiymətləri təqdimatdakı SQL Server 2022 hesablamalarıdır.

## Yeniliklər (v1.1)

- `src/components/ScrollStory.tsx` — scroll ilə idarə olunan orbit hekayəsi: sürüşdürdükcə DC1/DC2/DC3 rolları (normal rejim, hesabatlar, lokal keçid, regional bərpa), halqalar və işıq zərrəcikləri dəyişir. Məzmun `content.ts` içindəki `story` massivindədir.
- `src/components/Details.tsx` — izah sənədindən: sınağın üç nəticəsi, alternativ seçimlər və sadə dillə terminlər lüğəti (`findings`, `alternatives`, `glossary`).
- Yuxarıda scroll irəliləyiş xətti və hero orbitində yüngül parallaks (`--page`, `--sy` CSS dəyişənləri).
- `prefers-reduced-motion` seçilibsə zərrəciklər və fırlanma söndürülür.
