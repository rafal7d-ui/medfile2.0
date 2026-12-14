# MedPro2.0 – specyfikacja i status wymagań

Legenda: [x] zrealizowane, [~] zrealizowane z ograniczeniem (opis w README).

## Założenia
- [x] Aplikacja wyłącznie dla trenera (Rafała), po polsku.
- [x] Offline-first PWA na telefon i PC (jedna aplikacja): service worker + manifest + ikona SVG, dane w localStorage.
- [x] Układ desktopowy od ok. 900 px: lewy sidebar z tą samą nawigacją, kontener ok. 1240 px, wielokolumnowe siatki kart/list/statystyk, szerszy modal, hover; poniżej 900 px bez regresji układ mobilny z dolną nawigacją.
- [x] Wygląd nowoczesny, minimalistyczny, biel + błękit dominująco.
- [x] Własny lekki kod vanilla HTML/CSS/JS, bez zależności; inspiracja openGym / openGymTrainer, bez klonowania repo.
- [x] Backup kodu: publiczne repo `rafal7d-ui/medfile2.0` (tylko kod, nigdy dane pacjentów) + lokalne repo git + archiwum zip.

## Panel główny i nawigacja
- [x] Statystyki: podopieczni, treningi w tygodniu, ostatni pomiar, średni VAS (30 dni).
- [x] Szybkie akcje i ostatnia aktywność.
- [x] Nawigacja: Start, Podopieczni, Treningi, Ćwiczenia, Więcej (Testy w Więcej i w profilu) — dolna na telefonie, boczna na PC, te same przyciski `data-nav`.

## Podopieczni
- [x] Dodawanie/edycja/usuwanie; imię i nazwisko, cel, telefon, przeciwwskazania/uwagi medyczne, uwagi.
- [x] Sekcje profilu: Pomiary, Treningi, Testy, Ból, Raport.

## Pomiary (bez ROM)
- [x] Data, masa, szyja, barki, klatka piersiowa, talia, pas, biodra, udo/łydka/ramię/przedramię L/P.
- [x] Opcjonalny VAS 0–10 i uwagi własne.
- [x] Edycja/usuwanie po zapisaniu; porównanie z poprzednim pomiarem (różnice +/- z kolorami).
- [x] Wykres wybranego parametru w czasie (SVG).
- [x] Podsumowania i porównania tygodniowe/miesięczne/roczne (masa, treningi, objętość, VAS).
- [x] Przycisk PDF przy pomiarach.

## Raport PDF
- [x] Widok do druku (window.print + @media print), zapis jako PDF.
- [x] Nagłówek MedPro2.0, dane podopiecznego, kluczowe zmiany z ikonami SVG, wykres masy.
- [x] Tabela pomiarów (początek/aktualnie/zmiana), diagram przód/tył ze strefami bólu i zmianami obwodów.
- [x] Progresja ciężarów, najnowsze testy, wnioski/uwagi trenera (edytowalne).

## Ból
- [x] Szczegółowy diagram przód/tył jako sylwetka człowieka SVG (nie patyczek), klikalne strefy.
- [x] Strefy m.in.: głowa, szyja/kark, bark, ramię, łokieć, przedramię, nadgarstek, dłoń, klatka, brzuch,
      łopatka, plecy górne/dolne, biodro, pośladek, udo przód/tył, kolano, łydka, kostka, stopa/pięta (L/P).
- [x] Lista stref jako czytelne przyciski zgrupowane (przód/tył, grupy ciała).
- [x] Wpis: data, strefy, VAS, charakter bólu, uwagi; edycja/usuwanie; historia i wykres VAS w czasie.

## Testy funkcjonalne i ROM (osobno od pomiarów)
- [x] Katalog 32 testów: przysiad, stanie na jednej nodze L/P, sit and reach, mobilność barku,
      knee-to-wall L/P, Thomas, SLR, most jednonóż, pompki, plank, Y-balance, rotacja tułowia,
      ROM biodra/kolana/barku/łokcia/nadgarstka/szyi w stopniach i inne.
- [x] Wynik L/P, jednostka, ocena, uwagi, data; edycja/usuwanie.
- [x] Porównanie w czasie: różnice vs poprzedni wynik + wykres wybranego testu.

## Treningi
- [x] Zakładka treningów-szablonów; wiele ćwiczeń w jednym treningu.
- [x] Serie/powtórzenia/ciężar/RIR-RPE/przerwa/tempo/uwagi techniczne.
- [x] Przypisywanie szablonu do wielu podopiecznych z datą (status: zaplanowany).
- [x] Rejestrowanie wykonanego treningu z rzeczywistym ciężarem/powtórzeniami; edycja po zapisaniu.
- [x] Progresja ciężaru: maks. ciężar, objętość, szacunkowe 1RM, wykres w czasie; historia podopiecznego.

