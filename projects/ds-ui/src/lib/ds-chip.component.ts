import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

export type ChipType = 'default' | 'success' | 'warning' | 'info' | 'error' | 'neutral';
export type ChipSize = 'sm' | 'md';
export type ChipState = 'default' | 'hover' | 'disabled';

/**
 * Chip del sistema de diseño SIAF (Figma, página 11. Chips, conjunto 59198:289).
 * `type="default"` es el chip de filtro: muestra un filtro activo que se puede quitar.
 * Los demás tipos son chips de estado: solo informan, y su color se elige por significado.
 * El componente no se oculta solo: emite `removed` y la aplicación quita el filtro.
 */
@Component({
  selector: 'ds-chip',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span class="ds-chip" [attr.data-type]="type" [attr.data-size]="size" [attr.data-state]="stateName">
      <span *ngIf="showLeadingIcon" class="ds-chip__icon" aria-hidden="true">
        <ng-content select="[dsChipLeadingIcon]"><span class="ds-chip__glyph ds-chip__glyph--leading"></span></ng-content>
      </span>
      <span class="ds-chip__label">{{ label }}</span>
      <button
        *ngIf="hasTrailingIcon"
        class="ds-chip__remove"
        type="button"
        [disabled]="isDisabled"
        [attr.aria-label]="removeLabel || 'Quitar ' + label"
        (click)="removed.emit($event)"
      >
        <span class="ds-chip__glyph ds-chip__glyph--close" aria-hidden="true"></span>
      </button>
    </span>
  `,
  styleUrls: ['./ds-chip.css'],
})
export class DsChipComponent {
  /** Texto del chip. */
  @Input() label = 'Label';
  /** `default` es el chip de filtro; `success`, `warning`, `info`, `error` y `neutral` son chips de estado. */
  @Input() type: ChipType = 'default';
  /** Tamaño de Figma: `sm` (26 px de alto) o `md` (32 px de alto). */
  @Input() size: ChipSize = 'sm';
  /** Deshabilita el chip de filtro y su cruz. Figma no define este estado para los chips de estado, donde no tiene efecto. */
  @Input() disabled = false;
  /** Presentación visual para revisar estados en Storybook. En la aplicación el hover lo produce el mouse. */
  @Input() state: ChipState = 'default';
  /** Muestra un ícono decorativo al inicio. Se reemplaza proyectando un elemento con el atributo `dsChipLeadingIcon`. */
  @Input() showLeadingIcon = false;
  /** Muestra la cruz para quitar. Si no se indica, aparece en los chips de filtro y no en los de estado, como piden las pautas. */
  @Input() showTrailingIcon: boolean | null = null;
  /** Nombre accesible de la cruz. Si está vacío, se usa "Quitar" seguido del texto del chip. */
  @Input() removeLabel = '';

  /** Se emite cuando la persona activa la cruz. La aplicación decide qué quitar. */
  @Output() readonly removed = new EventEmitter<MouseEvent>();

  get hasTrailingIcon(): boolean {
    return this.showTrailingIcon ?? this.type === 'default';
  }

  get isDisabled(): boolean {
    return this.type === 'default' && (this.disabled || this.state === 'disabled');
  }

  get stateName(): string {
    if (this.isDisabled) return 'disabled';
    return this.type === 'default' && this.state === 'hover' ? 'hover' : 'enabled';
  }
}
