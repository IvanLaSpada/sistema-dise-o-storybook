import { moduleMetadata } from '@storybook/angular';
import type { Meta, StoryObj } from '@storybook/angular';
import { fn } from 'storybook/test';
import { ToggleGalleryComponent } from './component-galleries.component';
import { DsToggleComponent } from '@dgsiaf/ui';

const meta: Meta<DsToggleComponent> = {
  title: 'Componentes/Toggle',
  component: DsToggleComponent,
  parameters: {
    docs: {
      description: {
        component: 'Interruptor basado en el set Toggle de Figma DGSIAF (página 09). Activa o desactiva una configuración con efecto inmediato. Probalo con el mouse y con Tab + Espacio.',
      },
      source: {
        code: `<ds-toggle
  label="Recibir notificaciones"
  [checked]="notificaciones"
  (checkedChange)="notificaciones = $event"
></ds-toggle>`,
      },
    },
  },
  args: {
    label: 'Label', ariaLabel: null, variant: 'primary', checked: true, disabled: false, name: null,
    checkedChange: fn(),
  },
  argTypes: {
    label: { name: 'Texto', description: 'Texto visible asociado al interruptor. Si se deja vacío, indicá ariaLabel.', control: 'text' },
    ariaLabel: { name: 'Nombre accesible', description: 'Nombre para lectores de pantalla cuando no hay texto visible.', control: 'text' },
    variant: { name: 'Estilo', description: 'Primary para el interruptor principal; Secondary para ajustes menos destacados o agrupados.', control: 'select', options: ['primary', 'secondary'] },
    checked: { name: 'Encendido', description: 'Valor On (true) u Off (false).', control: 'boolean' },
    disabled: { name: 'Deshabilitado', description: 'Muestra el valor actual y bloquea la interacción real.', control: 'boolean' },
    name: { description: 'Nombre del campo en un formulario.', control: 'text' },
    checkedChange: { name: 'Al cambiar el valor', description: 'Emite el nuevo valor (true o false) cuando la persona activa o desactiva el interruptor.', control: false },
  },
};

export default meta;
type Story = StoryObj<DsToggleComponent>;

export const Playground: Story = { name: 'Probar componente' };
export const Secundario: Story = { args: { variant: 'secondary' } };
export const Apagado: Story = { args: { checked: false } };
export const SinTexto: Story = { name: 'Sin texto visible', args: { label: '', ariaLabel: 'Recibir notificaciones' } };
export const Deshabilitado: Story = { args: { disabled: true, checked: true } };

export const TodasLasVariantes = {
  name: 'Todas las variantes',
  decorators: [moduleMetadata({ imports: [ToggleGalleryComponent] })],
  render: () => ({ template: '<ds-toggle-gallery></ds-toggle-gallery>' }),
  parameters: { controls: { disable: true }, docs: { source: { code: '<ds-toggle [variant]="variant" [checked]="checked" [disabled]="disabled" ariaLabel="Activar"></ds-toggle>' } } },
};
