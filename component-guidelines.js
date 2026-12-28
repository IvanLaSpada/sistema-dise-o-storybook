// Síntesis editorial del PDF aportado por UX el 28/10/2026.
// Las diferencias con el código y las contradicciones del PDF se registran
// explícitamente: documentar una pauta no implica implementar una función.
export const buttonUsage = `
## Cuándo usar cada variante

Elegí la jerarquía según la importancia de la acción. Diferenciá los botones por su diseño, no por su tamaño.

| Variante | Uso recomendado | Ejemplos |
| --- | --- | --- |
| Primario | La acción principal. Usá uno por contexto visual. | Guardar cambios, Crear usuario, Enviar |
| Secundario | Acciones importantes que complementan a la principal y herramientas de exploración. | Buscar, Aplicar filtros |
| Terciario | Acciones de utilidad, reversibles o de menor prioridad. | Volver, Descargar, Exportar |
| Link o texto | Acciones de muy baja prioridad que no deben competir visualmente. | Limpiar filtros, Ver ayuda |
| Peligro | Acciones destructivas o irreversibles. El riesgo y la jerarquía son decisiones diferentes. | Eliminar, Descartar cambios |

No uses el botón primario para todas las acciones de una pantalla. En un grupo horizontal, ubicá la acción principal a la derecha; el PDF contempla una excepción para mantenerla visible arriba a la derecha en formularios largos.

## Anatomía y contenido

- **Etiqueta:** describe la acción que se ejecuta. Preferí “Guardar cambios” o “Crear usuario” a “OK” o “Aceptar”. Conservá la escritura natural, sin forzar mayúsculas.
- **Ícono opcional:** a la izquierda refuerza una acción; a la derecha puede expresar dirección, como Siguiente. El catálogo actual muestra un ícono de ejemplo a la izquierda.
- **Solo ícono:** reservá esta opción para espacios reducidos y acciones reconocibles en contexto. Necesita un nombre accesible que explique la acción.
- **Fondo, borde y estado:** comunican jerarquía y disponibilidad. Evitá truncar el texto y mantené espacio suficiente alrededor del contenido.

La anatomía del PDF establece un margen mínimo de 8 px entre contenido y borde. El diagrama muestra un radio de 12 px y ancho mínimo de 120 px; no son las medidas actuales de todas las variantes del catálogo. Revisá las diferencias al final de esta página antes de usarlas como especificación.

## Estados e interacción

- **Normal:** la acción está disponible.
- **Hover:** confirma visualmente la interacción al pasar el puntero. No debe ser la única señal de disponibilidad.
- **Deshabilitado:** la acción no se ejecuta. Si no se entiende el motivo, explicá qué falta para habilitarla o reconsiderá si conviene mostrarla.
- **Foco de teclado:** debe permanecer visible. Un botón nativo recibe foco con Tab y se activa con Enter o Espacio.

El catálogo permite fijar Hover para inspeccionarlo y también responde al puntero. Deshabilitado utiliza el atributo nativo disabled.

## Acciones destructivas

Usá una etiqueta explícita y el color de peligro para eliminar, revocar o descartar información. El color por sí solo no comunica la consecuencia. La guía muestra estas acciones en distintas jerarquías; para una eliminación principal plantea un modal de confirmación.

Cancelar un formulario no debe aparecer en rojo por defecto. Si implica pérdida de cambios, explicá esa consecuencia. El modal y la operación real deben implementarse en la aplicación: el ejemplo de Storybook no elimina datos.

## Accesibilidad

- Proporcioná un nombre accesible a los botones de ícono. En este catálogo se toma de la propiedad Etiqueta.
- Comprobá foco, operación por teclado y contraste. La guía pide al menos 4,5:1 para el texto en los estados normales descritos.
- Usá un enlace con destino real para navegar. El estilo Link de este catálogo sigue siendo un botón de acción.
- Para móvil, verificá el área de toque: la guía de espaciado recomienda 44 × 44 px. Las variantes compactas de 32 y 40 px requieren considerar su área interactiva en el contexto de uso.
`;

