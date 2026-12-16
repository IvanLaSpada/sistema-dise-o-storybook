# Revisión de Toggle — 16 de diciembre de 2026

final result: passed con diferencias a confirmar (ver Hallazgos)

## Referencia y alcance

Figma: QiyZVheWsrCupfVa8woxdI, página 09. Toggle; conjunto 58667:815 con 8 variantes (Style = Primary / Secondary × State = Enabled / Disabled × Value = On / Off): 58667:816, 58667:818, 59171:23, 59171:25 (Primary) y 58667:820, 59171:21, 59171:27, 59171:29 (Secondary). Se implementó `<ds-toggle>` standalone en `projects/ds-ui/src/lib`, con historia, galería de 8 combinaciones y página Docs.

## Superficies de fidelidad

- Medidas: pista de 43 × 24 px, círculo de 20 px, con 2 px de margen; el círculo queda en x = 2 apagado y x = 21 encendido (posiciones leídas de los nodos 59171:23, 59171:25 y 58667:816). En el navegador se midió: pista 43 × 24, círculo 20 px, a 2 px y a 21 px del borde izquierdo en las 8 combinaciones.
- Colores (de `get_variable_defs` de cada variante), todos con las variables de paleta de `design-tokens.css`:
  - Primary encendido: pista `palette/brand/cliente-rico/blue/500` (#3061AF), círculo `blue/50` (#CFDCF6).
  - Primary apagado: pista `blue/50`, círculo `blue/500`.
  - Secondary encendido: pista `palette/brand/secondary-gray/500` (#393939), círculo `color/text/inverse/default` (#FFFFFF).
  - Secondary apagado: pista `palette/gray/100` (#F8F8F8), círculo `secondary-gray/500`.
  - Deshabilitado (las 4 combinaciones): pista `palette/gray/300` (#D5D5D5), círculo `secondary-gray/200` (#7E7E7E).
  Los colores renderizados se compararon con los píxeles de la captura de Figma del conjunto y coinciden en las 8 variantes. Sin valores hardcodeados.
- Comparación: galería local de 8 combinaciones contra la captura de Figma del conjunto. No es comparación píxel a píxel de la silueta.

## Hallazgos

[P2 decidido] **Sin tokens de Toggle.** Figma usa variables de paleta directas y en `design-tokens.json` no existen tokens `toggle/*`. Se decidió (Carolina, 16/12/2026) usar la paleta directa como en Figma. Consecuencia: el Primary usa `cliente-rico/blue`, así que **queda azul también con `data-ds-theme="erecauda"`**, a diferencia de Botones, Input y Checkbox, que cambian de color con el tema. Si el Toggle tiene que seguir la marca, hay que crear tokens `toggle/*` (con modos cliente-rico y erecauda) y que Figma los use.

[P2 a confirmar] **Forma de la pista.** El Toggle está exportado en Figma como vector aplanado: solo se pudieron leer el tamaño (43 × 24) y el círculo (20 px). Se usó radio de 12 px (pista totalmente redondeada), que es lo que se ve en la captura. No se pudo confirmar un borde en Secondary apagado (#F8F8F8 sobre blanco casi no se distingue).

[P3] **Estado Hover y foco.** Figma solo define Enabled y Disabled; no hay Hover ni foco. Por eso el componente no tiene la propiedad `state` que sí tienen Botones y Checkbox. El foco por teclado reutiliza el anillo de ds-button (2 px, color de botón primario, separación 3 px), igual que el Checkbox.

[P3] **Animación.** La prototipación de Figma solo cambia entre variantes al hacer clic (`ON_CLICK → CHANGE_TO`) y no se leyó una transición con duración. El círculo cambia de posición sin animación.

[P3] **Texto.** El set de Figma dibuja solo el interruptor, sin texto. El texto es opcional, usa `color/text/primary/default` y 14/20 con 8 px de separación (a confirmar con UX).

[P3] **Estilo por defecto.** Figma no marca un estilo por defecto; se eligió `primary` por coherencia con `ds-button`.

[P3] **Descripción de las variantes.** El componente de Figma describe Disabled como "el valor está encendido pero la persona no puede cambiarlo": el componente respeta eso, el deshabilitado mantiene la posición del círculo según el valor.

[P3] **Íconos y assets.** El Toggle no usa íconos; no hubo que descargar assets (el host de assets de Figma sigue bloqueado desde esta sesión).

[P3] **Galerías existentes.** Sin cambios respecto de la nota de `checkbox-design-qa.md`: no se tocaron las galerías de Botones e Input. La galería del Toggle se renderiza con `template` y `moduleMetadata`.

## Verificación funcional

- `npm run build-library` y `npm run build-storybook` exitosos; solo advertencias de tamaño de bundles.
- Medido en Chrome sobre la galería: las 8 combinaciones con tamaño, posición y colores esperados (ver arriba).
- Clic sobre el interruptor y sobre el texto: alterna `aria-checked` y se dispara `checkedChange`. Teclado: Tab + Espacio y Enter alternan.
- Deshabilitado: el `<button>` nativo está deshabilitado, no alterna ni emite.
- Sin texto visible: `ariaLabel` nombra el control; con texto, el texto lo nombra.
- Se corrigió durante la revisión un error de especificidad CSS que dejaba los deshabilitados con los colores de los habilitados.

## Límites

No se probó lector de pantalla real, ni el tema erecauda, ni el ancho móvil. La lógica de guardado de la preferencia pertenece a la pantalla. Esta revisión local no confirma la publicación de Netlify.
