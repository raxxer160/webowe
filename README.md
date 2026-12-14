# Klub gier planszowych

Strona klubu gier planszowych zbudowana wyłącznie w HTML i Bootstrapie, bez
własnego CSS. Układ zmienia się zależnie od szerokości okna: na telefonie
wszystko leży w jednej kolumnie, na komputerze menu stoi po lewej,
a gry układają się w trzech kolumnach.

## Uruchomienie

```
npm install
```

Stronę otwiera się przez dwukliknięcie `index.html`.

`npm install` jest konieczne, bo katalog `node_modules` nie jest przechowywany
w repozytorium — bez niego strona otworzy się bez stylów.

## Struktura projektu

| Plik | Zawartość |
|---|---|
| `index.html` | cała strona |
| `package.json` | zależność od Bootstrapa |
| `.gitignore` | wyklucza `node_modules` z repozytorium |
| `docs/zrzuty/` | zrzuty ekranu strony |

## Użyte klasy

| Element | Klasy | Po co |
|---|---|---|
| nagłówek strony | `bg-primary text-white py-5` | niebieskie tło, biały tekst, duże odstępy pionowe |
| treść nagłówka | `container text-center text-md-start` | wyśrodkowana treść, od `md` do lewej |
| układ strony | `col-12 col-lg-3` i `col-12 col-lg-9` | menu i gry w jednym rzędzie od `lg` |
| kafelki gier | `col-12 col-md-6 col-xl-4` | 1, 2 albo 3 kafelki w rzędzie zależnie od szerokości |
| wygląd kafelka | `border rounded p-3 h-100 bg-body-tertiary shadow-sm` | ramka, zaokrąglenia, równa wysokość, lekki cień |
| odstępy w siatce | `row g-4`, `row g-3` | odstępy między kolumnami i rzędami |
| stopka | `bg-dark text-white py-4`, `row text-center text-md-start` | ciemne tło, trzy napisy pod sobą, od `md` w rzędzie |

## Zrzuty ekranu

![Widok wąski, 400 px](docs/zrzuty/waski.png)

*Widok wąski (400 px): wszystko w jednej kolumnie.*

![Widok średni, 800 px](docs/zrzuty/sredni.png)

*Widok średni (800 px): menu nad grami, kafelki po dwa w rzędzie.*

![Widok szeroki, 1400 px](docs/zrzuty/szeroki.png)

*Widok szeroki (1400 px): menu po lewej, kafelki po trzy w rzędzie.*

## Autor

Konrad P.
