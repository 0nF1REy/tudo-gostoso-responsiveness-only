import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'tg-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tg-footer.component.html',
  styleUrl: './tg-footer.component.css',
})
export class TgFooterComponent {
  readonly LOGO_SOCIAL_ITEMS: string[] = [
    'whatsapp',
    'instagram',
    'tiktok',
    'facebook',
    'pinterest',
    'youtube',
    'threads',
    'twitter-x',
  ];

  readonly LINK_ITEMS: string[] = [
    'Quem somos',
    'Política de privacidade',
    'Termos de uso',
    'Anuncie',
    'Contato',
  ];

  readonly LINK_MOBILE = [
    { label: 'Baixar para iOS', icon: 'assets/icons/apple-logo.png' },
    { label: 'Baixar para Android', icon: 'assets/icons/android-logo.png' },
  ];
}
