# AutoSerwis Igor — Strona Warsztatu Samochodowego

Projekt szkolny — strona internetowa wykonana w HTML, CSS i JavaScript (z Bootstrap 5).
Autor: **Igor**

## 📁 Struktura projektu

```
Igor-Warsztat-Strona/
├── Igor.html         ← plik nazwany imieniem autora (wymóg zadania)
├── index.html        ← kopia (potrzebna dla GitHub Pages)
├── script.js         ← cała logika JavaScript
├── style.css         ← własne style CSS
└── README.md         ← ten plik
```

## ✅ Spełnione wymagania

| # | Wymaganie | Punkty | Status |
|---|-----------|--------|--------|
| 1 | Plik główny `Igor.html` + skrypt w osobnym pliku `script.js` | 10 | ✅ |
| 2A | Sekcja powitalna z nagłówkiem + losowy kolor tła + przełącznik motywu | 10 | ✅ |
| 2B | Tablica `Uslugi` w `script.js` + dynamiczne wyświetlenie | 10 | ✅ |
| 2C | Logowanie z walidacją + napis „Witaj [imię]!" + umawianie wizyty po zalogowaniu | 30 | ✅ |
| 2D | Losowa ciekawostka z tablicy zmieniana przy każdym odświeżeniu | 10 | ✅ |
| 2F | Estetyka, czytelny kod, opisowe nazwy zmiennych po polsku | 10 | ✅ |
| Bonus | Bootstrap 5 + Bootstrap Icons | +10 | ✅ |
| 3 | Publikacja online (GitHub Pages) | 20 | 🔄 do wykonania |

**Suma: 110 punktów = ocena 6**

## 🚀 Publikacja na GitHub Pages — krok po kroku

### 1. Załóż repozytorium na GitHub
1. Wejdź na https://github.com i zaloguj się.
2. Kliknij **New repository** (zielony przycisk lub `+` w prawym górnym rogu).
3. Nazwa repozytorium: `Igor-Warsztat-Strona` (lub podobnie z Twoim imieniem).
4. Ustaw jako **Public**.
5. NIE zaznaczaj "Add a README" (mamy już swój).
6. Kliknij **Create repository**.

### 2. Wgraj pliki
**Opcja A — przez przeglądarkę (najprostsze):**
1. W nowym repozytorium kliknij **uploading an existing file**.
2. Przeciągnij wszystkie pliki (`Igor.html`, `index.html`, `script.js`, `style.css`, `README.md`).
3. Na dole kliknij **Commit changes**.

**Opcja B — przez Git (jeśli umiesz):**
```bash
git init
git add .
git commit -m "Pierwszy commit — strona warsztatu"
git branch -M main
git remote add origin https://github.com/TwojaNazwa/Igor-Warsztat-Strona.git
git push -u origin main
```

### 3. Włącz GitHub Pages
1. W repozytorium wejdź w **Settings** (zakładka u góry).
2. W lewym menu wybierz **Pages**.
3. W sekcji **Source** wybierz: **Deploy from a branch**.
4. Wybierz branch: **main** i folder: **/ (root)**.
5. Kliknij **Save**.
6. Poczekaj 1–2 minuty.

### 4. Twój link
Po chwili na górze strony Pages pojawi się link w stylu:
```
https://twojanazwa.github.io/Igor-Warsztat-Strona/
```
Aby otworzyć plik z imieniem bezpośrednio:
```
https://twojanazwa.github.io/Igor-Warsztat-Strona/Igor.html
```

## 🎯 Co oddajesz nauczycielowi

1. **Link do działającej strony** (z GitHub Pages)
2. **Plik ZIP** `Igor-Warsztat-Strona.zip` z całym projektem

## 🔧 Lokalne uruchomienie

Wystarczy otworzyć plik `Igor.html` (lub `index.html`) w dowolnej przeglądarce — wszystko działa bez serwera.

---
© 2026 Igor — projekt szkolny
