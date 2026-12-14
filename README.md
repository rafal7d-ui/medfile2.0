# MedPro2.0 – aplikacja trenera medycznego

Samodzielna, offline-first aplikacja PWA wyłącznie dla trenera, po polsku, w nowoczesnym minimalistycznym stylu (biel + błękit). Służy do zarządzania podopiecznymi: pomiary obwodów i masy ciała, treningi i progresja ciężaru, testy funkcjonalne i ROM, diagram bólu z VAS oraz czytelne raporty PDF.

Inspiracje: [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) (biblioteka ćwiczeń, progresja, offline PWA) oraz [acjoell/openGymTrainer](https://github.com/acjoell/openGymTrainer) (lista podopiecznych trenera). Kod MedPro2.0 jest własny, lekki, vanilla HTML/CSS/JS, bez zależności zewnętrznych i bez wysyłania danych na serwer.

## Funkcje

- **Panel główny** – statystyki, szybkie akcje, ostatnia aktywność, dolna nawigacja mobilna.
- **Podopieczni** – dodawanie/edycja/usuwanie, cel, telefon, przeciwwskazania/uwagi medyczne, uwagi własne.
- **Pomiary (bez ROM)** – masa, szyja, barki, klatka piersiowa, talia, pas, biodra, udo/łydka/ramię/przedramię L/P, opcjonalny VAS, uwagi; porównanie z poprzednim pomiarem, wykresy, podsumowania tygodniowe/miesięczne/roczne.
- **Raport PDF** – widok do druku zapisywalny jako PDF: kluczowe zmiany, wykres masy, tabela pomiarów, diagram anatomiczny ze strefami bólu, progresja ciężarów, testy, wnioski trenera. Osobny przycisk PDF przy pomiarach.
- **Ból** – szczegółowy diagram anatomiczny przód/tył (m.in. dłoń, nadgarstek, przedramię, łokieć, ramię, bark, łopatka, pośladek), lista stref jako przyciski, VAS 0–10, charakter bólu, historia i wykres VAS.
- **Testy funkcjonalne i ROM** – katalog 32 testów (przysiad, stanie na jednej nodze, sit and reach, knee-to-wall, Thomas, SLR, Y-balance, ROM stawów w stopniach itd.), wyniki L/P, ocena, porównanie w czasie z wykresem.
- **Treningi** – szablony z wieloma ćwiczeniami (serie/powtórzenia/ciężar/RIR-RPE/przerwa/tempo/uwagi), przypisywanie do wielu podopiecznych z datą, rejestrowanie wykonania, edycja po zapisaniu, progresja: maks. ciężar, objętość, szacunkowe 1RM, wykres.
- **Biblioteka ćwiczeń** – 209 ćwiczeń: siłownia (ze sprzętem), masa ciała, kinezyterapia/fizjoterapia; podział na grupy mięśniowe, technika, prewencja urazów, typowe błędy, ilustracje sylwetki człowieka (SVG), link wideo. Własne ćwiczenia i wersje z adnotacjami.
- **Dane przykładowe, eksport/import JSON, czyszczenie danych** – w zakładce Więcej.

## Uruchomienie lokalnie

Wymagany jest prosty serwer HTTP (service worker nie działa z `file://`):

```bash
cd medpro2
python3 -m http.server 8000
# otwórz http://localhost:8000
```

Alternatywnie: `npx serve .` albo dowolny hosting statyczny HTTPS.

## Instalacja na telefonie

1. Wgraj folder na hosting HTTPS (np. GitHub Pages, Netlify) albo otwórz przez adres komputera w tej samej sieci Wi-Fi (np. `http://192.168.x.x:8000` – instalacja PWA może wymagać HTTPS).
2. Otwórz adres w Chrome (Android) lub Safari (iOS).
3. Wybierz **„Dodaj do ekranu głównego” / „Zainstaluj aplikację”**.
4. Po pierwszym wczytaniu aplikacja działa offline.

## Offline i dane

- Pliki aplikacji cache'uje service worker (`sw.js`), więc po pierwszym otwarciu działa bez internetu.
- Dane podopiecznych zapisują się wyłącznie lokalnie w `localStorage` przeglądarki na danym urządzeniu.
- Linki wideo (YouTube) oraz opcjonalne własne obrazy z URL wymagają internetu.

## Backup

- W aplikacji: **Więcej → Eksportuj backup JSON** (i import tego pliku na innym urządzeniu).
- Repozytorium kodu: lokalne repo git w tym folderze; po połączeniu konta GitHub można je wypchnąć (`git remote add origin … && git push -u origin main`) – backup kodu, nie danych podopiecznych.
- Dodatkowo przygotowane archiwum `medpro2-backup.zip` obok folderu aplikacji.

## Ograniczenia

- PDF powstaje przez drukowanie przeglądarki („Zapisz jako PDF”) – wygląd zależy od urządzenia.
- Brak synchronizacji między urządzeniami i brak kont – to celowo aplikacja jednoosobowa; przenoszenie danych przez eksport/import JSON.
- Wyczyszczenie danych przeglądarki usuwa dane aplikacji – rób regularny eksport JSON.
- Ilustracje ćwiczeń są schematycznymi sylwetkami SVG zależnymi od wzorca ruchu, a nie zdjęciami/filmami; do nauki techniki służą opisy i linki wideo.
- Aplikacja nie zastępuje dokumentacji medycznej ani konsultacji lekarskiej/fizjoterapeutycznej.

## Struktura plików

| Plik | Opis |
|---|---|
| `index.html` | Szkielet aplikacji, dolna nawigacja |
| `styles.css` | Wygląd (biel + błękit), responsywność, style druku PDF |
| `app.js` | Cała logika: widoki, CRUD, wykresy, diagram, raport |
| `exercises.js` | Biblioteka 209 ćwiczeń |
| `sw.js` | Service worker (offline) |
| `manifest.webmanifest`, `icon.svg` | Instalacja PWA |
| `SPEC.md` | Checklista wymagań i status realizacji |
