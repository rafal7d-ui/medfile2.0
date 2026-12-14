# MedPro2.0 – aplikacja trenera medycznego

Samodzielna, offline-first aplikacja PWA wyłącznie dla trenera, po polsku, w nowoczesnym minimalistycznym stylu (biel + błękit). **Jedna aplikacja na telefon i PC**: poniżej ok. 900 px układ mobilny z dolną nawigacją, od ok. 900 px układ desktopowy z lewym menu bocznym, szerszym kontenerem (ok. 1240 px) i wielokolumnowymi listami. Te same dane na obu urządzeniach zapewnia synchronizacja przez zaszyfrowany backup (sekcja Backup i synchronizacja). Służy do zarządzania podopiecznymi: pomiary obwodów i masy ciała, treningi i progresja ciężaru, testy funkcjonalne i ROM, diagram bólu z VAS oraz czytelne raporty PDF.

Inspiracje: [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) (biblioteka ćwiczeń, progresja, offline PWA) oraz [acjoell/openGymTrainer](https://github.com/acjoell/openGymTrainer) (lista podopiecznych trenera). Kod MedPro2.0 jest własny, lekki, vanilla HTML/CSS/JS, bez zależności zewnętrznych. Dane pacjentów zostają na urządzeniu; jedyny wyjątek to opcjonalny, szyfrowany backup do osobnego prywatnego repozytorium GitHub trenera (patrz sekcja Backup).

## Funkcje

- **Panel główny** – statystyki, szybkie akcje, ostatnia aktywność; nawigacja dolna na telefonie, boczna na PC.
- **Podopieczni** – dodawanie/edycja/usuwanie, cel, telefon, przeciwwskazania/uwagi medyczne, uwagi własne.
- **Pomiary (bez ROM)** – masa, szyja, barki, klatka piersiowa, talia, pas, biodra, udo/łydka/ramię/przedramię L/P, opcjonalny VAS, uwagi; porównanie z poprzednim pomiarem, wykresy, podsumowania tygodniowe/miesięczne/roczne.
- **Raport PDF** – widok do druku zapisywalny jako PDF: kluczowe zmiany, wykres masy, tabela pomiarów, diagram anatomiczny ze strefami bólu, progresja ciężarów, testy, wnioski trenera. Osobny przycisk PDF przy pomiarach.
- **Ból** – szczegółowy diagram anatomiczny przód/tył (m.in. dłoń, nadgarstek, przedramię, łokieć, ramię, bark, łopatka, pośladek), lista stref jako przyciski, VAS 0–10, charakter bólu, historia i wykres VAS.
- **Testy funkcjonalne i ROM** – katalog 32 testów (przysiad, stanie na jednej nodze, sit and reach, knee-to-wall, Thomas, SLR, Y-balance, ROM stawów w stopniach itd.), wyniki L/P, ocena, porównanie w czasie z wykresem.
- **Treningi** – szablony z wieloma ćwiczeniami (serie/powtórzenia/ciężar/RIR-RPE/przerwa/tempo/uwagi), przypisywanie do wielu podopiecznych z datą, rejestrowanie wykonania, edycja po zapisaniu, progresja: maks. ciężar, objętość, szacunkowe 1RM, wykres.
- **Biblioteka ćwiczeń** – 209 ćwiczeń: siłownia (ze sprzętem), masa ciała, kinezyterapia/fizjoterapia; podział na grupy mięśniowe, technika, prewencja urazów, typowe błędy, ilustracje sylwetki człowieka (SVG), link wideo. Własne ćwiczenia i wersje z adnotacjami.
- **Backup i synchronizacja PC ↔ telefon (GitHub)** – w zakładce Więcej: dane szyfrowane hasłem trenera (PBKDF2-HMAC-SHA-256, 310 000 iteracji + AES-GCM-256) i synchronizowane wyłącznie przez osobne **prywatne** repozytorium (domyślnie `rafal7d-ui/medfile2.0bazapacj`). Wysyłanie ok. 25 s po zmianie danych, pobieranie nowszych danych z drugiego urządzenia przy starcie, po powrocie do karty, po odzyskaniu internetu i co ok. 60 s; kolejka offline i wykrywanie konfliktu z wyborem wersji.
- **Dane przykładowe, eksport/import JSON, czyszczenie danych** – w zakładce Więcej.

## Uruchomienie lokalnie

Wymagany jest prosty serwer HTTP (service worker nie działa z `file://`):

```bash
cd medpro2
python3 -m http.server 8000
# otwórz http://localhost:8000
```

Alternatywnie: `npx serve .` albo dowolny hosting statyczny HTTPS.

## Telefon i PC – instalacja i te same dane

Nie ma osobnej wersji na PC i osobnej na telefon — to ta sama aplikacja i ten sam adres.
Układ sam dopasowuje się do szerokości ekranu.

1. Wgraj folder na hosting HTTPS (np. GitHub Pages, Netlify) albo otwórz przez adres komputera w tej samej sieci Wi-Fi (np. `http://192.168.x.x:8000` – instalacja PWA może wymagać HTTPS). Uwaga: dane `localStorage` są przypisane do adresu (origin), więc na obu urządzeniach używaj tego samego adresu aplikacji.
2. Telefon: otwórz adres w Chrome (Android) lub Safari (iOS) i wybierz **„Dodaj do ekranu głównego”**.
   PC: otwórz ten sam adres w Chrome/Edge i wybierz **„Zainstaluj aplikację”** (ikona w pasku adresu).
3. Po pierwszym wczytaniu aplikacja działa offline na obu urządzeniach.
4. Żeby widzieć te same dane: na **obu** urządzeniach wejdź w **Więcej → Backup i synchronizacja**,
   wpisz ten sam token GitHub i to samo hasło szyfrowania, włącz automatyczny backup i synchronizację,
   zapisz ustawienia i kliknij **Synchronizuj teraz**. Na drugim, pustym urządzeniu dane pobiorą się same.
   Token i hasło wpisujesz osobno na każdym urządzeniu — nie synchronizują się i nie trafiają do backupu.

## Offline i dane

- Pliki aplikacji cache'uje service worker (`sw.js`), więc po pierwszym otwarciu działa bez internetu.
- Dane podopiecznych zapisują się lokalnie w `localStorage` przeglądarki na danym urządzeniu i synchronizują między PC a telefonem wyłącznie jako zaszyfrowany plik w prywatnym repozytorium GitHub (sekcja Backup i synchronizacja).
- Linki wideo (YouTube) oraz opcjonalne własne obrazy z URL wymagają internetu.

## Backup i synchronizacja

Są dwa różne backupy i nie wolno ich mylić:

- **Backup kodu** – publiczne repozytorium `rafal7d-ui/medfile2.0`. Trafia tam wyłącznie kod aplikacji,
  **nigdy dane pacjentów**.
- **Backup i synchronizacja danych pacjentów** – osobne, **prywatne** repozytorium `rafal7d-ui/medfile2.0bazapacj`.
  Aplikacja wysyła tam wyłącznie plik zaszyfrowany hasłem trenera
  (`backup/medpro2-backup.enc.json`): PBKDF2-HMAC-SHA-256 (310 000 iteracji, losowa sól) + AES-GCM-256
  (losowy IV). Bez hasła pliku nie da się odczytać, a hasła nie da się odzyskać.
  Przed każdym zapisem aplikacja sprawdza przez GitHub API, czy repozytorium jest prywatne,
  i wstrzymuje backup, jeśli nie jest.

### Konfiguracja backupu i synchronizacji (jednorazowo na każdym urządzeniu)

1. Upewnij się, że repozytorium `medfile2.0bazapacj` istnieje na Twoim koncie GitHub i jest **prywatne**
   (Settings repozytorium → na górze widnieje „Private”). Nie dodawaj do niego współpracowników.
2. Utwórz token tylko do tego repozytorium: GitHub → **Settings → Developer settings →
   Personal access tokens → Fine-grained tokens → Generate new token**.
   - Nazwa np. `MedPro2.0 backup`, ustaw datę ważności (np. 90 dni — po jej upływie wygeneruj nowy).
   - **Repository access: Only select repositories** → wybierz wyłącznie `medfile2.0bazapacj`.
   - **Repository permissions → Contents: Read and write**. Nic więcej nie włączaj.
   - Skopiuj token od razu — GitHub pokaże go tylko raz.
3. W aplikacji: **Więcej → Automatyczny backup (GitHub)**. Właściciel, repozytorium, gałąź i ścieżka
   są wstępnie ustawione (`rafal7d-ui` / `medfile2.0bazapacj` / `main` / `backup/medpro2-backup.enc.json`).
4. Wklej token, ustaw silne hasło szyfrowania (zapisz je w menedżerze haseł — bez niego backup jest bezużyteczny),
   włącz **Automatyczny backup po zmianie danych** i **Synchronizuj automatycznie między urządzeniami**,
   kliknij **Zapisz ustawienia**, a potem **Synchronizuj teraz**. Powtórz na drugim urządzeniu z tym samym
   tokenem i hasłem. Jeśli drugie urządzenie jest puste, dane pobiorą się automatycznie.
   - Token zapisuje się tylko na tym urządzeniu. Hasło domyślnie trzymane jest tylko w pamięci sesji
     aplikacji; checkbox „Zapamiętaj hasło na tym urządzeniu” zapisuje je w telefonie (wygodniej, ale
     tylko przy włączonej blokadzie ekranu).
5. Kliknij **Sprawdź połączenie**, potem **Synchronizuj teraz** (albo **Backup teraz**) i sprawdź na GitHubie, że w prywatnym repo
   pojawił się plik `backup/medpro2-backup.enc.json` z zaszyfrowaną treścią. Jeśli przy pierwszym backupie do pustego repo pojawi się błąd 422, dodaj w repozytorium dowolny plik README przez stronę GitHuba (utworzy gałąź `main`) i ponów backup.
6. Przetestuj przywracanie: **Przywróć z GitHuba** (aplikacja zapyta o potwierdzenie przed zastąpieniem danych).

### Jak działa synchronizacja PC ↔ telefon

- Po każdej zmianie danych wysyłanie planuje się z opóźnieniem ok. 25 s (kolejne zmiany przesuwają termin).
- Pobieranie: przy starcie aplikacji, po powrocie do karty/okna, po odzyskaniu internetu i co ok. 60 s,
  gdy karta jest widoczna. Jeśli plik na GitHubie jest nowszy, a na tym urządzeniu nie ma niewysłanych
  zmian, dane pobierają się same (komunikat „Pobrano nowsze dane z innego urządzenia”).
- Offline: zmiany czekają w kolejce (`localDirty`/`pending`) i wysyłają się po powrocie połączenia.
- Konflikt: jeśli dane zmieniły się na obu urządzeniach, nic nie jest nadpisywane automatycznie.
  W sekcji synchronizacji wybierasz: **Pobierz wersję z GitHuba** albo **Wyślij wersję z tego urządzenia**
  (z datami obu wersji i potwierdzeniem). Wcześniejsze wersje pliku zostają w historii commitów repo.
- Pierwsze urządzenie wysyła dane do pustego pliku; drugie, puste urządzenie pobiera je po wpisaniu
  tokena i hasła oraz kliknięciu „Synchronizuj teraz”.
- Status (ostatnia synchronizacja, wysłanie, pobranie, niewysłane zmiany, konflikt, ostatni błąd)
  widać w sekcji synchronizacji w zakładce Więcej.
- To synchronizacja przez zaszyfrowany plik, **nie edycja jednoczesna w czasie rzeczywistym**:
  najlepiej nie zmieniaj tych samych danych równocześnie na PC i telefonie.

### Rotacja tokena

Gdy token wygaśnie, aplikacja pokaże błąd 401. Wygeneruj nowy token tak jak w kroku 2, wklej go w aplikacji
i zapisz ustawienia. Stary token unieważnij w GitHub → Settings → Developer settings → Fine-grained tokens.
Przycisk „Usuń token z urządzenia” kasuje token z telefonu (np. przed oddaniem telefonu do serwisu).

### Backup ręczny

- **Więcej → Eksportuj backup JSON** – kopia jawna (niezaszyfrowana), trzymaj ją w bezpiecznym miejscu.
  Token i hasło backupu GitHub nie trafiają do tego pliku. Import tego pliku działa na innym urządzeniu.
- Archiwum `medpro2-backup.zip` obok folderu aplikacji to kopia kodu, nie danych.

## Ograniczenia

- PDF powstaje przez drukowanie przeglądarki („Zapisz jako PDF”) – wygląd zależy od urządzenia.
- Brak kont i synchronizacji w czasie rzeczywistym – to celowo aplikacja jednoosobowa. Między PC a telefonem dane synchronizuje zaszyfrowany plik w prywatnym repo GitHub (automatycznie, z wykrywaniem konfliktu i wyborem wersji); alternatywą jest eksport/import JSON. Token i to samo hasło trzeba wpisać na obu urządzeniach.
- Wyczyszczenie danych przeglądarki usuwa dane aplikacji i ustawienia backupu (token, zapamiętane hasło) – trzymaj hasło szyfrowania w menedżerze haseł, a token odtwarzaj wg instrukcji rotacji.
- Utrata hasła szyfrowania = brak możliwości przywrócenia backupu GitHub. Token na urządzeniu jest zapisany w localStorage, więc blokada ekranu telefonu jest obowiązkowa.
- Ilustracje ćwiczeń są schematycznymi sylwetkami SVG zależnymi od wzorca ruchu, a nie zdjęciami/filmami; do nauki techniki służą opisy i linki wideo.
- Aplikacja nie zastępuje dokumentacji medycznej ani konsultacji lekarskiej/fizjoterapeutycznej.

## Struktura plików

| Plik | Opis |
|---|---|
| `index.html` | Szkielet aplikacji, nawigacja (dolna na telefonie, boczna na PC) |
| `styles.css` | Wygląd (biel + błękit), układ mobilny i desktopowy (≥900 px), style druku PDF |
| `app.js` | Cała logika: widoki, CRUD, wykresy, diagram, raport, backup i synchronizacja |
| `exercises.js` | Biblioteka 209 ćwiczeń |
| `sw.js` | Service worker (offline) |
| `manifest.webmanifest`, `icon.svg` | Instalacja PWA |
| `SPEC.md` | Checklista wymagań i status realizacji |
