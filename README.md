# Mój plan diety (PWA)

Pliki: index.html, app.js, plans.js (dane planów), sw.js (tryb offline), manifest.webmanifest, icon-192.png, icon-512.png.

## Wdrożenie na GitHub Pages
1. Rozpakuj ZIP na komputerze (GitHub nie rozpakowuje archiwów).
2. Na github.com utwórz nowe repozytorium, np. `dieta`.
3. Add file → Upload files: przeciągnij wszystkie pliki z rozpakowanego folderu (bez README, jeśli nie chcesz) i zatwierdź (Commit).
4. Settings → Pages → Source: Deploy from a branch → branch `main`, folder `/ (root)` → Save.
5. Po 1–2 minutach aplikacja działa pod adresem https://TWOJ-LOGIN.github.io/dieta/
6. Android: otwórz adres w Chrome → menu ⋮ → „Zainstaluj aplikację” (lub „Dodaj do ekranu głównego”).

Uwaga: na darmowym koncie GitHub strony Pages są publiczne. Każdy, kto zna adres, zobaczy plany (dane osobiste wpisane w aplikacji zostają tylko w Twoim telefonie).

## Aktualizacje
Podmień zmienione pliki w repozytorium (Add file → Upload files, nadpisz). Telefon pobierze nową wersję w tle; zobaczysz ją po ponownym otwarciu aplikacji (czasem dopiero za drugim razem). Przy większych zmianach podnieś numer w sw.js (`dieta-v1` → `dieta-v2`).

## Kopia zapasowa
Zakładka Podsumowanie → Kopia zapasowa → Eksportuj dane do pliku. Dane są przypisane do adresu strony i przeglądarki; przy zmianie adresu lub telefonu zaimportuj plik.
