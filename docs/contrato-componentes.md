# Contrato público de los componentes Angular

**Versión de trabajo 1.** Este documento propone qué puede configurar una aplicación al consumir `@dgsiaf/ui`. El contrato evita que cada pantalla invente nombres o reglas distintas. UX define el comportamiento y el significado visual; desarrollo valida que los nombres y tipos encajen con Conta NG antes de publicar una versión estable.

## Compatibilidad y tema

- Angular: `^20.3.21` (20.3.21 o superior dentro de la versión mayor 20).
- Importación: `DsButtonComponent`, `DsInputComponent`, `DsCheckboxComponent`, `DsToggleComponent`, `DsCardComponent` y `DsChipComponent` desde `@dgsiaf/ui`.
- Estilos: cargar una vez `@dgsiaf/ui/styles/tokens.css` en la aplicación.
- Tema: los tokens se seleccionan en un contenedor con `data-ds-theme="cliente-rico"` o `data-ds-theme="erecauda"`. El tema cambia los valores semánticos; la aplicación no pasa un color a cada botón.

En esta primera versión, el atributo es `data-ds-theme`. El ejemplo de Mandala usa `data-brand`; antes de integrar con Conta NG hay que acordar si desarrollo adapta ese atributo o si estandarizamos el nombre en la librería.

## Botón: `<ds-button>`

| Propiedad | Tipo y valores | Inicial | Para qué sirve |
|---|---|---:|---|
| `variant` | `primary \| secondary \| tertiary \| link \| danger` | `primary` | Define la jerarquía o intención visual. No recibe un color hexadecimal. |
| `size` | `S \| M \| L \| XL` | `M` | Define el tamaño visual. |
| `type` | `button \| submit \| reset` | `button` | Define el comportamiento nativo dentro de un formulario. |
| `disabled` | `boolean` | `false` | Deshabilita la acción real y bloquea el clic. |
| `label` | `string` | `Label` | Texto alternativo si no se proyecta contenido; también nombra el botón cuando es solo ícono. |
| `showIcon` | `boolean` | `true` | Muestra el ícono decorativo de esta versión. |
| `iconOnly` | `boolean` | `false` | Muestra solo el ícono; requiere un `label` accesible. |
| `fullWidth` | `boolean` | `false` | Ocupa todo el ancho del contenedor. Se agregó para la Card; los botones existentes no cambian. |
| `state` | `default \| hover \| disabled` | `default` | Permite revisar estados en Storybook. En la aplicación, el hover se produce al pasar el mouse; para deshabilitar se recomienda `disabled`. |

El evento `clicked` emite el `MouseEvent` cuando se activa el botón. El contenido entre las etiquetas reemplaza el texto de `label`:

```html
<ds-button variant="primary" size="M" type="submit" (clicked)="guardar()">
  Guardar cambios
</ds-button>
```

`link` describe una apariencia. Para navegar a otra pantalla se debe usar un enlace con destino, no un botón que simule navegación.

## Campo de texto: `<ds-input>`

| Propiedad | Tipo y valores | Inicial | Para qué sirve |
|---|---|---:|---|
| `label` | `string` | `Label` | Etiqueta visible y asociada al control. |
| `variant` | `outlined \| filled` | `outlined` | Apariencia delineada o rellena. |
| `size` | `S \| M \| L \| XL` | `M` | Tamaño visual. |
| `value` | `string` | `''` | Valor editable del campo. |
| `placeholder` | `string` | `Placeholder` | Ejemplo o pista del formato esperado. |
| `content` | `placeholder \| label \| input` | `placeholder` | Presentación inicial de placeholder, etiqueta flotante o contenido. |
| `supportingText` | `string` | `Supporting text` | Ayuda breve; en error puede explicar cómo corregirlo. |
| `showSupportingText` | `boolean` | `true` | Muestra u oculta la ayuda. |
| `showCounter` | `boolean` | `false` | Muestra el contador de caracteres. |
| `maxLength` | `number` | `10` | Límite de caracteres cuando se muestra el contador. |
| `fullWidth` | `boolean` | `false` | Hace que el campo ocupe el ancho disponible. |
| `disabled` | `boolean` | `false` | Deshabilita la edición real. |
| `state` | `default \| focused \| error \| disabled` | `default` | Presentación visual. El formulario que usa el campo decide cuándo hay error y valida el dato. `focused` sirve para inspección; en la aplicación el foco real lo maneja el navegador. |

El evento `valueChange` emite el nuevo texto. Angular permite enlazar valor y evento como `[(value)]`:

```html
<ds-input
  label="CUIT"
  placeholder="Ingresá el CUIT"
  [(value)]="cuit"
  [showCounter]="true"
  [maxLength]="11"
  supportingText="Sin guiones"
></ds-input>
```

El componente todavía cubre campos de texto simples; no valida formatos ni reemplaza el formulario de Conta NG. El formulario conserva la validación, el envío y los mensajes de error.

## Casilla: `<ds-checkbox>`

| Propiedad | Tipo y valores | Inicial | Para qué sirve |
|---|---|---:|---|
| `label` | `string` | `''` | Texto visible asociado a la casilla. Opcional. |
| `ariaLabel` | `string \| null` | `null` | Nombre accesible cuando no hay texto visible. |
| `checked` | `boolean` | `false` | Indica si la opción está seleccionada. |
| `indeterminate` | `boolean` | `false` | Selección parcial; tiene prioridad visual sobre `checked`. |
| `disabled` | `boolean` | `false` | Deshabilita la interacción real. |
| `state` | `default \| hover \| disabled` | `default` | Permite revisar estados en Storybook. En la aplicación, el hover lo produce el mouse; para deshabilitar se recomienda `disabled`. |

