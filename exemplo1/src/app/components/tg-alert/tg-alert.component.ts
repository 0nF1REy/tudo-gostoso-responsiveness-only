import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'tg-alert',
  templateUrl: './tg-alert.component.html',
  styleUrls: ['./tg-alert.component.css'],
  standalone: true,
  imports: [CommonModule],
})
export class TgAlertComponent implements OnInit {
  notificacaoAtiva: boolean = false;
  notificacaoAlerta = [
    {
      imagem: '../../../../../assets/images/alert-icon-notification.png',
      alt: 'Notificação de Alerta',
    },
  ];

  ngOnInit(): void {
    let contadorRecarga = parseInt(localStorage.getItem('contador-recarga') || '0', 10);

    if (contadorRecarga % 3 === 0) {
      this.notificacaoAtiva = true;
    }

    contadorRecarga++;
    localStorage.setItem('contador-recarga', contadorRecarga.toString());
  }

  fecharNotificacao(resposta: boolean): void {
    this.notificacaoAtiva = false;
    localStorage.setItem('notificacao-fechada', 'true');
  }
}
