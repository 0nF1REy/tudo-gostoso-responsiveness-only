import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'tg-header-top',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tg-header-top.component.html',
  styleUrl: './tg-header-top.component.css',
})
export class TgHeaderTopComponent {
  readonly PATH: string = 'assets/icons/';

  readonly MENU_ITEMS_TOP: { icon: string; label: string }[] = [
    { icon: 'coconut.png', label: 'RECEITAS DE VERÃO' },
    { icon: 'brasil.png', label: 'BRASIL EM FESTA' },
    { icon: 'pascoa.png', label: 'EMPREENDA NA PÁSCOA' },
    { icon: 'breads.png', label: 'VAI DAR PÃO' },
    { icon: 'tempero.png', label: 'VAMOS TEMPERAR?' },
    { icon: 'churrasco.png', label: 'CHURRASCO' },
    { icon: 'air-fryer.png', label: 'RECEITAS NA AIR FRYER' },
  ];

  readonly MENU_ITEMS_SUB: { icon: string; label: string }[] = [
    { icon: 'canais-especiais.png', label: 'CANAIS ESPECIAIS' },
    { icon: 'noticias.png', label: 'NOTÍCIAS' },
    { icon: 'bolos-tortas.png', label: 'BOLOS E TORTAS' },
    { icon: 'carne.png', label: 'CARNES' },
    { icon: 'aves.png', label: 'AVES' },
    { icon: 'peixes.png', label: 'PEIXES E FRUTOS DO MAR' },
    { icon: 'saladas-molhos.png', label: 'SALADAS E MOLHOS' },
    { icon: 'sopas.png', label: 'SOPAS' },
    { icon: 'massas.png', label: 'MASSAS' },
    { icon: 'bebidas.png', label: 'BEBIDAS' },
    { icon: 'doces-sobremesas.png', label: 'DOCES E SOBREMESAS' },
    { icon: 'lanches.png', label: 'LANCHES' },
    { icon: 'alimentacao-saudavel.png', label: 'ALIMENTAÇÃO SAUDÁVEL' },
    { icon: 'todas-receitas.png', label: 'TODAS AS RECEITAS' },
  ];
}
