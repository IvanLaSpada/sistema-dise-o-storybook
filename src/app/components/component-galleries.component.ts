import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { ButtonSize, CardContent, ChipSize, ChipState, ChipType, DsChipComponent, DsCardComponent, ButtonState, ButtonVariant, CheckboxState, DsButtonComponent, DsCheckboxComponent, DsInputComponent, DsToggleComponent, InputContent, InputSize, InputState, InputVariant, ToggleVariant } from '@dgsiaf/ui';

@Component({
  selector: 'ds-button-gallery',
  standalone: true,
  imports: [CommonModule, DsButtonComponent],
  template: `
    <div class="ds-button-gallery">
      <div class="ds-button-gallery__item" *ngFor="let item of items">
        <p class="ds-button-gallery__caption">{{ variantLabel(item.variant) }} · {{ item.size }} · {{ stateLabel(item.state) }}</p>
        <ds-button [variant]="item.variant" [size]="item.size" [state]="item.state" [disabled]="item.state === 'disabled'" [iconOnly]="iconOnly" [label]="iconOnly ? 'Acción de ejemplo' : 'Label'"></ds-button>
      </div>
    </div>
  `,
  styleUrls: ['../../../ds-button.css'],
})
export class ButtonGalleryComponent {
  @Input() iconOnly = false;
  readonly variants: ButtonVariant[] = ['primary', 'secondary', 'tertiary', 'link', 'danger'];
  readonly sizes: ButtonSize[] = ['S', 'M', 'L', 'XL'];
  readonly states: ButtonState[] = ['default', 'hover', 'disabled'];

  get items(): Array<{ variant: ButtonVariant; size: ButtonSize; state: ButtonState }> {
    return this.variants.flatMap(variant => this.sizes.flatMap(size => this.states.map(state => ({ variant, size, state }))));
  }

  variantLabel(variant: ButtonVariant): string {
    return ({ primary: 'Primario', secondary: 'Secundario', tertiary: 'Terciario', link: 'Link', danger: 'Peligro' })[variant];
  }

  stateLabel(state: ButtonState): string {
    return ({ default: 'Default', hover: 'Hover', disabled: 'Disabled' })[state];
  }
}

@Component({
  selector: 'ds-input-gallery',
  standalone: true,
  imports: [CommonModule, DsInputComponent],
  template: `
    <div class="ds-input-gallery">
      <div class="ds-input-gallery__item" *ngFor="let example of examples">
        <p class="ds-input-gallery__caption">{{ sizeLabel(example.size) }} · {{ variantLabel(example.variant) }} · {{ stateLabel(example.state) }} · {{ contentLabel(example.content) }}</p>
        <ds-input
          [size]="example.size"
          [variant]="example.variant"
          [state]="example.state"
          [content]="example.content"
          label="Label"
          placeholder="Placeholder"
          [value]="example.content === 'input' ? 'Input' : ''"
          [showSupportingText]="false"
        ></ds-input>
      </div>
    </div>
  `,
  styleUrls: ['../../../ds-input.css'],
})
export class InputGalleryComponent {
  readonly examples: Array<{ size: InputSize; variant: InputVariant; state: InputState; content: InputContent }> = [];

  constructor() {
    for (const size of ['S', 'M', 'L', 'XL'] as InputSize[]) {
      for (const variant of ['outlined', 'filled'] as InputVariant[]) {
        for (const state of ['default', 'focused', 'error', 'disabled'] as InputState[]) {
          for (const content of ['placeholder', 'label', 'input'] as InputContent[]) {
            this.examples.push({ size, variant, state, content });
          }
        }
      }
    }
  }

  sizeLabel(size: InputSize): string { return size; }
  variantLabel(variant: InputVariant): string { return variant === 'filled' ? 'Relleno' : 'Delineado'; }
  stateLabel(state: InputState): string { return ({ default: 'Default', focused: 'Enfocado', error: 'Error', disabled: 'Deshabilitado' })[state]; }
  contentLabel(content: InputContent): string { return ({ placeholder: 'Placeholder', label: 'Label', input: 'Input' })[content]; }
}

type CheckboxType = 'unselected' | 'selected' | 'indeterminate';

