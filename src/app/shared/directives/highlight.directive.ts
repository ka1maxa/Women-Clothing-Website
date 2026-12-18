import { Directive, ElementRef, inject, input } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  host: {
    '(mouseenter)': 'on()',
    '(mouseleave)': 'off()',
  },
})
export class HighlightDirective {
  readonly appHighlight = input('');
  private el = inject<ElementRef<HTMLElement>>(ElementRef);

  on(): void {
    this.el.nativeElement.style.backgroundColor = this.appHighlight() || '#F0F2EF';
  }

  off(): void {
    this.el.nativeElement.style.backgroundColor = '';
  }
}