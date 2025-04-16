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
    { icon: 'coconut.png', label: 'Receitas de verão' },
    { icon: 'brasil.png', label: 'Brasil em festa' },
    { icon: 'pascoa.png', label: 'Empreenda na páscoa' },
    { icon: 'breads.png', label: 'Vai dar pão' },
    { icon: 'tempero.png', label: 'Vamos temperar?' },
    { icon: 'churrasco.png', label: 'Churrasco' },
    { icon: 'air-fryer.png', label: 'Receitas na air fryer' },
  ];

  readonly MENU_ITEMS_SUB: { id: string; icon: string; label: string }[] = [
    { id: 'almoco-pascoa', icon: 'almoco-pascoa.jpg', label: 'Almoço de páscoa' },
    { id: 'canais-especiais', icon: 'canais-especiais.png', label: 'Canais especiais' },
    { id: 'noticias', icon: 'noticias.png', label: 'Notícias' },
    { id: 'bolos-tortas', icon: 'bolos-tortas.png', label: 'Bolos e tortas' },
    { id: 'carne', icon: 'carne.png', label: 'Carnes' },
    { id: 'aves', icon: 'aves.png', label: 'Aves' },
    { id: 'peixes', icon: 'peixes.png', label: 'Peixes e frutos do mar' },
    { id: 'saladas-molhos', icon: 'saladas-molhos.png', label: 'Saladas e molhos' },
    { id: 'sopas', icon: 'sopas.png', label: 'Sopas' },
    { id: 'massas', icon: 'massas.png', label: 'Massas' },
    { id: 'bebidas', icon: 'bebidas.png', label: 'Bebidas' },
    { id: 'doces-sobremesas', icon: 'doces-sobremesas.png', label: 'Doces e sobremesas' },
    { id: 'lanches', icon: 'lanches.png', label: 'Lanches' },
    { id: 'alimentacao-saudavel', icon: 'alimentacao-saudavel.png', label: 'Alimentação saudável' },
    { id: 'todas-receitas', icon: 'todas-receitas.png', label: 'Todas as receitas' },
  ];
}
