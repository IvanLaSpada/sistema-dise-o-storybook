import { moduleMetadata } from '@storybook/angular';
import type { Meta, StoryObj } from '@storybook/angular';
import { fn } from 'storybook/test';
import { ChipGalleryComponent } from './component-galleries.component';
import { DsChipComponent } from '@dgsiaf/ui';

const meta: Meta<DsChipComponent> = {
  title: 'Componentes/Chip',
  component: DsChipComponent,
  parameters: {
    docs: {
      description: {
        component: 'Etiqueta compacta basada en el set Chip de Figma DGSIAF (página 11). Tiene dos usos: filtro activo que se puede quitar, o estado de un elemento, solo informativo.',
      },
      source: {
        code: `<ds-chip label="Ejercicio 2026" (removed)="quitarFiltro()"></ds-chip>
<ds-chip type="success" label="Ingresado"></ds-chip>`,
      },
    },
  },
  args: {
    label: 'Label', type: 'default', size: 'sm', disabled: false, state: 'default',
    showLeadingIcon: false, showTrailingIcon: null, removeLabel: '',
    removed: fn(),
  },
  argTypes: {
    label: { name: 'Texto', control: 'text' },
    type: { name: 'Tipo', description: 'default es el chip de filtro; los demás son chips de estado.', control: 'select', options: ['default', 'success', 'warning', 'info', 'error', 'neutral'] },
    size: { name: 'Tamaño', description: 'sm: 26 px de alto. md: 32 px de alto.', control: 'select', options: ['sm', 'md'] },
    disabled: { name: 'Deshabilitado', description: 'Solo en el chip de filtro. Bloquea la cruz.', control: 'boolean' },
    state: { name: 'Estado visual', description: 'Para revisar Hover o Disabled en Storybook; en la aplicación el hover lo produce el mouse. Solo en el chip de filtro.', control: 'select', options: ['default', 'hover', 'disabled'] },
    showLeadingIcon: { name: 'Mostrar ícono inicial', control: 'boolean' },
    showTrailingIcon: { name: 'Mostrar cruz', description: 'Sin indicar: aparece en filtro y no en los chips de estado, como piden las pautas.', control: 'select', options: [null, true, false], labels: { null: 'Según el tipo', true: 'Sí', false: 'No' } as never },
    removeLabel: { name: 'Nombre accesible de la cruz', description: 'Si está vacío, se usa "Quitar" y el texto del chip.', control: 'text' },
    removed: { name: 'Al quitar', description: 'Se emite cuando la persona activa la cruz. La aplicación quita el filtro.', control: false },
  },
};

export default meta;
type Story = StoryObj<DsChipComponent>;

export const Playground: Story = { name: 'Probar componente' };
export const Filtro: Story = {};
export const FiltroHover: Story = { name: 'Filtro · Hover', args: { state: 'hover' } };
export const FiltroDeshabilitado: Story = { name: 'Filtro · Deshabilitado', args: { disabled: true } };
export const Exito: Story = { name: 'Estado · Éxito', args: { type: 'success' } };
export const Advertencia: Story = { name: 'Estado · Advertencia', args: { type: 'warning' } };
export const Info: Story = { name: 'Estado · Info', args: { type: 'info' } };
export const Error: Story = { name: 'Estado · Error', args: { type: 'error' } };
export const Neutral: Story = { name: 'Estado · Neutral', args: { type: 'neutral' } };
export const Mediano: Story = { name: 'Tamaño md', args: { size: 'md' } };
export const ConIconoInicial: Story = { name: 'Con ícono inicial', args: { showLeadingIcon: true } };

export const TodasLasVariantes = {
  name: 'Todas las variantes',
  decorators: [moduleMetadata({ imports: [ChipGalleryComponent] })],
  render: () => ({ template: '<ds-chip-gallery></ds-chip-gallery>' }),
  parameters: { controls: { disable: true }, docs: { source: { code: '<ds-chip [type]="type" [state]="state" [size]="size" label="Label" [showTrailingIcon]="true"></ds-chip>' } } },
};

export const MarcaErecauda = {
  name: 'Marca erecauda',
  decorators: [moduleMetadata({ imports: [ChipGalleryComponent] })],
  render: () => ({ template: '<div data-ds-theme="erecauda"><ds-chip-gallery></ds-chip-gallery></div>' }),
  parameters: { controls: { disable: true }, docs: { source: { code: '<div data-ds-theme="erecauda">\n  <ds-chip label="Label"></ds-chip>\n</div>' } } },
};
