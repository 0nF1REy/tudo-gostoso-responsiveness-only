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
  readonly MENU_ITEMS_TOP: {icon: string, label: string}[] =  [
    {icon: 'coconut.png', label: 'RECEITAS DE VERÃO'},
    {icon: 'brasil.png', label: 'BRASIL EM FESTA'},
    {icon: 'pascoa.png', label: 'EMPREENDA NA PÁSCOA'},
    {icon: 'breads.png', label: 'VAI DAR PÃO'},
    {icon: 'tempero.png', label: 'VAMOS TEMPERAR?'},
    {icon: 'churrasco.png', label: 'CHURRASCO'},
    {icon: 'air-fryer.png', label: 'RECEITAS NA AIR FRYER'}
  ];

  readonly MENU_ITEMS_SUB: string[] = [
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
