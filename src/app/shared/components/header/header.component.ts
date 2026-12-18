import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../../core/services/auth.service';
import { IfLoggedInDirective } from '../../directives/if-logged-in.directive';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, MatIconModule, IfLoggedInDirective],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  readonly auth = inject(AuthService);

  readonly links = [
    { label: 'Collection', path: '/shop' },
    { label: 'New In', path: '/shop' },
    { label: 'Modiweek', path: '/shop' },
    { label: 'Plus Size', path: '/shop' },
    { label: 'Sustainability', path: '/shop' },
  ];
}