# kacperkwiecinski.pl – zasady pracy

Strona trenera personalnego Kacpra Kwiecińskiego (Kraków, WellFitness Galeria Bronowice). Statyczny HTML/CSS/JS w `Stronka/`, bez builda.

## Wdrożenie
- Hosting: Cloudflare Workers (worker `kacperkwiecinski-strona`), budowanie z gałęzi `main`.
- Podgląd (dev): gałąź `nowa-wersja-strony` → https://nowa-wersja-strony-kacperkwiecinski-strona.kwiecinski-k21.workers.dev/
- Pracuj na `nowa-wersja-strony`. **Na `main` wypychaj tylko po wyraźnym „publikuj” od Kacpra.**
- Przed każdą publikacją: kopia zapasowa jako gałąź `backup/vNN-opis` (kolejny numer, czytelny opis), potem `git push origin HEAD:main`.
- Lokalny podgląd: `cd Stronka && python3 -m http.server 8765`.

## Struktura
- `Stronka/index.html` – strona główna; podstrony: `trener-dla-kobiet/`, `trening-po-kontuzji/`, `trener-personalny-bronowice/`, `en/` (używają `js/sub.js`).
- `css/style.css` – jeden arkusz; nowe reguły dopisywane na końcu.
- `js/main.js` – zgoda na cookies (Consent Mode v2), GTM `GTM-NDS549J2` ładowany dopiero po „Akceptuj wszystkie”, zdarzenia `formularz_wyslany`, `kontakt_klik`, `cta_klik`, menu mobilne, dolny pasek.
- Formularz: Formspree `https://formspree.io/f/xnpnngzd`.
- Google Ads: konwersje ID 18618240858 (formularz, kontakt).

## Treść – twarde zasady
- Główna oferta: **„Umów trening próbny za 0 zł”** (nie „bezpłatna konsultacja”). Konsultacja online bez ceny.
- Cennik: Start 4×100 zł = 400 zł (tylko raz), Regularny 8×120 = 960 zł, Intensywny 12×110 = 1320 zł, 16 tr. 1680 zł na zapytanie, pojedynczy 150 zł, w parze 200 zł, medyczny 170 zł, online 300 zł/mies., dieta 300 zł. Pakiety ważne 6 mies., odwołanie 24 h.
- Opinie cytowane dosłownie (wolno skracać, nie zmieniać słów). Twarze klientów ukryte (wyjątki za ich zgodą: opinia Bożeny W., hero „dla kobiet”). Bez danych zdrowotnych klientów.
- Nie wymyślaj liczb, opinii ani efektów. Bez sztucznej pilności.
- Tytuł „trener i dietetyk” zatwierdzony przez Kacpra.
- Styl: ciemny, zieleń, akcent limonka `#CCFF00`, fonty Instrument Serif + Inter.

## Oszczędność tokenów
- Nie skanuj całego repo; czytaj tylko potrzebne fragmenty (grep/sed).
- Odpowiedzi krótkie, po polsku. Minimalne zmiany w plikach.
