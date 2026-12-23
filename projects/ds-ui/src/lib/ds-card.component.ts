import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DsButtonComponent } from './ds-button.component';
import type { ButtonVariant } from './ds-button.component';

export type CardContent = 'complete' | 'compact' | 'minimal';
export type CardHeadingLevel = 2 | 3 | 4 | 5 | 6;

const CONTENT_NAME: Record<CardContent, string> = {
  complete: 'Completo',
  compact: 'Compacto',
  minimal: 'Mínimo',
};

/**
 * Card del sistema de diseño SIAF (Figma, página 10. Cards, conjunto 58907:323).
 * Agrupa imagen, título, descripción y una acción. La propiedad `content` reproduce las tres
 * densidades de Figma (Completo, Compacto, Mínimo). La aplicación entrega los textos, la imagen
 * y, en la variante Completo, la alerta (como contenido proyectado con el atributo `dsCardAlert`).
 */
@Component({
  selector: 'ds-card',
  standalone: true,
  imports: [CommonModule, DsButtonComponent],
  template: `
    <article class="ds-card" [attr.data-content]="contentName" [attr.aria-labelledby]="titleId">
      <div class="ds-card__header">
        <img
          *ngIf="hasImage"
          class="ds-card__media"
          [src]="imageSrc"
          [attr.alt]="imageAlt"
        />
        <span *ngIf="hasDragIcon" class="ds-card__drag" aria-hidden="true"></span>
        <div class="ds-card__text">
          <div class="ds-card__title" role="heading" [attr.aria-level]="headingLevel" [id]="titleId">{{ title }}</div>
          <p *ngIf="description" class="ds-card__description">{{ description }}</p>
        </div>
      </div>

      <ds-button
        *ngIf="showButton"
        class="ds-card__action"
        [variant]="buttonVariant"
        size="XL"
        [label]="buttonLabel"
        [showIcon]="false"
        [disabled]="buttonDisabled"
        [fullWidth]="true"
        (clicked)="buttonClick.emit($event)"
      ></ds-button>

      <div *ngIf="hasSecondarySection" class="ds-card__secondary">
        <p *ngIf="subtitle" class="ds-card__subtitle">{{ subtitle }}</p>
        <p *ngIf="secondaryDescription" class="ds-card__secondary-description">{{ secondaryDescription }}</p>
      </div>

      <div *ngIf="content === 'complete'" class="ds-card__alert">
        <ng-content select="[dsCardAlert]"></ng-content>
      </div>
    </article>
  `,
  styleUrls: ['./ds-card.css'],
})
export class DsCardComponent {
  /** Densidad de contenido de Figma: `complete` (Completo), `compact` (Compacto) o `minimal` (Mínimo). */
  @Input() content: CardContent = 'complete';
  /** Título principal de la tarjeta. Se anuncia como encabezado. */
  @Input() title = 'Header';
  /** Nivel del encabezado para lectores de pantalla (2 a 6). Elegilo según la jerarquía de la página. */
  @Input() headingLevel: CardHeadingLevel = 3;
  /** Texto debajo del título. */
  @Input() description = '';
  /** Muestra la imagen superior (Completo y Compacto; Mínimo no tiene imagen). */
  @Input() showImage = true;
  /** Dirección de la imagen. La aporta la aplicación. Si está vacía, no se muestra imagen. */
  @Input() imageSrc = '';
  /** Texto alternativo de la imagen. Dejalo vacío solo si la imagen es decorativa. */
  @Input() imageAlt = '';
  /** Muestra el botón de acción. */
  @Input() showButton = true;
  /** Texto del botón de acción. */
  @Input() buttonLabel = 'Label';
  /** Estilo del botón, entre las variantes de Botones. */
  @Input() buttonVariant: ButtonVariant = 'primary';
  /** Deshabilita el botón de acción. */
  @Input() buttonDisabled = false;
  /** Muestra la sección secundaria (solo en Completo). */
  @Input() showSecondarySection = true;
  /** Subtítulo de la sección secundaria. */
  @Input() subtitle = '';
  /** Texto de la sección secundaria. */
  @Input() secondaryDescription = '';
  /** Muestra el ícono de arrastrar a la izquierda (solo en Mínimo). Es visual: el arrastre lo resuelve la aplicación. */
  @Input() showDragIcon = false;

  /** Se emite cuando la persona activa el botón de la tarjeta. */
  @Output() readonly buttonClick = new EventEmitter<MouseEvent>();

  private static nextId = 0;
  readonly titleId = `ds-card-title-${++DsCardComponent.nextId}`;

  get contentName(): string {
    return CONTENT_NAME[this.content] ?? CONTENT_NAME.complete;
  }

  get hasImage(): boolean {
    return this.content !== 'minimal' && this.showImage && !!this.imageSrc;
  }

  get hasDragIcon(): boolean {
    return this.content === 'minimal' && this.showDragIcon;
  }

  get hasSecondarySection(): boolean {
    return this.content === 'complete' && this.showSecondarySection && !!(this.subtitle || this.secondaryDescription);
  }
}