export const buttonScope = `
## Correspondencia con la guía

La apariencia actual procede de la página **06. Botones de Figma** implementada previamente. Este agregado incorpora documentación; no modifica sus estilos.

| Tema | PDF de pautas | Catálogo actual |
| --- | --- | --- |
| Radio | 12 px en la anatomía de la página 17 | 16 px |
| Tamaño | Diagrama con ancho mínimo de 120 px | Cuatro tamaños con distintos anchos mínimos |
| Tipografía | Peso 600 en los estados de la página 19 | Pesos 400 o 500 según el tamaño |
| Hover y deshabilitado | Overlays y opacidad indicados en la página 19 | Colores de hover propios y opacidad 0,3 al deshabilitar |
| Acción de peligro | Ejemplos primario, secundario y terciario | Una variante Peligro |
| Ícono | Posiciones izquierda y derecha según el significado | Ícono de ejemplo a la izquierda y opción solo ícono |

**Pendiente de definición de UX:** unificar las especificaciones visuales del PDF y Figma antes de declarar equivalencia completa. La matriz de la página 22 asigna una acción reversible o de cancelación al botón destructivo, en contradicción con las reglas de la página 21. Esta documentación sigue la regla de no usar peligro para una cancelación neutral; esa fila necesita corrección en la fuente.

**Fuente:** Pautas Diseño Aplicaciones SIAF, PDF aportado el 28 de octubre de 2026, páginas 16 a 22. Área de toque: sección Espaciado. Síntesis de pautas con aclaraciones sobre el alcance del catálogo, no certificación de conformidad.
`;

export const inputUsage = `
## Cuándo usar un input

Usá un campo de entrada para capturar o editar un dato. Agrupá los campos por contexto, identificá los obligatorios y los opcionales, y elegí el control según el dato esperado. Un texto de ejemplo no reemplaza la etiqueta.

## Anatomía

1. **Etiqueta:** identifica el dato y se asocia al control.
2. **Campo de entrada:** recibe el valor. Para texto de una línea usá un input; para comentarios extensos, un área de texto.
3. **Indicador activo:** muestra el foco y ayuda a localizar el campo que se está editando.
4. **Texto de soporte:** explica el formato o una restricción cuando esa información aporta valor. Omitilo si la aclaración es trivial.
5. **Contador opcional:** hace visible el límite de caracteres. La guía pide mostrarlo siempre que un campo de texto libre tenga un límite.

## Estados y mensajes

| Estado | Qué debe comunicar |
| --- | --- |
| Habilitado | Se puede seleccionar el campo y escribir. |
| Enfocado | El foco es visible, la etiqueta deja espacio al contenido y aparece el cursor. |
| Error | Hay un dato que corregir. Mostrá señal visual, ícono y un mensaje descriptivo bajo el campo. |
| Deshabilitado | El campo está visible pero no admite interacción. |

Los mensajes deben indicar qué ocurrió y cómo corregirlo: por ejemplo, “Ingresá una fecha con formato DD/MM/AAAA”. No comuniques el error solo con rojo.

La guía de correo electrónico indica validar al perder el foco, evitando mostrar errores mientras la persona todavía escribe. En el catálogo, Error es un estado controlado desde las propiedades: no ejecuta validación automática.

## Elección del campo según el dato

Estas son pautas de selección del PDF. **El componente actual es únicamente un input de texto de una línea**; esta tabla no implica que implemente los controles especializados.

| Dato | Pauta de uso | Página |
| --- | --- | --- |
| Texto libre | Comentarios u observaciones sin formato fijo. Para contenido largo, área de texto con crecimiento vertical. | 27 |
| Correo electrónico | Mostrar el formato esperado, facilitar autocompletado y teclado de correo. Validar al perder el foco. | 28 |
| Teléfono | Mostrar el formato esperado. Si admite internos o múltiples números, contemplar entrada de texto libre. | 29 |
| Número e importe | Distinguir cantidades de dinero. Los importes requieren moneda, separadores y decimales según el contexto. | 30 |
| Rango o lista | Explicar la sintaxis de valores y rangos: por ejemplo, 1;4-5;9. | 31 |
| Fecha | Mostrar DD/MM/AAAA, permitir escritura y aplicar límites de fecha cuando correspondan. El calendario es complementario. | 32 |

Los identificadores, como CUIT o expediente, necesitan conservar su formato y no deben tratarse como cantidades por defecto. La implementación técnica de estos casos debe definirse por separado; un selector de tipo no reemplaza esa decisión.

## Accesibilidad

- Asociá una etiqueta al control. El catálogo genera un identificador único y utiliza label asociado.
- Vinculá ayuda y error mediante aria-describedby. El estado Error expone aria-invalid.
- Mantené el foco visible y el recorrido con Tab. Un campo deshabilitado no debe recibir interacción.
- No dependas solo del color para señalar un error ni ocultes su explicación.
- La guía solicita anunciar el contador restante con aria-live polite. El catálogo muestra un contador visual y lo asocia como descripción, pero todavía no incorpora ese anuncio dinámico de caracteres restantes.

Para email, teléfono y fecha, la guía agrega requisitos específicos de teclado, autocompletado y calendario. Verificalos al desarrollar esas variantes.
`;

