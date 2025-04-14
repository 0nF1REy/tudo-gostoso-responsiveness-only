import { CommonModule } from '@angular/common';
import { Component, AfterViewInit } from '@angular/core';
import Glider from 'glider-js';
import { IconsModule } from '../../icons.module';

@Component({
  selector: 'tg-highlight-carousel',
  standalone: true,
  imports: [CommonModule, IconsModule],
  templateUrl: './tg-highlight-carousel.component.html',
  styleUrl: './tg-highlight-carousel.component.css',
})
export class TgHighlightCarouselComponent implements AfterViewInit {
  ngAfterViewInit(): void {
    setTimeout(() => {
      new Glider(document.querySelector('.glider'), {
        slidesToShow: 3,
        slidesToScroll: 1,
        draggable: true,
        arrows: {
          prev: '.glider-prev',
          next: '.glider-next',
        },
      });
    });
  }

  carrosselReceitas = [
    {
      titulo: 'Receitas de páscoa',
      imagem: '../../../../../assets/images/recipe-banner-01.jpeg',
      icone: '../../../../../assets/icons/icone-pascoa.png',
    },
    {
      titulo: 'Hellmann´s é tudo de bom',
      imagem: '../../../../../assets/images/recipe-banner-02.png',
      icone: '../../../../../assets/icons/icone-hellmann.png',
    },
    {
      titulo: 'Empreenda na páscoa',
      imagem: '../../../../../assets/images/recipe-banner-03.jpg',
      icone: '../../../../../assets/icons/icone-pascoa-02.png',
    },
    {
      titulo: 'Dia de peixe',
      imagem: '../../../../../assets/images/recipe-banner-04.jpg',
      icone: '../../../../../assets/icons/logo-copacol.png',
    },
    {
      titulo: 'Vai dar pão',
      imagem: '../../../../../assets/images/recipe-banner-05.png',
      icone: '../../../../../assets/icons/logo-fleischmann.png',
    },
    {
      titulo: 'Vamos temperar?',
      imagem: '../../../../../assets/images/recipe-banner-06.jpg',
      icone: '../../../../../assets/icons/logo-kitano.png',
    },
    {
      titulo: 'Bacalhau da noruega',
      imagem: '../../../../../assets/images/recipe-banner-07.jpg',
      icone: '../../../../../assets/icons/logo-primi-bac.png',
    },
    {
      titulo: 'Churrasco',
      imagem: '../../../../../assets/images/recipe-banner-08.jpeg',
      icone: '../../../../../assets/icons/logo-churrasco.png',
    },
    {
      titulo: 'Receitas na air fryer',
      imagem: '../../../../../assets/images/recipe-banner-09.jpg',
      icone: '../../../../../assets/icons/logo-air-fryer.png',
    },
    {
      titulo: 'Brasil em festa',
      imagem: '../../../../../assets/images/recipe-banner-10.png',
      icone: '../../../../../assets/icons/logo-br.jpeg',
    },
  ];
}
