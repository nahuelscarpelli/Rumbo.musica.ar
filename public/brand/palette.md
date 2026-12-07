# Paleta RUMBO — tierra cálida

Paleta cálida/terrosa de referencia para el rebranding. Los 8 swatches
vienen de las dos láminas que compartió Nahuel (dic 2026).

## Lámina 1 — Tierra & musgo

| Nombre        | HEX       | RGB              | Nota                                  |
| ------------- | --------- | ---------------- | ------------------------------------- |
| Autumn Soil   | `#362A22` | 54 · 42 · 34     | El más oscuro, candidato a `bg`.      |
| Walnut Brown  | `#533F2D` | 83 · 63 · 45     | Marrón profundo, candidato a `surface`. |
| Fall Moss     | `#676338` | 103 · 99 · 56    | Musgo olivo — el único verde.         |
| Oat Milk      | `#FFF8E6` | 255 · 248 · 230  | Casi-blanco cremoso, candidato a `text`. |

## Lámina 2 — Café

| Nombre          | HEX       | Nota                                               |
| --------------- | --------- | -------------------------------------------------- |
| Espresso Shot   | `#3B2A22` | Casi idéntico a Autumn Soil, intercambiables.      |
| Mocha Bean      | `#7A553A` | Marrón medio, candidato a `border` o secundario.   |
| Caramel Roast   | `#B08968` | Tostado, candidato fuerte a `accent`.              |
| Warm Cappuccino | `#D6BFA6` | Beige claro, candidato a `accent-2`.               |
| Creamy Latte    | `#F3E9D7` | Crema suave, alternativa más cálida a Oat Milk.    |

## Mapeo propuesto a tokens de Tailwind

> Actual: `bg #0a0a0a`, `surface #111`, `border #1f1f1f`, `accent #9c4a2c`,
> `accent-2 #e8d5b7`, `text #f0f0f0`, `muted #8a8a8a`.

| Token       | Actual    | Propuesto  | Nombre palette   |
| ----------- | --------- | ---------- | ---------------- |
| `bg`        | `#0a0a0a` | `#362A22`  | Autumn Soil      |
| `surface`   | `#111111` | `#533F2D`  | Walnut Brown     |
| `border`    | `#1f1f1f` | `#7A553A`  | Mocha Bean (–opacidad) |
| `accent`    | `#9c4a2c` | `#B08968`  | Caramel Roast    |
| `accent-2`  | `#e8d5b7` | `#D6BFA6`  | Warm Cappuccino  |
| `text`      | `#f0f0f0` | `#FFF8E6`  | Oat Milk         |
| `muted`     | `#8a8a8a` | `#B08968/60` (Caramel desaturado) |     |
| `show-bg`   | `#0a0a14` | `#362A22`  | Autumn Soil (sin el tinte azul) |

**Fall Moss (`#676338`)** no entra en los tokens globales — lo dejaría
como color de acento puntual para el Acto 2 ("El Despertar", raíz/hojas)
en `/sobre`, donde ya cae de bronce. No todas las paletas necesitan 8
colores activos.
