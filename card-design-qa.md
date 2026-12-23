# Revisión de Card — 23 de diciembre de 2026

final result: passed con diferencias a confirmar (ver Hallazgos)

## Referencia y alcance

Figma: QiyZVheWsrCupfVa8woxdI, página 10. Cards; conjunto Card 58907:323 con 3 variantes de la propiedad Contenido: Completo 58907:17, Compacto 58907:119 y Mínimo 58907:221. Propiedades del conjunto: Imagen, Alerta, Título Principal, Descripción, Subtítulo, Descripción Secundaria, Sección Secundaria, Estilo de Botón (cambio de instancia), Button e Icon Drag Drop. Se implementó `<ds-card>` standalone en `projects/ds-ui/src/lib`, con historias, galería de 4 casos (las 3 variantes y Mínimo con ícono de arrastrar) y página Docs.

## Superficies de fidelidad

- Medidas renderizadas en la galería (Chrome sin interfaz, 1400 × 900, CSS 1:1), comparadas con las de los nodos de Figma:

| Variante | Figma | Storybook |
| --- | --- | --- |
| Completo | 400 × 612 | 400 × 612 |
| Compacto | 400 × 444 | 400 × 444 |
| Mínimo | 400 × 224 | 400 × 224 |

- Interior: margen 32 px, radio 16 px, separación 16 px entre bloques y 32 px entre imagen y textos; imagen 336 × 188; botón 336 × 56. Coinciden con el contexto de diseño de Figma.
- Tipografía: título Roboto Bold 32/40, descripción 16/24, subtítulo 16/24 y texto secundario 14/20, con los tokens `font/*`.
- Colores: fondo `color/card/background/default`, título `color/card/text/title`, descripción `color/text/primary/default`, sección secundaria `color/card/text/body`, alerta de muestra `color/feedback/info/*`. Sin valores hardcodeados en el componente.
- Comparación visual: captura de la galería contra la captura de Figma del conjunto, lado a lado. No es comparación píxel a píxel.

## Hallazgos

[P2 a confirmar] **Texto del botón XL.** En Figma, el botón Primario XL (58673:524) usa hoy texto 16/24, ancho propio de 133 px e ícono de 20 px. `ds-button` tamaño XL tiene texto 18/24, ancho mínimo de 160 px e ícono de 28 px (design-qa.md, del 15/12). En la Card el botón se ve con texto de 18 px. No se modificó Botones porque está fuera del alcance: hay que revisar si Figma cambió o si el componente quedó desfasado.

[P2 decidido por defecto] **Botón a todo el ancho.** Se agregó a `ds-button` la propiedad opcional `fullWidth` (inicial `false`). Los usos existentes no cambian.

[P2 decidido por defecto] **Alerta.** La librería no tiene componente Alerta (Figma, página 18). La Card reserva el lugar con el atributo `dsCardAlert` y la aplicación aporta la alerta. La alerta de las historias es una muestra que solo existe en Storybook.

[P3 decidido por defecto] **Ícono de arrastrar.** Es visual y está oculto para lectores de pantalla. Figma no define el arrastre: lo resuelve la pantalla, que también debe ofrecer una forma de reordenar con teclado.

[P3] **Fondo.** En Figma el fondo usa la variable `color/text/inverse/default`. El componente usa `color/card/background/default`, con el mismo valor (#FFFFFF). La tarjeta no tiene borde, igual que en Figma, aunque existe `color/card/border/default`.

[P3] **Imagen.** En Figma la imagen es el marcador de Material 3 (fondo #ECE6F0, sin token, con mezcla de luminosidad). En el componente la imagen la aporta la aplicación y se ajusta con `object-fit: cover`. Las historias usan un marcador propio parecido.

[P3] **Título largo.** En Figma el título no se corta (una sola línea). En el componente puede ocupar varias líneas para no desbordar la tarjeta.

[P3] **Radio de la alerta de muestra.** Figma usa 6 px, valor que no existe entre los tokens de radio (4, 8, 16…). Solo afecta a la muestra de Storybook.