export const inputScope = `
## Alcance del componente disponible

Podés probar los estilos Delineado y Relleno, cuatro tamaños, etiqueta, valor inicial, texto de soporte, ancho disponible, contador y estados visuales. El límite de caracteres del ejemplo se aplica cuando se activa el contador.

Todavía no incluye textarea con crecimiento automático, tipos especializados de email o teléfono, máscara monetaria, interpretación de rangos, calendario, indicador nativo de campo obligatorio ni validación al perder el foco. Esas funciones requieren desarrollo adicional; no se activan al cambiar una propiedad de este playground.

El formulario que use este componente debe decidir cuándo validar, qué mensaje mostrar y cómo gestionar el envío. La pauta de la página 28 sobre no bloquear el envío solo por un campo no debe interpretarse como aceptar datos inválidos: conviene acordar la interacción y presentar juntos los errores que impiden completar el formulario.

**Fuente:** Pautas Diseño Aplicaciones SIAF, PDF aportado el 28 de octubre de 2026, páginas 24 a 32. Síntesis de pautas con aclaraciones técnicas sobre el alcance implementado.
`;

export const checkboxDesign = `
## Qué es

Permite al usuario seleccionar una o múltiples opciones de forma independiente. Cada casilla funciona por sí sola: marcar una no afecta a las demás. Se usa dentro de formularios que requieren confirmación explícita o selección de varias opciones simultáneas.

## Cuándo usar un checkbox

- Cuando el usuario puede elegir más de una opción del mismo grupo.
- Para confirmaciones del tipo "Acepto los términos y condiciones".
- Cuando las opciones no son mutuamente excluyentes.

## Estados

| Estado | Qué comunica | En el componente |
| --- | --- | --- |
| Seleccionado | La opción está elegida. | Disponible |
| Sin seleccionar | La opción no está elegida. | Disponible |
| Indeterminado | Selección parcial dentro de un grupo de opciones relacionadas. | Disponible |
| Deshabilitado | Visible pero sin interacción. | Disponible |
| Error | Borde rojo para señalar un dato por corregir. | Pendiente: la guía lo muestra, pero todavía no existe en el set de Figma ni en el componente |

Cada tipo tiene además la interacción Hover, que aparece al pasar el mouse.

## Medidas y tokens

Medidas del set de Figma (página 08. Checkbox): área de interacción de 48 px, capa de estado circular de 40 px, casilla de 18 px con borde de 2 px y radio de 2 px, e ícono de 24 px centrado.

Valores de ejemplo del tema cliente-rico. En erecauda cambian los azules por los verdes del tema.

| Parte | Tipo y estado | Token | Valor |
| --- | --- | --- | --- |
| Borde | Sin seleccionar, Enabled | \`color/checkbox/border/default\` | #393939 |
| Borde | Sin seleccionar, Hover | \`color/checkbox/border/hover\` | #3F75CE |
| Borde | Sin seleccionar, Disabled | \`color/checkbox/border/disabled\` | #ACACAC |
| Relleno | Seleccionado o indeterminado, Enabled | \`color/checkbox/background/checked\` | #3061AF |
| Relleno | Seleccionado o indeterminado, Hover | \`color/checkbox/icon/hover\` | #3F75CE |
| Relleno | Seleccionado o indeterminado, Disabled | \`color/checkbox/background/disabled\` | #D5D5D5 |
| Capa de estado | Seleccionado o indeterminado, Hover | \`color/checkbox/background/hover\` | #CFDCF6 |
| Ícono | Seleccionado o indeterminado | \`color/checkbox/icon/default\` | #FFFFFF |
| Texto | Con texto visible | \`color/checkbox/text/default\` | Según el tema |

El borde Disabled usa el token del Checkbox; el nodo de Figma usa la variable genérica \`color/border/disabled\` (#B1B1B1). Ver checkbox-design-qa.md.
`;

