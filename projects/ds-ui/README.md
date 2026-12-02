# Biblioteca Angular del Sistema de Diseño SIAF

Esta carpeta contiene los componentes que consume el código de las aplicaciones. Storybook importa los mismos componentes y muestra ejemplos; no es un segundo catálogo visual.

## Estado

Es una primera versión de trabajo. El nombre de paquete `@dgsiaf/ui`, la versión y el contrato público son provisionales hasta que desarrollo confirme el nombre, el registro privado y la compatibilidad esperada con Conta NG. No publicar ni integrar todavía.

## Componentes expuestos

- `DsButtonComponent` (`<ds-button>`): variantes, tamaños, estados, etiqueta, ícono y evento `clicked`.
- `DsInputComponent` (`<ds-input>`): variantes, tamaños, estados, contenido, ayuda, contador y evento `valueChange`.

Los componentes son standalone. Las aplicaciones Angular los importan desde `@dgsiaf/ui`; no necesitan Bootstrap. Los estilos se compilan junto con cada componente. Para activar los tokens de color, tipografía y otras propiedades, la aplicación también debe cargar `@dgsiaf/ui/styles/tokens.css`.

## Construir

Desde la raíz del repositorio:

```bash
npm run build-library
```

El paquete compilado queda en `dist/ds-ui`. Antes de distribuirlo habrá que acordar el número de versión, el registro (por ejemplo, Nexus) y los pasos de publicación con desarrollo.
