import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'tg-header-top',
  standalone: true,
  imports: [
    CommonModule
  ],
  templateUrl: './tg-header-top.component.html',
  styleUrl: './tg-header-top.component.css'
})

export class TgHeaderTopComponent {
  readonly MENU_ITEMS_TOP: string[] =  [
    'RECEITAS DE VERÃO',
    'BRASIL EM FESTA',
    'EMPREENDA NA PÁSCOA',
    'VAI DAR PÃO',
    'VAMOS TEMPERAR?',
    'CHURRASCO',
    'RECEITAS NA AIR FRYER'
  ];

  readonly MENU_ITEM_SUB: string[] = [
    'CANAIS ESPECIAIS',
    'NOTÍCIAS',
    'BOLOS E TORTAS',
    'CARNES',
    'AVES',
    'PEIXES E FRUTOS DO MAR',
    'SALADAS E MOLHOS',
    'SOPAS',
    'MASSAS',
    'BEBIDAS',
    'DOCES E SOBREMESAS',
    'LANCHES',
    'ALIMENTAÇÃO SAUDÁVEL',
    'TODAS AS RECEITAS'
  ];
}