export const checkboxImplementation = `
## Uso rápido

Importá el componente desde \`@dgsiaf/ui\` y enlazá \`checked\` con su evento:

\`\`\`html
<ds-checkbox label="Acepto los términos y condiciones" [(checked)]="acepta"></ds-checkbox>
\`\`\`

Los tokens de color los aporta la hoja \`tokens.css\` y el tema se elige con \`data-ds-theme\`, igual que en el resto de los componentes.

## API

La columna **Origen** indica si la propiedad sale del diseño o la agregó el desarrollo.

| Propiedad | Tipo y valores | Inicial | Para qué sirve | Origen |
| --- | --- | ---: | --- | --- |
| \`checked\` | \`boolean\` | \`false\` | Indica si la opción está seleccionada. | Figma: tipo Selected |
| \`indeterminate\` | \`boolean\` | \`false\` | Selección parcial; tiene prioridad visual sobre \`checked\`. | Figma: tipo Indeterminate |
| \`disabled\` | \`boolean\` | \`false\` | Deshabilita la interacción real. | Figma: estado Disabled |
| \`state\` | \`default \\| hover \\| disabled\` | \`default\` | Permite revisar estados en Storybook. En la aplicación el hover lo produce el mouse. | Figma: State Enabled, Hover y Disabled |
| \`label\` | \`string\` | \`''\` | Texto visible asociado a la casilla. Es opcional. | Agregado. Figma no dibuja texto, pero define el token \`color/checkbox/text/default\` |
| \`ariaLabel\` | \`string \\| null\` | \`null\` | Nombre accesible cuando no hay texto visible. | Agregado, por accesibilidad |
| \`checkedChange\` | evento \`boolean\` | | Emite el nuevo valor cuando la persona activa la casilla. | Agregado, necesario para usarlo |

Al activar una casilla indeterminada, el componente pasa a seleccionada y emite \`true\`.

## Accesibilidad

- Usa un input nativo de tipo checkbox: responde a Tab y a la barra espaciadora y anuncia su estado.
- El texto visible queda asociado a la casilla. Si no hay texto, completá \`ariaLabel\` para que un lector de pantalla sepa qué se marca.
- La selección parcial se expone como estado mixto.
- El foco por teclado muestra un anillo visible. Figma no define este estado; se reutiliza el anillo del botón.
- El tilde y el guion diferencian los tipos: no se depende solo del color.

## Qué no cubre

- **Estado Error:** la guía lo muestra, pero no existe en Figma ni en el componente.
- **Grupos:** la lógica de "seleccionar todo" y el cálculo del estado indeterminado quedan a cargo de la pantalla que lo usa.
- **Validación:** el formulario que lo contiene decide cuándo hay un error y cómo mostrarlo.

## Fuentes y revisión

- Guía: Pautas Sistema de Diseño Aplicaciones SIAF (Figma Slides), slide 39, Guía de Componentes / Formularios / CheckBox.
- Diseño: Figma Sistema de Diseño DGSIAF, página 08. Checkbox, conjunto 58666:643.
- Revisión contra Figma: checkbox-design-qa.md, con los hallazgos y las diferencias pendientes de confirmar.
`;

export const toggleUsage = `
## Cuándo usar un toggle

Usá un toggle para activar o desactivar una función, preferencia o configuración con efecto inmediato. Si el cambio solo se aplica al enviar un formulario, o si la persona puede elegir varias opciones de un conjunto, corresponde una casilla (checkbox).

## Anatomía

1. **Pista:** rectángulo redondeado de 43 × 24 px.
2. **Círculo:** de 20 px, con 2 px de margen; va a la izquierda si está apagado y a la derecha si está encendido.
3. **Texto:** etiqueta visible asociada al control. Es opcional; sin texto hay que indicar un nombre accesible.

## Estilos, valores y estados

| Estilo | Cuándo usarlo |
| --- | --- |
| Primary | Interruptor principal o más destacado. |
| Secondary | Ajustes menos destacados o agrupados. |

| Valor | Qué comunica |
| --- | --- |
| On | La función está activada. |
| Off | La función está desactivada. |

| Estado | Qué debe comunicar |
| --- | --- |
| Enabled | Se puede activar o desactivar. |
| Disabled | Muestra el valor actual, pero la persona no puede cambiarlo. |

## Accesibilidad

- Usa un botón nativo con rol de interruptor (switch): responde a Tab, barra espaciadora y Enter, y anuncia si está activado.
- El texto visible queda asociado al interruptor; si no hay texto, completá el nombre accesible.
- El foco por teclado muestra un anillo visible.
- La posición del círculo y el color indican el valor; no dependas solo del color para comunicarlo.
`;