## Biblioteka ćwiczeń
- [x] 209 ćwiczeń: Siłownia 93 (pole sprzęt), Masa ciała 51, Kinezyterapia 65.
- [x] Podział na docelowe grupy mięśniowe i sprzęt; wyszukiwarka i filtry kategorii/grupy/sprzętu.
- [x] Każde ćwiczenie: polska nazwa, kategoria, grupa, sprzęt, poziom, wzorzec, technika,
      prewencja urazów, typowe błędy, link wideo (YouTube, online), ilustracja.
- [x] Ilustracje: parametryczne SVG sylwetki człowieka w pozach wg wzorca ruchu (nie patyczek).
- [x] Czytelna lista: grupowanie, duże karty z mini-ilustracją i badge'ami.
- [x] Własne ćwiczenia i własne wersje: dodawanie/edycja/usuwanie, adnotacje, własny link wideo/obrazu.

## Dane
- [x] Start bez wymuszonych danych; przycisk „Wczytaj dane przykładowe” (2 podopiecznych z historią).
- [x] „Wyczyść dane”, eksport/import JSON (token/hasło backupu nie trafiają do eksportu).

## Automatyczny szyfrowany backup i synchronizacja PC ↔ telefon (GitHub)
- [x] Sekcja w zakładce Więcej: właściciel/repo/gałąź/ścieżka (domyślnie `rafal7d-ui` /
      `medfile2.0bazapacj` / `main` / `backup/medpro2-backup.enc.json`), token (pole password,
      tylko localStorage urządzenia, przycisk usunięcia), hasło szyfrowania (domyślnie tylko sesja,
      opcjonalne zapamiętanie z ostrzeżeniem), przełącznik auto-backupu, przyciski: Zapisz ustawienia,
      Backup teraz, Przywróć z GitHuba, Sprawdź połączenie; status: ostatni backup/błąd/oczekiwanie/konflikt.
- [x] Szyfrowanie WebCrypto: PBKDF2-HMAC-SHA-256, 310 000 iteracji, sól 16 B, AES-GCM-256, IV 12 B;
      envelope JSON bez danych pacjentów w metadanych; błędne hasło = czytelny błąd, bez nadpisywania danych.
- [x] GitHub Contents API z telefonu (GET/PUT, sha przy aktualizacji, nagłówki Bearer/Accept/API-Version),
      polskie komunikaty błędów 401/403/404/409/422; przed zapisem weryfikacja, że repo jest prywatne.
- [x] Automatyzacja: debounce ok. 25 s po zmianie danych, kolejka offline (pending) + retry po `online`
      i przy starcie; ustawienia backupu w osobnym kluczu localStorage (brak pętli, brak sekretów w bazie).
- [x] Wykrywanie konfliktu po sha pliku: auto-zapis wstrzymany, ręczne wymuszenie po potwierdzeniu.
- [x] Synchronizacja dwukierunkowa przez ten sam zaszyfrowany plik: przełącznik „Synchronizuj automatycznie
      między urządzeniami” (domyślnie włączony), przycisk „Synchronizuj teraz”, status ostatniej
      synchronizacji/wysłania/pobrania/niewysłanych zmian/konfliktu.
- [x] Metadane lokalne w kluczu konfiguracji: `lastKnownRemoteSha`, `lastSyncAt`, `lastUploadedAt`,
      `lastDownloadedAt`, `localDirty`, `pending`; token/hasło poza bazą pacjentów i eksportem.
- [x] Pobieranie nowszych danych przy starcie, po powrocie do karty, po `online` i co ok. 60 s;
      ten sam sha = brak akcji; pusta baza + zdalny backup = pobranie bez konfliktu;
      zdalny inny + niewysłane zmiany = konflikt bez nadpisywania, wybór wersji z datami i potwierdzeniem.
- [x] Ochrona przed pętlami: pobranie nie wywołuje ponownego wysłania, zapis konfiguracji nie oznacza
      danych jako dirty, okresowe sprawdzanie pomija otwarty modal edycji.
- [~] Ograniczenie: synchronizacja przez plik, nie edycja jednoczesna w czasie rzeczywistym;
      token i to samo hasło trzeba wpisać na obu urządzeniach.
- [x] Ostrzeżenia i instrukcja w README: prywatne osobne repo, fine-grained token tylko do tego repo
      (Contents: Read and write, data ważności), nieodwracalność utraty hasła, rotacja tokena.
- [x] `.gitignore`: `*.enc.json`, `*backup*.json`.

## Jakość
- [x] Responsywny widok telefonu, duże cele dotykowe, labelki formularzy, focus.
- [x] Testy: `node --check` dla JS, serwer lokalny + curl, test logiki w Node (DOM stub),
      testy backupu: roundtrip szyfrowania, błędne hasło, envelope bez jawnych danych,
      mock GitHub API (URL/nagłówki/base64 UTF-8/sha/konflikt/repo publiczne/401/przywracanie).
- [~] Screenshot mobilny/desktopowy: do weryfikacji na telefonie i PC Rafała, jeśli brak headless Chromium w środowisku.