@Component({
  selector: 'ds-checkbox-gallery',
  standalone: true,
  imports: [CommonModule, DsCheckboxComponent],
  template: `
    <div class="ds-checkbox-gallery">
      <div class="ds-checkbox-gallery__item" *ngFor="let item of items">
        <p class="ds-checkbox-gallery__caption">{{ typeLabel(item.type) }} · {{ stateLabel(item.state) }}</p>
        <ds-checkbox
          [checked]="item.type === 'selected'"
          [indeterminate]="item.type === 'indeterminate'"
          [state]="item.state"
          [label]="withLabel ? 'Label' : ''"
          [ariaLabel]="'Casilla de ejemplo: ' + typeLabel(item.type) + ', ' + stateLabel(item.state)"
        ></ds-checkbox>
      </div>
    </div>
  `,
  styles: [`
    .ds-checkbox-gallery { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(160px, 100%), 1fr)); gap: 24px 32px; max-width: 720px; padding: 16px 0; font-family: var(--font-family-base); }
    .ds-checkbox-gallery__item { min-width: 0; }
    .ds-checkbox-gallery__caption { margin: 0 0 8px; font-size: 12px; line-height: 18px; color: #464646; }
  `],
})
export class CheckboxGalleryComponent {
  @Input() withLabel = false;
  readonly types: CheckboxType[] = ['unselected', 'selected', 'indeterminate'];
  readonly states: CheckboxState[] = ['default', 'hover', 'disabled'];

  get items(): Array<{ type: CheckboxType; state: CheckboxState }> {
    return this.states.flatMap(state => this.types.map(type => ({ type, state })));
  }

  typeLabel(type: CheckboxType): string { return ({ unselected: 'Sin seleccionar', selected: 'Seleccionado', indeterminate: 'Indeterminado' })[type]; }
  stateLabel(state: CheckboxState): string { return ({ default: 'Enabled', hover: 'Hover', disabled: 'Disabled' })[state]; }
}

@Component({
  selector: 'ds-toggle-gallery',
  standalone: true,
  imports: [CommonModule, DsToggleComponent],
  template: `
    <div class="ds-toggle-gallery">
      <div class="ds-toggle-gallery__item" *ngFor="let item of items">
        <p class="ds-toggle-gallery__caption">{{ variantLabel(item.variant) }} · {{ valueLabel(item.checked) }} · {{ stateLabel(item.disabled) }}</p>
        <ds-toggle
          [variant]="item.variant"
          [checked]="item.checked"
          [disabled]="item.disabled"
          [label]="withLabel ? 'Label' : ''"
          [ariaLabel]="'Interruptor de ejemplo: ' + variantLabel(item.variant) + ', ' + valueLabel(item.checked) + ', ' + stateLabel(item.disabled)"
        ></ds-toggle>
      </div>
    </div>
  `,
  styles: [`
    .ds-toggle-gallery { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(160px, 100%), 1fr)); gap: 24px 32px; max-width: 720px; padding: 16px 0; font-family: var(--font-family-base); }
    .ds-toggle-gallery__item { min-width: 0; }
    .ds-toggle-gallery__caption { margin: 0 0 8px; font-size: 12px; line-height: 18px; color: #464646; }
  `],
})
export class ToggleGalleryComponent {
  @Input() withLabel = false;
  readonly variants: ToggleVariant[] = ['primary', 'secondary'];

  get items(): Array<{ variant: ToggleVariant; checked: boolean; disabled: boolean }> {
    return [false, true].flatMap(disabled => this.variants.flatMap(variant => [true, false].map(checked => ({ variant, checked, disabled }))));
  }

  variantLabel(variant: ToggleVariant): string { return variant === 'primary' ? 'Primary' : 'Secondary'; }
  valueLabel(checked: boolean): string { return checked ? 'On' : 'Off'; }
  stateLabel(disabled: boolean): string { return disabled ? 'Disabled' : 'Enabled'; }
}

/**
 * Alerta de muestra para Storybook. Reproduce la alerta Info de Figma (página 18) solo como
 * demostración: la librería todavía no tiene un componente Alerta y la aplicación aporta la suya.
 */