export const toggleScope = `
## Alcance del componente disponible

Podés probar los dos estilos, los dos valores y los dos estados del set de Figma (8 combinaciones), el texto opcional, el nombre accesible y el evento de cambio. El componente no guarda la preferencia: la pantalla que lo usa decide qué hacer con el nuevo valor.

**Diferencias y pendientes respecto de Figma:** Figma no define un estado Hover ni de foco, ni texto, ni animación del círculo. El Toggle tampoco tiene tokens propios: usa colores de paleta directos, y el Primary queda azul también en el tema erecauda. El texto usa el token de texto primario y una tipografía 14/20 a confirmar con UX; el anillo de foco reutiliza el del botón. Ver toggle-design-qa.md.
`;

export const cardDesign = `
## Qué es

Tarjeta versátil para mostrar contenido con imagen, texto y una acción. Agrupa información relacionada en un bloque que se puede leer de un vistazo y ubicar en listados o grillas.

## Densidades de contenido

| Contenido | Qué muestra | Cuándo usarla |
| --- | --- | --- |
| Completo | Imagen, título, descripción, botón, sección secundaria (subtítulo y texto) y alerta | Contenido destacado o detallado. |
| Compacto | Imagen, título, descripción y botón | Listados y grillas de contenido. |
| Mínimo | Título, descripción y botón; opcionalmente, ícono de arrastrar a la izquierda | Espacios reducidos o contenido auxiliar. |

Cada bloque se puede ocultar: imagen, botón, sección secundaria, alerta e ícono de arrastrar. El botón admite cualquier estilo del set de Botones.

## Anatomía

1. **Imagen:** 188 px de alto, ocupa todo el ancho. No aparece en Mínimo.
2. **Título principal:** Roboto Bold 32/40.
3. **Descripción:** Roboto Regular 16/24.
4. **Botón:** tamaño XL, ocupa todo el ancho, sin ícono.
5. **Sección secundaria** (solo Completo): subtítulo 16/24 y texto 14/20, en color de cuerpo.
6. **Alerta** (solo Completo): mensaje informativo dentro del flujo de la tarjeta.
7. **Ícono arrastrar** (solo Mínimo): 24 px, a la izquierda de los textos.

## Medidas y tokens

Medidas del set de Figma (página 10. Cards, nodo 58907:323): ancho 400 px, margen interno 32 px, radio 16 px, 16 px entre bloques y 32 px entre imagen y textos. En Mínimo, 16 px entre el ícono y los textos.

| Parte | Token | Valor |
| --- | --- | --- |
| Fondo | \`color/card/background/default\` | #FFFFFF |
| Título | \`color/card/text/title\` | #000000 |
| Descripción | \`color/text/primary/default\` | #000000 |
| Sección secundaria | \`color/card/text/body\` | #464646 |
| Margen interno y separación | \`spacing/32\` y \`spacing/16\` | 32 y 16 px |
| Radio | \`border/radius/16\` | 16 px |

En Figma el fondo usa la variable \`color/text/inverse/default\`; el componente usa \`color/card/background/default\`, que tiene el mismo valor. La tarjeta no tiene borde, igual que en Figma, aunque existe el token \`color/card/border/default\`. Ver card-design-qa.md.
`;

