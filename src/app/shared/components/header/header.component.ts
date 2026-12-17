import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, MatIconModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  readonly links = [
    { label: 'Collection', path: '/shop' },
    { label: 'New In', path: '/shop' },
    { label: 'Modiweek', path: '/shop' },
    { label: 'Plus Size', path: '/shop' },
    { label: 'Sustainability', path: '/shop' },
  ];
}