@Component({
  selector: 'ds-card-sample-alert',
  standalone: true,
  template: `
    <div class="ds-card-sample-alert" role="status">
      <span class="ds-card-sample-alert__icon" aria-hidden="true" style="mask: url(info.svg) center / contain no-repeat; -webkit-mask: url(info.svg) center / contain no-repeat"></span>
      <span>{{ text }}</span>
    </div>
  `,
  styles: [`
    .ds-card-sample-alert { box-sizing: border-box; display: flex; align-items: center; gap: 12px; padding: 15px; border: 1px solid var(--ds-token-color-feedback-info-border-default); border-radius: 6px; background: var(--ds-token-color-feedback-info-surface-default); color: var(--ds-token-color-feedback-info-text-default); font: 14px/20px var(--font-family-base); }
    .ds-card-sample-alert__icon { flex: 0 0 16px; width: 16px; height: 16px; background: var(--ds-token-color-feedback-info-icon-default); }
  `],
})
export class CardSampleAlertComponent {
  @Input() text = '';
}

@Component({
  selector: 'ds-card-gallery',
  standalone: true,
  imports: [CommonModule, DsCardComponent, CardSampleAlertComponent],
  template: `
    <div class="ds-card-gallery">
      <div class="ds-card-gallery__item" *ngFor="let item of items">
        <p class="ds-card-gallery__caption">{{ item.caption }}</p>
        <ds-card
          [content]="item.content"
          title="Header"
          description="Qorem ipsum dolor sit amet, consectetur adipiscing elit."
          imageSrc="card-media-placeholder.svg"
          buttonLabel="Label"
          subtitle="Subtítulo"
          secondaryDescription="Morem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis."
          [showDragIcon]="item.drag"
        >
          <ds-card-sample-alert dsCardAlert text="A simple content alert—check it out!"></ds-card-sample-alert>
        </ds-card>
      </div>
    </div>
  `,
  styles: [`
    .ds-card-gallery { display: flex; flex-wrap: wrap; align-items: flex-start; gap: 24px; font-family: var(--font-family-base); }
    .ds-card-gallery__caption { margin: 0 0 8px; font-size: 12px; line-height: 18px; color: #2b2b2b; }
  `],
})
export class CardGalleryComponent {
  readonly items: Array<{ content: CardContent; drag: boolean; caption: string }> = [
    { content: 'complete', drag: false, caption: 'Contenido = Completo' },
    { content: 'compact', drag: false, caption: 'Contenido = Compacto' },
    { content: 'minimal', drag: false, caption: 'Contenido = Mínimo' },
    { content: 'minimal', drag: true, caption: 'Mínimo · Icon Drag Drop' },
  ];
}

@Component({
  selector: 'ds-chip-gallery',
  standalone: true,
  imports: [CommonModule, DsChipComponent],
  template: `
    <div class="ds-chip-gallery">
      <div class="ds-chip-gallery__item" *ngFor="let item of items">
        <p class="ds-chip-gallery__caption">{{ typeLabel(item.type) }} · {{ stateLabel(item.state) }} · {{ item.size }}</p>
        <ds-chip label="Label" [type]="item.type" [state]="item.state" [size]="item.size" [showTrailingIcon]="true"></ds-chip>
      </div>
    </div>
  `,
  styles: [`
    .ds-chip-gallery { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(160px, 100%), 1fr)); gap: 24px 32px; max-width: 760px; padding: 16px 0; font-family: var(--font-family-base); }
    .ds-chip-gallery__item { min-width: 0; }
    .ds-chip-gallery__caption { margin: 0 0 8px; font-size: 12px; line-height: 18px; color: #464646; }
  `],
})
export class ChipGalleryComponent {
  readonly items: Array<{ type: ChipType; state: ChipState; size: ChipSize }> = [
    ...(['default', 'hover', 'disabled'] as ChipState[]).map(state => ({ type: 'default' as ChipType, state })),
    ...(['success', 'warning', 'info', 'error', 'neutral'] as ChipType[]).map(type => ({ type, state: 'default' as ChipState })),
  ].flatMap(item => (['sm', 'md'] as ChipSize[]).map(size => ({ ...item, size })));

  typeLabel(type: ChipType): string { return ({ default: 'Filtro', success: 'Éxito', warning: 'Advertencia', info: 'Info', error: 'Error', neutral: 'Neutral' })[type]; }
  stateLabel(state: ChipState): string { return ({ default: 'Enabled', hover: 'Hover', disabled: 'Disabled' })[state]; }
}