export const cardImplementation = `
## Uso rápido

Importá \`DsCardComponent\` desde \`@dgsiaf/ui\`. La aplicación aporta los textos, la imagen y la acción:

\`\`\`html
<ds-card
  content="compact"
  title="Comprobantes"
  description="Generá y consultá tus comprobantes."
  imageSrc="assets/comprobantes.png"
  imageAlt=""
  buttonLabel="Ingresar"
  (buttonClick)="ingresar()"
></ds-card>
\`\`\`

En la variante Completo, la alerta se proyecta con el atributo \`dsCardAlert\`:

\`\`\`html
<ds-card content="complete" title="..." description="..." buttonLabel="...">
  <mi-alerta dsCardAlert>Tenés comprobantes pendientes.</mi-alerta>
</ds-card>
\`\`\`

## API

La columna **Origen** indica si la propiedad sale del diseño o la agregó el desarrollo.

| Propiedad | Tipo y valores | Inicial | Para qué sirve | Origen |
| --- | --- | ---: | --- | --- |
| \`content\` | \`complete \\| compact \\| minimal\` | \`complete\` | Densidad de contenido (Completo, Compacto, Mínimo). | Figma: Contenido |
| \`title\` | \`string\` | \`Header\` | Título principal. | Figma: Título Principal |
| \`description\` | \`string\` | vacío | Texto debajo del título. | Figma: Descripción |
| \`showImage\` | \`boolean\` | \`true\` | Muestra la imagen (Completo y Compacto). | Figma: Imagen |
| \`imageSrc\` / \`imageAlt\` | \`string\` | vacío | Dirección y texto alternativo de la imagen. Sin dirección, no se muestra. | Desarrollo |
| \`showButton\` | \`boolean\` | \`true\` | Muestra el botón. | Figma: Button |
| \`buttonLabel\` | \`string\` | \`Label\` | Texto del botón. | Figma: Etiqueta del botón |
| \`buttonVariant\` | \`primary \\| secondary \\| tertiary \\| link \\| danger\` | \`primary\` | Estilo del botón. | Figma: Estilo de Botón |
| \`buttonDisabled\` | \`boolean\` | \`false\` | Deshabilita el botón. | Desarrollo |
| \`showSecondarySection\` | \`boolean\` | \`true\` | Muestra la sección secundaria (solo Completo). | Figma: Sección Secundaria |
| \`subtitle\` / \`secondaryDescription\` | \`string\` | vacío | Textos de la sección secundaria. | Figma: Subtítulo, Descripción Secundaria |
| \`showDragIcon\` | \`boolean\` | \`false\` | Muestra el ícono arrastrar (solo Mínimo). | Figma: Icon Drag Drop |
| \`headingLevel\` | \`2 a 6\` | \`3\` | Nivel de encabezado del título para lectores de pantalla. | Desarrollo |

| Evento | Emite | Cuándo |
| --- | --- | --- |
| \`buttonClick\` | \`MouseEvent\` | Cuando la persona activa el botón. |

| Contenido proyectado | Dónde aparece |
| --- | --- |
| \`[dsCardAlert]\` | Lugar de la alerta, solo en Completo. Si no se proyecta nada, no ocupa espacio. |

## Qué resuelve la aplicación

- **Imagen:** la dirección y el texto alternativo. Si la imagen es decorativa, \`imageAlt\` vacío.
- **Alerta:** la librería todavía no tiene un componente Alerta. La alerta de los ejemplos es una muestra solo para Storybook.
- **Arrastrar:** el ícono es visual. Arrastrar, soltar y reordenar las tarjetas lo resuelve la pantalla.
- **Acción:** qué pasa al activar el botón.

## Accesibilidad

- La tarjeta es un \`<article>\` cuyo nombre accesible es el título, y el título se anuncia como encabezado. Ajustá \`headingLevel\` para respetar la jerarquía de la página.
- El botón es un \`ds-button\` nativo: responde a Tab, Enter y barra espaciadora, con anillo de foco visible.
- El ícono de arrastrar está oculto para lectores de pantalla porque no tiene comportamiento propio. Si la pantalla implementa el reordenamiento, debe ofrecer también una forma de reordenar con teclado.
- Contraste: título y descripción en negro sobre blanco (21:1); sección secundaria #464646 sobre blanco (9,4:1).
`;

export const cardScope = `
## Qué no cubre

- **Tarjeta clickeable completa:** Figma no la define; la acción es el botón.
- **Alerta como componente:** queda a cargo de la aplicación hasta que se implemente la página 18 (Mensajes y Alertas).
- **Arrastrar y soltar:** solo el ícono.
- **Estados Hover, foco o seleccionado de la tarjeta:** Figma no los define.
- **Ancho:** 400 px como en Figma; se puede cambiar con la variable CSS \`--ds-card-width\`.
`;

