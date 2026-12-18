# Katalog gier planszowych

Strona katalogu gier klubu, serwowana przez serwer Express. Cały wygląd pochodzi
z Bootstrapa — bez własnego CSS. Jedyny własny JavaScript wypełnia okno ze
szczegółami wybranej gry.

## Uruchomienie

```
npm install
npm start
```

Serwer działa pod adresem http://localhost:3000

`npm install` jest konieczne po sklonowaniu repozytorium — katalog
`node_modules` nie jest przechowywany w repozytorium.

## Struktura projektu

| Plik | Zawartość |
|---|---|
| `serwer.js` | serwer Express: udostępnia Bootstrap pod `/bootstrap` i katalog `public` |
| `public/index.html` | cała strona: menu, komunikat, kategorie, karty, okno |
| `public/skrypt.js` | wypełnianie okna danymi klikniętej gry |
| `package.json` | zależności (`express`, `bootstrap`) i skrypt `start` |
| `.gitignore` | wyklucza `node_modules` z repozytorium |
| `docs/zrzuty/` | zrzuty ekranu strony |

## Interfejs

| Element strony | Komponent | Klasy |
|---|---|---|
| menu u góry | navbar | `navbar navbar-expand-lg` |
| przycisk „hamburger" | collapse | `navbar-toggler`, `data-bs-toggle="collapse"` |
| komunikat | alert | `alert alert-info alert-dismissible fade show` |
| lista kategorii | list-group | `list-group list-group-item-action` |
| liczby przy kategoriach | badge | `badge text-bg-primary rounded-pill` |
| gry w kolekcji | card | `card h-100`, `card-body`, `card-footer` |
| oznaczenie „Promocja" | badge | `badge text-bg-danger` |
| okno ze szczegółami | modal | `modal fade`, `data-bs-toggle="modal"` |
| układ strony | siatka | `row g-4`, `col-12 col-lg-3`, `col-12 col-md-6 col-xl-4` |

## Zrzuty ekranu

![Cała strona, 1400 px](docs/zrzuty/szeroki.png)

*Szeroki ekran (1400 px): menu rozwinięte, kategorie po lewej, karty po trzy w rzędzie.*

![Wąski ekran z menu, 400 px](docs/zrzuty/menu.png)

*Wąski ekran (400 px) z rozwiniętym menu: wszystko w jednej kolumnie.*

![Okno szczegółów gry](docs/zrzuty/okno.png)

*Okno ze szczegółami gry Splendor, wypełnione danymi z atrybutów `data-*` przycisku.*

## Autor

Konrad P.
