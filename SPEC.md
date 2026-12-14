# MedPro2.0 – specyfikacja i status wymagań

Legenda: [x] zrealizowane, [~] zrealizowane z ograniczeniem (opis w README).

## Założenia
- [x] Aplikacja wyłącznie dla trenera (Rafała), po polsku.
- [x] Offline-first PWA na telefon: service worker + manifest + ikona SVG, dane w localStorage.
- [x] Wygląd nowoczesny, minimalistyczny, biel + błękit dominująco.
- [x] Własny lekki kod vanilla HTML/CSS/JS, bez zależności; inspiracja openGym / openGymTrainer, bez klonowania repo.
- [~] Backup kodu: lokalne repo git + archiwum zip; repo na GitHubie wymaga połączenia konta (nie wykonano).

## Panel główny i nawigacja
- [x] Statystyki: podopieczni, treningi w tygodniu, ostatni pomiar, średni VAS (30 dni).
- [x] Szybkie akcje i ostatnia aktywność.
- [x] Dolna nawigacja: Start, Podopieczni, Treningi, Ćwiczenia, Więcej (Testy w Więcej i w profilu).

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
- [x] „Wyczyść dane”, eksport/import JSON.

## Jakość
- [x] Responsywny widok telefonu, duże cele dotykowe, labelki formularzy, focus.
- [x] Testy: `node --check` dla JS, serwer lokalny + curl, test logiki w Node (DOM stub).
- [~] Screenshot mobilny: brak headless Chromium w środowisku – do weryfikacji na telefonie.