export const chipDesign = `
## Qué es

Etiqueta compacta con dos usos distintos: mostrar un **filtro** activo que la persona puede quitar, o comunicar el **estado** de un elemento.

## Chips de filtro

Permiten refinar o filtrar contenido. Responden a la interacción: se agregan y se quitan, y llevan una cruz para eliminar el filtro. Corresponden a \`type="default"\`.

**Cuándo usarlos**

- Para mostrar los filtros activos en una barra de búsqueda.
- En listas de resultados filtrados.
- Para la selección múltiple de categorías.
- Cuando la persona necesita ver y quitar filtros de a uno.

| Estado | Cuándo se ve |
| --- | --- |
| Enabled | Filtro activo. Las pautas lo llaman "Seleccionado". |
| Hover | Al pasar el mouse. |
| Disabled | El filtro se ve, pero no se puede quitar. |

## Chips de estado

Son solo informativos: no representan una acción ni esperan interacción, y por eso no llevan cruz. El color se elige por significado, no por preferencia visual.

| Tipo | \`type\` | Qué comunica |
| --- | --- | --- |
| Éxito | \`success\` | Proceso completado correctamente. |
| Advertencia | \`warning\` | Requiere atención, acción o seguimiento. |
| Info | \`info\` | Proceso activo dentro del flujo normal. |
| Error | \`error\` | Proceso terminado sin éxito. |
| Neutral | \`neutral\` | Proceso no iniciado o en estado preliminar. |

## Buenas prácticas

- No mezclar chips de estado y de filtro en el mismo contexto.
- No crear variantes de color nuevas sin evaluar antes su accesibilidad.
- En los chips de filtro, el ícono final es siempre la cruz.

## Anatomía

1. **Contenedor:** fondo suave, borde de 1 px y extremos redondeados.
2. **Ícono inicial** (opcional): decorativo. Oculto por defecto.
3. **Texto:** Roboto Regular 14/20.
4. **Cruz:** quita el filtro.

## Medidas y tokens

Medidas del set de Figma (página 11. Chips, nodo 59198:289):

| Medida | sm | md | Token |
| --- | ---: | ---: | --- |
| Alto | 26 px | 32 px | Sin token |
| Margen lateral | 10 px | 12 px | Sin token |
| Separación | 6 px | 8 px | md: \`spacing/8\`; sm: sin token |
| Íconos | 14 px | 18 px | Sin token |
| Radio | 13 px | 16 px | sm: \`border/radius/full\` (misma forma); md: \`border/radius/16\` |

Colores del chip de filtro, que cambian con la marca:

| Parte | Token | cliente-rico | erecauda |
| --- | --- | --- | --- |
| Fondo | \`color/chip/background/default\` | #A9C1EE | #F4FFF5 |
| Fondo, Hover | \`color/chip/background/hover\` | #85A7E4 | #CCE0CC |
| Borde | \`color/chip/border/default\` | #628DDA | #66A266 |
| Texto y cruz | \`color/chip/text/default\` | #132649 | #003C00 |
| Fondo, Disabled | \`color/chip/background/disabled\` | #E6E6E6 | #E6E6E6 |
| Borde, Disabled | \`color/chip/border/disabled\` | #B1B1B1 | #B1B1B1 |
| Texto, Disabled | \`color/chip/text/disabled\` | #6D6D6D | #FFFFFF |
| Cruz, Disabled | \`color/icon/subtle\` | #909090 | #909090 |

En Disabled, el chip completo tiene además una opacidad del 50 %.

Colores de los chips de estado, iguales en las dos marcas:

| Tipo | Fondo | Borde | Texto e íconos |
| --- | --- | --- | --- |
| Éxito, Advertencia, Info y Error | \`color/feedback/<tipo>/surface/default\` | \`color/feedback/<tipo>/border/default\` | \`color/feedback/<tipo>/text/default\` y \`.../icon/default\` |
| Neutral | \`color/surface/subtle\` | \`color/border/default\` | \`color/text/secondary/default\` y \`color/icon/default\` |

Las pautas indican para los chips de estado borde de 2 px y radio de 8 px; el set de Figma tiene 1 px y extremos redondeados. El componente sigue a Figma. Ver chip-design-qa.md.
`;

