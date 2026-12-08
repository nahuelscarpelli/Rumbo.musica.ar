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

## Mapeo vigente (Opción B — negro base + marrones cálidos)

Elegido para preservar el peso cinematográfico de fondo negro, con
toda la gama tierra entrando en surface, borders, acentos y textos.

| Token       | Valor     | Nombre palette              |
| ----------- | --------- | --------------------------- |
| `bg`        | `#0a0a0a` | Negro cinematográfico       |
| `surface`   | `#362A22` | Autumn Soil                 |
| `border`    | `#533F2D` | Walnut Brown                |
| `accent`    | `#B08968` | Caramel Roast               |
| `accent-2`  | `#D6BFA6` | Warm Cappuccino             |
| `text`      | `#FFF8E6` | Oat Milk                    |
| `muted`     | `#A09078` | Caramel desaturado          |
| `show-bg`   | `#0a0a14` | Negro con tinte noche       |

**Fuera del sistema global**: Mocha Bean (`#7A553A`), Espresso Shot
(`#3B2A22`) ≈ Autumn Soil, Creamy Latte (`#F3E9D7`), Fall Moss
(`#676338`) — este último reservado como acento puntual del Acto 2
("El Despertar", raíz/hojas) si en algún momento se toca `/sobre`.
