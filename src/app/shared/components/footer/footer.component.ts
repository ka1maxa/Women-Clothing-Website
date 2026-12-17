import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  readonly columns = [
    {
      title: 'About Modimal',
      links: ['Collection', 'Sustainability', 'Privacy Policy', 'Support System', 'Terms & Condition', 'Copyright Notice'],
    },
    {
      title: 'Help & Support',
      links: ['Orders & Shipping', 'Returns & Refunds', 'FAQs', 'Contact Us'],
    },
    {
      title: 'Join Up',
      links: ['Modimal Club', 'Careers', 'Visit Us'],
    },
  ];
}