import { componentWrapperDecorator, moduleMetadata } from '@storybook/angular';
import type { Meta, StoryObj } from '@storybook/angular';
import { fn } from 'storybook/test';
import { CardGalleryComponent, CardSampleAlertComponent } from './component-galleries.component';
import { DsCardComponent } from '@dgsiaf/ui';

const SAMPLE_IMAGE = 'card-media-placeholder.svg';

const meta: Meta<DsCardComponent> = {
  title: 'Componentes/Card',
  component: DsCardComponent,
  decorators: [
    moduleMetadata({ imports: [CardSampleAlertComponent] }),
    componentWrapperDecorator((story) => `<div style="background:#B9BAB5;padding:24px;display:inline-block">${story}</div>`),
  ],
  parameters: {
    docs: {
      description: {
        component: 'Tarjeta basada en el set Card de Figma DGSIAF (página 10). Agrupa imagen, título, descripción y una acción, con tres densidades de contenido. El fondo gris de los ejemplos es el del lienzo de Figma: la tarjeta es blanca y no tiene borde.',
      },
      source: {
        code: `<ds-card
  content="complete"
  title="Comprobantes"
  description="Generá y consultá tus comprobantes."
  imageSrc="assets/comprobantes.png"
  imageAlt=""
  buttonLabel="Ingresar"
  subtitle="Requisitos"
  secondaryDescription="Necesitás clave fiscal nivel 3."
  (buttonClick)="ingresar()"
>
  <div dsCardAlert><!-- alerta de la aplicación --></div>
</ds-card>`,
      },
    },
  },
  args: {
    content: 'complete',
    title: 'Header',
    headingLevel: 3,
    description: 'Qorem ipsum dolor sit amet, consectetur adipiscing elit.',
    showImage: true,
    imageSrc: SAMPLE_IMAGE,
    imageAlt: '',
    showButton: true,
    buttonLabel: 'Label',
    buttonVariant: 'primary',
    buttonDisabled: false,
    showSecondarySection: true,
    subtitle: 'Subtítulo',
    secondaryDescription: 'Morem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis.',
    showDragIcon: false,
    buttonClick: fn(),
  },
  argTypes: {
    content: { name: 'Contenido', description: 'Completo: todos los bloques. Compacto: imagen, textos y botón. Mínimo: textos y botón, sin imagen.', control: 'select', options: ['complete', 'compact', 'minimal'] },
    title: { name: 'Título principal', description: 'Título de la tarjeta. Se anuncia como encabezado.', control: 'text' },
    headingLevel: { name: 'Nivel de encabezado', description: 'Nivel para lectores de pantalla (2 a 6), según la jerarquía de la página. No cambia el aspecto.', control: 'select', options: [2, 3, 4, 5, 6] },
    description: { name: 'Descripción', control: 'text' },
    showImage: { name: 'Imagen', description: 'Muestra la imagen superior. No aplica en Mínimo.', control: 'boolean' },
    imageSrc: { name: 'Dirección de la imagen', description: 'La aporta la aplicación. En Storybook se usa una imagen de muestra.', control: 'text' },
    imageAlt: { name: 'Texto alternativo', description: 'Describe la imagen. Vacío solo si es decorativa.', control: 'text' },
    showButton: { name: 'Botón', control: 'boolean' },
    buttonLabel: { name: 'Texto del botón', control: 'text' },
    buttonVariant: { name: 'Estilo de botón', description: 'Cualquier estilo del set de Botones (en Figma, cambio de instancia).', control: 'select', options: ['primary', 'secondary', 'tertiary', 'link', 'danger'] },
    buttonDisabled: { name: 'Botón deshabilitado', control: 'boolean' },
    showSecondarySection: { name: 'Sección secundaria', description: 'Subtítulo y texto adicional. Solo en Completo.', control: 'boolean' },
    subtitle: { name: 'Subtítulo', control: 'text' },
    secondaryDescription: { name: 'Descripción secundaria', control: 'text' },
    showDragIcon: { name: 'Ícono arrastrar', description: 'Solo en Mínimo. Es visual: el arrastre lo resuelve la aplicación.', control: 'boolean' },
    buttonClick: { name: 'Al activar el botón', description: 'Emite el evento del clic cuando la persona activa el botón.', control: false },
  },
  render: (args) => ({
    props: args,
    template: `<ds-card
      [content]="content" [title]="title" [headingLevel]="headingLevel" [description]="description"
      [showImage]="showImage" [imageSrc]="imageSrc" [imageAlt]="imageAlt"
      [showButton]="showButton" [buttonLabel]="buttonLabel" [buttonVariant]="buttonVariant" [buttonDisabled]="buttonDisabled"
      [showSecondarySection]="showSecondarySection" [subtitle]="subtitle" [secondaryDescription]="secondaryDescription"
      [showDragIcon]="showDragIcon" (buttonClick)="buttonClick($event)">
      <ds-card-sample-alert dsCardAlert text="A simple content alert—check it out!"></ds-card-sample-alert>
    </ds-card>`,
  }),
};

export default meta;
type Story = StoryObj<DsCardComponent>;

export const Playground: Story = { name: 'Probar componente' };
export const Completo: Story = { args: { content: 'complete' } };
export const Compacto: Story = { args: { content: 'compact' } };
export const Minimo: Story = { name: 'Mínimo', args: { content: 'minimal' } };
export const MinimoConArrastrar: Story = { name: 'Mínimo con ícono arrastrar', args: { content: 'minimal', showDragIcon: true } };
export const SinBoton: Story = { name: 'Sin botón', args: { content: 'compact', showButton: false } };
export const BotonSecundario: Story = { name: 'Botón secundario', args: { content: 'compact', buttonVariant: 'secondary' } };

export const TodasLasVariantes = {
  name: 'Todas las variantes',
  decorators: [moduleMetadata({ imports: [CardGalleryComponent] })],
  render: () => ({ template: '<ds-card-gallery></ds-card-gallery>' }),
  parameters: { controls: { disable: true }, docs: { source: { code: '<ds-card [content]="content" title="Header" description="..." buttonLabel="Label"></ds-card>' } } },
};
