import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

export type ToggleVariant = 'primary' | 'secondary';

let nextToggleId = 0;

const STYLE_BY_VARIANT: Record<ToggleVariant, string> = {
  primary: 'Primary',
  secondary: 'Secondary',
};

/**
 * Toggle del sistema de diseño SIAF (Figma, página 09. Toggle).
 * Interruptor para configuraciones binarias con efecto inmediato. Usa un `<button role="switch">` nativo:
 * teclado (Tab, Espacio y Enter), foco y lectores de pantalla funcionan sin código extra.
 * La aplicación conserva el valor; el componente solo emite `checkedChange`.
 */
@Component({
  selector: 'ds-toggle',
  standalone: true,
  imports: [CommonModule],
  template: `
    <label
      class="ds-toggle"
      [attr.data-style]="styleName"
      [attr.data-value]="checked ? 'On' : 'Off'"
      [attr.data-state]="disabled ? 'Disabled' : 'Enabled'"
      [class.ds-toggle--with-label]="!!label"
    >
      <button
        class="ds-toggle__control"
        type="button"
        role="switch"
        [id]="inputId"
        [attr.name]="name"
        [attr.aria-checked]="checked"
        [attr.aria-label]="label ? null : ariaLabel"
        [disabled]="disabled"
        (click)="handleClick()"
      >
        <span class="ds-toggle__thumb" aria-hidden="true"></span>
      </button>
      <span *ngIf="label" class="ds-toggle__label">{{ label }}</span>
    </label>
  `,
  styleUrls: ['./ds-toggle.css'],
})
export class DsToggleComponent {
  /** Texto visible asociado al interruptor. Opcional; si no se muestra, usar `ariaLabel`. */
  @Input() label = '';
  /** Nombre accesible cuando no hay texto visible. */
  @Input() ariaLabel: string | null = null;
  /** Define la jerarquía visual: `primary` para el interruptor principal, `secondary` para ajustes menos destacados o agrupados. */
  @Input() variant: ToggleVariant = 'primary';
  /** Indica si la opción está activada (Value=On en Figma). */
  @Input() checked = false;
  /** Deshabilita la interacción real. */
  @Input() disabled = false;
  /** Nombre del campo cuando se usa dentro de un formulario. */
  @Input() name: string | null = null;
  /** Emite el nuevo valor de `checked` cuando la persona activa o desactiva el interruptor. */
  @Output() readonly checkedChange = new EventEmitter<boolean>();

  readonly inputId = `ds-toggle-${++nextToggleId}`;

  get styleName(): string {
    return STYLE_BY_VARIANT[this.variant] ?? STYLE_BY_VARIANT.primary;
  }

  handleClick(): void {
    if (this.disabled) return;
    this.checked = !this.checked;
    this.checkedChange.emit(this.checked);
  }
}
