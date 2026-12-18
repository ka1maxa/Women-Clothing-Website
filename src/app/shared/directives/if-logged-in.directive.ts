import { Directive, TemplateRef, ViewContainerRef, effect, inject } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';

@Directive({ selector: '[appIfLoggedIn]' })
export class IfLoggedInDirective {
  private template = inject(TemplateRef);
  private container = inject(ViewContainerRef);
  private auth = inject(AuthService);
  private shown = false;

  constructor() {
    effect(() => {
      const loggedIn = this.auth.isLoggedIn();

      if (loggedIn && !this.shown) {
        this.container.createEmbeddedView(this.template);
        this.shown = true;
      } else if (!loggedIn && this.shown) {
        this.container.clear();
        this.shown = false;
      }
    });
  }
}