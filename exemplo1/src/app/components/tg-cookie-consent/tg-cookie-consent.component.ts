import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tg-cookie-consent',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tg-cookie-consent.component.html',
  styleUrls: ['./tg-cookie-consent.component.css'],
})

export class TgCookieConsentComponent implements OnInit {
  cookieAceito = false;

  ngOnInit(): void {
    const cookieFlag = localStorage.getItem('cookieAceito');
    this.cookieAceito = cookieFlag === 'true';
  }

  aceitarCookies(): void {
    this.cookieAceito = true;
    localStorage.setItem('cookieAceito', 'true');
  }
}
