# Revisión de Chip — 28 de diciembre de 2026

final result: passed con diferencias a confirmar (ver Hallazgos)

## Referencia y alcance

Figma: QiyZVheWsrCupfVa8woxdI, página 11. Chips; conjunto Chip 59198:289 con 16 variantes: `type=default` × `state` (enabled, hover, disabled) × `size` (sm, md), y `type` success, warning, info, error y neutral × `size`. Propiedades: Label, Show leading icon, Leading icon, Show trailing icon y Trailing icon.

Pautas: Pautas Sistema de Diseño Aplicaciones SIAF (Figma Slides mpqPlftcnjWmxCS5QMlt4P), diapositivas 41 (Chips de filtro, 5410:4657), 59 (Chips de Estado, 40000020:5120) y 37 (Multiselect con checkbox, 4202:7814).

Se implementó `<ds-chip>` standalone en `projects/ds-ui/src/lib`, con historias, galería de 16 variantes, muestra con la marca erecauda y página Docs.

## Superficies de fidelidad

Medidas de la galería en el navegador integrado de Claude, con el texto "Label" y la cruz visible, comparadas con los nodos de Figma:

| Medida | Figma sm | Storybook sm | Figma md | Storybook md |
| --- | ---: | ---: | ---: | ---: |
| Alto | 26 | 26 | 32 | 32 |
| Ancho | 74 | 73,45 | 84 | 83,45 |
| Inicio del texto | 10 | 9,8 | 12 | 11,8 |
| Distancia superior del texto | 3 | 3 | 6 | 6 |
| Inicio de la cruz | 50 | 49,65 | 54 | 53,65 |
| Ícono | 14 | 14 | 18 | 18 |

- Las diferencias de menos de 1 px en horizontal vienen de la escala de la pantalla de prueba, que dibuja el borde de 1 px con 0,8 px, y del ancho del texto, que Figma redondea a 34 px (33,85 en el navegador).
- Tipografía: Roboto Regular 14/20, igual que en Figma.
- Colores de fondo, borde, texto y cruz: coinciden con Figma en las 16 variantes con la marca cliente-rico. En erecauda se comprobaron fondo, borde y texto del chip de filtro contra los valores de las variables de Figma.
- Contraste del texto habilitado: de 6,2:1 a 15,6:1 en cliente-rico.
- Comparación visual de la galería contra la captura del conjunto de Figma. No es comparación píxel a píxel.

## Hallazgos

[P1 a confirmar] **Texto deshabilitado en erecauda casi ilegible.** En Figma, `color/chip/text/disabled` vale #FFFFFF en erecauda, sobre fondo #E6E6E6 y con opacidad del 50 %. En cliente-rico el mismo token apunta a `color/text/disabled/default` (#6D6D6D). Parece un error de carga en Figma. Se respetó el valor de Figma; se propone usar la misma referencia en las dos marcas.

[P2 corregido] **Token mal escrito.** En `design-tokens.json`, el valor de ese token en erecauda estaba como `FFFFFF`, sin `#`, y el navegador lo descartaba. Se corrigió a `#FFFFFF`, el valor de Figma. `color/list/item/text/active` tiene el mismo problema y no se modificó, porque no lo usa ningún componente actual.

[P2 decidido por defecto] **Cruz en los chips de estado.** El set de Figma dibuja la cruz en todos los tipos. Las pautas dicen que los chips de estado son solo informativos y los muestran sin cruz; en la página 24. Tabla también se usan sin cruz. Por defecto, la cruz aparece solo en los chips de filtro; con `showTrailingIcon` se puede mostrar en cualquiera.

[P2 a confirmar] **Borde y radio según las pautas.** La diapositiva 59 indica borde de 2 px y radio de 8 px. El set de Figma tiene 1 px y radio de 13 o 16 px, que es también la forma dibujada en la propia diapositiva. Se siguió el set.

[P2 a confirmar] **Medidas sin token.** Altos (26 y 32), márgenes laterales (10 y 12), separación de sm (6) e íconos (14 y 18) no tienen token. Se escribieron los valores de Figma en el CSS.

[P3] **Radio de sm.** Figma usa 13 px, la mitad del alto, sin token. Se usó `border/radius/full`, que produce la misma forma.

[P3] **Nombre del token de fondo.** Los chips de estado están vinculados en Figma a `color/feedback/*/background/default`, que no figura en la lista actual de variables. Se usó `color/feedback/*/surface/default`, con el mismo color.

[P3] **Ícono final.** Figma permite cambiarlo; las pautas piden que sea siempre la cruz. El componente solo ofrece la cruz.

[P3] **Color del ícono inicial.** En Figma está oculto en todas las variantes. Se usó el mismo color que la cruz, a confirmar.

[P3] **Foco.** Figma no lo define. Se reutilizó el anillo de `ds-button`.

[P3] **Texto largo.** Figma no lo define. Se corta con puntos suspensivos cuando el chip no entra en su contenedor.

## Verificación funcional

- `npm run build-library`, la compilación de Storybook y `npx ng build` terminaron sin errores.
- La cruz emite `removed` con clic, Enter y barra espaciadora. El foco por teclado muestra el anillo.
- Nombre accesible: "Quitar" y el texto del chip.
- Área de clic de la cruz en sm: 24 × 24 px.
- Deshabilitado: el botón nativo está deshabilitado y no emite.
- Chip de estado: sin cruz por defecto.
- Texto largo en un contenedor de 180 px: se corta y la cruz sigue visible.

## Límites

No se probó con un lector de pantalla real ni en ancho móvil. Esta revisión es local y no confirma la publicación de Netlify.