export const chipImplementation = `
## Uso rápido

Importá \`DsChipComponent\` desde \`@dgsiaf/ui\`.

Filtro que se puede quitar:

\`\`\`html
<ds-chip label="Ejercicio 2026" (removed)="quitarFiltro()"></ds-chip>
\`\`\`

Estado, por ejemplo en una fila de tabla:

\`\`\`html
<ds-chip type="success" label="Ingresado"></ds-chip>
\`\`\`

Con un ícono inicial propio, en lugar del ícono por defecto de Figma:

\`\`\`html
<ds-chip label="Ejercicio 2026" [showLeadingIcon]="true">
  <svg dsChipLeadingIcon width="100%" height="100%" fill="currentColor" viewBox="0 0 24 24">...</svg>
</ds-chip>
\`\`\`

## API

La columna **Origen** indica si la propiedad sale del diseño o la agregó el desarrollo.

| Propiedad | Tipo y valores | Inicial | Para qué sirve | Origen |
| --- | --- | ---: | --- | --- |
| \`label\` | \`string\` | \`Label\` | Texto del chip. | Figma: Label |
| \`type\` | \`default \\| success \\| warning \\| info \\| error \\| neutral\` | \`default\` | Filtro o tipo de estado. | Figma: type |
| \`size\` | \`sm \\| md\` | \`sm\` | Tamaño. | Figma: size |
| \`disabled\` | \`boolean\` | \`false\` | Deshabilita el filtro y su cruz. No tiene efecto en los chips de estado. | Figma: state disabled |
| \`state\` | \`default \\| hover \\| disabled\` | \`default\` | Solo demostrativo: permite revisar estados en Storybook. | Figma: state |
| \`showLeadingIcon\` | \`boolean\` | \`false\` | Muestra el ícono inicial. | Figma: Show leading icon |
| \`showTrailingIcon\` | \`boolean \\| null\` | \`null\` | Muestra la cruz. Sin indicar, aparece en filtro y no en los chips de estado. | Figma: Show trailing icon; valor inicial según las pautas |
| \`removeLabel\` | \`string\` | vacío | Nombre accesible de la cruz. Vacío: "Quitar" y el texto del chip. | Agregado, por accesibilidad |

| Evento | Emite | Cuándo |
| --- | --- | --- |
| \`removed\` | \`MouseEvent\` | Cuando la persona activa la cruz, con el mouse o el teclado. |

| Contenido proyectado | Dónde aparece |
| --- | --- |
| \`[dsChipLeadingIcon]\` | Reemplaza el ícono inicial. Requiere \`showLeadingIcon\`. |

## Qué resuelve la aplicación

- **Quitar el filtro:** el chip avisa con \`removed\`, pero no se oculta solo.
- **El foco después de quitar:** al desaparecer el chip, la pantalla tiene que llevar el foco a un lugar lógico. En un selector con chips, las pautas piden que vuelva al selector.
- **Qué tipo corresponde a cada estado** del negocio.
- **El contador "+N"** cuando no entran todos los chips.

## Accesibilidad

- La cruz es un botón nativo: responde a Tab, Enter y barra espaciadora, con anillo de foco visible. Figma no define el foco; se reutiliza el anillo del botón.
- Se anuncia como "Quitar" seguido del texto del chip, como indican las pautas.
- El ícono se ve de 14 o 18 px, pero su área de clic es de 24 px.
- El significado no depende solo del color: el texto tiene que nombrar el estado.
- El ícono inicial es decorativo y no se anuncia.
- El texto habilitado supera 4,5:1 de contraste en las dos marcas y en todos los tipos.
`;

export const chipScope = `
## Qué no cubre

- **Chip clickeable completo o seleccionable:** la única acción es la cruz. Figma y las pautas no definen otra.
- **Chips dentro de un selector:** el rol \`option\` y el contador "+N" que piden las pautas corresponden al futuro componente Select.
- **Textos largos:** Figma no los define. Si el chip no entra en su contenedor, el texto se corta con puntos suspensivos.
- **Hover, foco o deshabilitado en chips de estado:** Figma no los define.

## Fuentes y revisión

- Pautas Sistema de Diseño Aplicaciones SIAF (Figma Slides): diapositiva 41, Chips (filtro); 59, Chips de Estado; y 37, Multiselect con checkbox.
- Figma Sistema de Diseño DGSIAF, página 11. Chips, conjunto 59198:289.
- Revisión contra Figma: chip-design-qa.md.
`;
