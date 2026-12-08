# FoodNow · Projecte base (UP04)

App de repartiment de menjar en Ionic 9 + Angular 22. Partiu d'aquest projecte durant tota la UP04.

## Posar-lo en marxa

```bash
npm install
npx ng serve
```

Obriu http://localhost:4200 i activeu la vista de mòbil a les DevTools (Ctrl+Maj+M).

## Què hi ha

| Fitxer | Per a què serveix |
| --- | --- |
| `src/app/app.routes.ts` | Rutes: pestanyes `home`, `search`, `cart` i `profile` |
| `src/app/tabs/tabs.page.ts` | Barra de pestanyes inferior |
| `src/app/services/menu.service.ts` | Servei amb les dades: restaurants i plats |
| `src/app/data/menu.data.ts` | 6 restaurants i 30 plats de prova |
| `src/app/models/` | Interfícies `Restaurant` i `Dish` |
| `src/app/pages/home/` | **Kata de dimecres 25/11** |
| `src/theme/variables.scss` | *Design tokens* (dimecres 25/11) |

## Convenció de noms

Tot el codi (variables, funcions, classes, components, fitxers i carpetes) va en **anglés**, amb les convencions habituals de cada tecnologia. Els comentaris, els textos que veu l'usuari i la documentació van en **valencià**.

## Normes de la parella

- Un *commit* al final de cada sessió, amb un missatge que diga què heu fet.
- Canvieu de conductor/a i navegant cada 15 minuts.
- Abans d'acabar, comproveu que `npx ng build` no dona errors.

### Taula «generat vs. adaptat»

| Problema al codi generat | Exemple concret | Com ho heu resolt a Ionic | Per què és millor |
| --- | --- | --- | --- |
| Posicions absolutes | `.frame-9 { position: absolute; top: 290px; }` | Hem utilitzat `ion-content`, `ion-card` i Flexbox per distribuir els elements. | El disseny s'adapta a diferents mides de pantalla sense dependre de coordenades fixes. |
| Mides fixes en px | `.home-iphone-14 { width: 390px; height: 844px; }` | Hem utilitzat amplades relatives, `width: 100%` i `aspect-ratio`. | Permet adaptar la interfície a diferents dispositius i resolucions. |
| Colors escrits a mà | `background: #D62828;` i `background: #1D3557;` | Hem substituït els colors pels tokens de Ionic, com `--ion-color-primary` i `--ion-color-danger`. | Manté la coherència visual i permet modificar els colors des d'un únic lloc. |
| Elements sense significat (`div` per a tot) | `<div class="rectangle-1">` i `<div class="frame-9">` | Hem utilitzat components semàntics com `ion-header`, `ion-toolbar`, `ion-content` i `ion-card`. | Millora l'accessibilitat, l'estructura i la reutilització dels components. |
| Textos amb contrast insuficient | `color: #AAAAAA;` sobre fons blanc. | Hem utilitzat variables de color de Ionic i colors de text amb contrast adequat. | Facilita la lectura i millora l'accessibilitat. |
| Textos de menys de 14 px | `.meta-1 { font-size: 11px; }` i `.delivery-address { font-size: 12px; }` | Hem augmentat la mida dels textos secundaris a un mínim de `14px`. | Millora la llegibilitat en dispositius mòbils. |
| Dades escrites a la plantilla | `<div class="restaurant-name-1">La Pizzeta de Carlet</div>` i `<div class="restaurant-name-2">Sushi Xúquer</div>` | Hem utilitzat un array de restaurants en TypeScript i `@for` per generar dinàmicament les targetes. | Evita repetir codi i facilita afegir, eliminar o modificar restaurants. |
| Noms de classe sense sentit | `.rectangle-5`, `.vector-2`, `.frame-7` i `.group-3` | Hem utilitzat noms descriptius com `.home-search`, `.categories` i `.restaurant-card`. | Fa que el codi siga més fàcil d'entendre, mantenir i modificar. |
