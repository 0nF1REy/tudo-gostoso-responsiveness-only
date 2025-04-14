import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'tg-banner-advertisement',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tg-banner-advertisement.component.html',
  styleUrl: './tg-banner-advertisement.component.css'
})
export class TgBannerAdvertisementComponent {
  anuncioBacana = [
    {
      imagem: '../../../../../assets/images/banner-anuncio.png',
      alt: 'Banner de anúncio',
    },
  ];
}