El evento `checkedChange` emite el nuevo valor booleano. Al activar una casilla indeterminada, el componente pasa a seleccionada y emite `true`; recalcular el estado de un grupo es responsabilidad de la pantalla.

```html
<ds-checkbox label="Acepto los términos" [(checked)]="acepta"></ds-checkbox>
```

## Interruptor: `<ds-toggle>`

| Propiedad | Tipo y valores | Inicial | Para qué sirve |
|---|---|---:|---|
| `variant` | `primary \| secondary` | `primary` | Jerarquía visual: `primary` para el interruptor principal, `secondary` para ajustes menos destacados o agrupados. |
| `checked` | `boolean` | `false` | Indica si la opción está activada (Value=On en Figma). |
| `disabled` | `boolean` | `false` | Muestra el valor actual y deshabilita la interacción real. |
| `label` | `string` | `''` | Texto visible asociado al interruptor. Opcional. |
| `ariaLabel` | `string \| null` | `null` | Nombre accesible cuando no hay texto visible. |
| `name` | `string \| null` | `null` | Nombre del campo en un formulario. |

El evento `checkedChange` emite el nuevo valor booleano. El componente usa un botón nativo con rol `switch`; guardar la preferencia y aplicar su efecto es responsabilidad de la pantalla. Figma no define un estado Hover para el Toggle, por eso no hay propiedad `state`.

```html
<ds-toggle label="Recibir notificaciones" [(checked)]="notificaciones"></ds-toggle>
```

## Tarjeta: `<ds-card>`

| Propiedad | Tipo y valores | Inicial | Para qué sirve |
|---|---|---:|---|
| `content` | `complete \| compact \| minimal` | `complete` | Densidad de contenido de Figma: Completo, Compacto o Mínimo. |
| `title` | `string` | `Header` | Título principal; se anuncia como encabezado. |
| `headingLevel` | `2 \| 3 \| 4 \| 5 \| 6` | `3` | Nivel del encabezado según la jerarquía de la página. |
| `description` | `string` | `''` | Texto debajo del título. |
| `showImage`, `imageSrc`, `imageAlt` | `boolean`, `string`, `string` | `true`, `''`, `''` | Imagen superior (Completo y Compacto). La aplicación aporta la imagen y su texto alternativo. |
| `showButton`, `buttonLabel`, `buttonVariant`, `buttonDisabled` | `boolean`, `string`, variante de botón, `boolean` | `true`, `Label`, `primary`, `false` | Botón de acción, tamaño XL a todo el ancho. |
| `showSecondarySection`, `subtitle`, `secondaryDescription` | `boolean`, `string`, `string` | `true`, `''`, `''` | Sección secundaria (solo Completo). |
| `showDragIcon` | `boolean` | `false` | Ícono de arrastrar (solo Mínimo). Es visual: el arrastre lo implementa la pantalla. |

El evento `buttonClick` emite el `MouseEvent` del botón. La alerta de la variante Completo se proyecta con el atributo `dsCardAlert`; mientras no exista un componente Alerta en la librería, la aplicación aporta la suya.

```html
<ds-card content="compact" title="Comprobantes" description="Generá y consultá tus comprobantes."
  imageSrc="assets/comprobantes.png" imageAlt="" buttonLabel="Ingresar" (buttonClick)="ingresar()"></ds-card>
```

## Chip: `<ds-chip>`

| Propiedad | Tipo y valores | Inicial | Para qué sirve |
|---|---|---:|---|
| `label` | `string` | `Label` | Texto del chip. |
| `type` | `default \| success \| warning \| info \| error \| neutral` | `default` | `default` es el chip de filtro; los demás son chips de estado, solo informativos. |
| `size` | `sm \| md` | `sm` | Tamaño visual: 26 o 32 px de alto. |
| `disabled` | `boolean` | `false` | Deshabilita el chip de filtro y su cruz. No tiene efecto en los chips de estado. |
| `state` | `default \| hover \| disabled` | `default` | Permite revisar estados en Storybook. Para deshabilitar se recomienda `disabled`. |
| `showLeadingIcon` | `boolean` | `false` | Muestra un ícono decorativo inicial, reemplazable con el atributo `dsChipLeadingIcon`. |
| `showTrailingIcon` | `boolean \| null` | `null` | Muestra la cruz. Sin indicar, aparece en los chips de filtro y no en los de estado. |
| `removeLabel` | `string` | `''` | Nombre accesible de la cruz. Vacío: "Quitar" y el texto del chip. |

El evento `removed` emite el `MouseEvent` de la cruz. El chip no se oculta solo: quitar el filtro y reubicar el foco es responsabilidad de la pantalla.

```html
<ds-chip label="Ejercicio 2026" (removed)="quitarFiltro()"></ds-chip>
<ds-chip type="success" label="Ingresado"></ds-chip>
```

## Ejemplo con tema

```html
<main data-ds-theme="erecauda">
  <ds-button variant="primary">Guardar</ds-button>
  <ds-button variant="danger" (clicked)="eliminar()">Eliminar</ds-button>
  <ds-input label="CUIT" [(value)]="cuit"></ds-input>
</main>
```

## Puntos para cerrar con desarrollo

Antes de publicar la primera versión consumible, confirmar el nombre final del paquete, el alcance real del atributo de tema (`data-ds-theme` o `data-brand`), si se mantiene el estado de inspección en la API de producción y si el Input requiere `name`, `id`, tipos de dato adicionales o validación integrada. Los cambios incompatibles de nombres o valores requieren una nueva versión mayor una vez que otras aplicaciones empiecen a consumir el paquete.
