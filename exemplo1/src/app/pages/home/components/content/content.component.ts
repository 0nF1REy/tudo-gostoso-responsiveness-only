import { Component, AfterViewInit } from '@angular/core';
import Glider from 'glider-js';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-content',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './content.component.html',
  styleUrls: ['./content.component.css'],
})
export class ContentComponent implements AfterViewInit {
  carrosselReceitas = [
    {
      titulo: 'Receitas de páscoa',
      imagem: '../../../../../assets/images/banner-pascoa.jpeg',
      icone: '../../../../../assets/icons/icone-pascoa.png',
    },
    {
      titulo: 'hellmann´s é tudo de bom',
      imagem: '../../../../../assets/images/banner-hellman.png',
      icone: '../../../../../assets/icons/icone-hellmann.png',
    },
    {
      titulo: 'Empreenda na páscoa',
      imagem: '../../../../../assets/images/banner-pascoa-02.jpg',
      icone: '../../../../../assets/icons/icone-pascoa-02.png',
    },
  ];

  receitas = [
    {
      titulo: 'O truque para fazer a parmegiana perfeita: depois que aprendi essa receita, nunca mais fiz de outro jeito',
      imagem: '../../../../../assets/images/parmegiana.jpg',
      autor: 'Alan Ryan',
      avatar: '../../../../../assets/images/alan-ryan.jpg',
      link: '/receitas/pascoa',
      data: 'Em 31/03/2025 às 18h37',
    },
    {
      titulo: 'hellmann´s é tudo de bom',
      imagem: '../../../../../assets/images/banner-hellman.png',
      autor: 'Carlos Souza',
      avatar: 'https://i.pravatar.cc/60',
      link: '/receitas/hellmanns',
      data: '31/03/2025 às 18h37',
    },
  ];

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
}
