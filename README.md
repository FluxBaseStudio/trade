# PROJECT 30 | TRADER OS

Jasny dashboard tradingowy. Aplikacja nie tworzy fikcyjnych kont, transakcji, ewaluacji, payoutów ani wyników.

## Baza danych

Trader OS ma własną, niezależną bazę SQLite. Rekordy są zapisane w tabeli `records` z nazwą kolekcji, identyfikatorem, ładunkiem JSON i pozycją. Aplikacja nie łączy się z żadną inną bazą ani nie kopiuje danych z innych projektów.

- Lokalnie aplikacja używa pliku `data/trader-os.sqlite`.
- Na Vercel aplikacja łączy się z Turso Cloud/libSQL, czyli zdalną bazą zgodną z SQLite. Vercelowe funkcje nie mają trwałego dysku na plik bazy, więc lokalny plik SQLite nie byłby tam niezawodny.
- Schemat bazy jest tworzony automatycznie przy pierwszym połączeniu. Jego wersja źródłowa jest w `database/schema.sql`.
- Nowa baza jest pusta. Stare zapisy przeglądarki nie są automatycznie przenoszone; dodaj własne dane przez import JSON/CSV.
- Każdy zapis zmienia tylko potrzebne rekordy i jest wykonywany transakcyjnie.

## Uruchomienie lokalne

Wymagany Node.js 20 lub nowszy.

1. Zainstaluj zależności: `npm install`.
2. Skopiuj `.env.example` do `.env.local` i ustaw dane właściciela, hasło, sekret sesji oraz TOTP. Lokalnie pominięcie `TURSO_DATABASE_URL` użyje prywatnego pliku `data/trader-os.sqlite`.
3. Uruchom `npm start` i otwórz `http://127.0.0.1:4173`.

Sesja logowania trwa 8 godzin. W produkcji logowanie wymaga HTTPS, silnego hasła i kodu z aplikacji uwierzytelniającej. Po ośmiu nieudanych próbach z tego samego adresu logowanie jest blokowane na 15 minut.

## Wdrożenie na Vercel

Repozytorium Git ma być prywatne. Katalog `project30-trader-os` jest samodzielnym rootem projektu — w Vercel ustaw **Root Directory** na `./`. Aplikacja nie ma kroku build; Vercel obsłuży statyczny interfejs i funkcje z `api/`.

1. Utwórz prywatne repozytorium Git i dodaj je jako `origin`, a następnie wypchnij branch `main`.
2. W Vercel zaimportuj to repozytorium i połącz je z projektem Vercel.
3. W Vercel Marketplace dodaj bazę Turso Cloud/SQLite do projektu. Integracja udostępnia `TURSO_DATABASE_URL` oraz `TURSO_AUTH_TOKEN`.
4. Dodaj do zmiennych środowiskowych Vercel: `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `ADMIN_TOTP_SECRET` i `SESSION_SECRET`. Ustaw unikalne, silne dane logowania dla Trader OS.
5. Wdróż projekt z produkcyjnego brancha `main`. Po wdrożeniu otwórz stronę Trader OS i zaloguj się.

Przy wdrożeniu z lokalnego katalogu można użyć `npm run deploy`; Vercel CLI poprosi o logowanie i połączenie katalogu z projektem.

Nie umieszczaj `TURSO_AUTH_TOKEN`, hasła administratora ani sekretów TOTP w kodzie lub w publicznych plikach. Vercel potwierdza, że jego funkcje mają tylko tymczasowy zapis w `/tmp`; dlatego produkcyjna baza jest zewnętrznym SQLite przez Turso. [Baza Turso w Vercel Marketplace](https://vercel.com/marketplace/tursocloud/database), [system plików funkcji Vercel](https://vercel.com/docs/functions/runtimes).

## Dane i funkcje

- Dane, zdjęcia dziennika, egzekucje, konta, payouty, notatki i ewaluacje są zapisane wyłącznie w bazie Trader OS.
- P&L i statystyki są wyliczane z rekordów użytkownika. Jedna Trade Idea może mieć wiele egzekucji na różnych kontach; wynik portfela jest sumą egzekucji i nie jest mnożony ponownie.
- Dodawanie, edycja, usuwanie, import JSON/CSV i eksport JSON pozostają dostępne.
- Zdjęcia są zmniejszane do maksymalnie 1200 px i przechowywane z rekordem Trade Idea w SQLite. Duży zapis jest ograniczony do 4 MiB na żądanie.
- Tabela `login_attempts` przechowuje tylko skróty kluczy limitowania logowania, nie adresy IP.

## Import CSV

- Konta: `firmName,label,status,payoutLimit,openedAt`
- Nowe egzekucje: `ideaName,symbol,date,pnlPerAccount,accountId` (opcjonalnie `ideaId`, `accountLabel`, `description`, `feelings`, `exitReason`, `riskReward`, `entryPrice`, `takeProfit`, `stopLoss`); konto musi istnieć w Account Managerze. Transakcje weekendowe są odrzucane.
- Historyczne egzekucje: `ideaName,symbol,firmName,date,pnlPerAccount,accountCountAtExecution`
- Payouty: `firmName,amount,date` i opcjonalnie `accountId` lub `accountLabel`.
