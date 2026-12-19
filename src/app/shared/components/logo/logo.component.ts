import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-logo',
  imports: [RouterLink],
  template: `<a routerLink="/shop" class="logo">modimal<small>women clothing</small></a>`,
  styles: `
    .logo {
      display: flex;
      flex-direction: column;
      width: fit-content;
      font-size: 28px;
      font-weight: 700;
      letter-spacing: 4px;
      line-height: 1;
    }

    small {
      font-size: 9px;
      font-weight: 400;
      letter-spacing: 1px;
      margin-top: 4px;
    }
  `,
})
export class LogoComponent {}