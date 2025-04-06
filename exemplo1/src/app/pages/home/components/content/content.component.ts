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
  // Carrossel principal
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

  // Cards de receitas destacadas
  receitas = [
    {
      titulo: 'O truque para fazer a parmegiana perfeita: depois que aprendi essa receita, nunca mais fiz de outro jeito',
      imagem: '../../../../../assets/images/parmegiana.jpg',
      autor: 'Morgan Lane',
      avatar: 'https://i.pravatar.cc/296',
      link: '/receitas/pascoa',
      data: 'Em 31/03/2025 às 18h37',
    },
    {
      titulo: 'Essa é a melhor sobremesa com apenas 2 ingredientes para comer doce sem sair da dieta: receita sem adição de açúcar e sem creme de leite',
      imagem: '../../../../../assets/images/sobremesa.png',
      autor: 'Jordan Lee',
      avatar: 'https://i.pravatar.cc/297',
      link: '/receitas/hellmanns',
      data: 'Em 31/03/2025 às 17h08',
    },
  ];

  // Receitas em Alta (cards verticais)
  receitasEmAlta = [
    {
      titulo: 'Yakissoba',
      imagem: '../../../../../assets/images/yakisoba.jpeg',
      curtidas: 68032,
      autor: 'Casey Monroe',
      avatar: 'https://i.pravatar.cc/298',
    },
    {
      titulo: 'Massa para crepe',
      imagem: '../../../../../assets/images/massa-para-crepe.jpg',
      curtidas: 38964,
      autor: 'Riley Quinn',
      avatar: 'https://i.pravatar.cc/299',
    },
    {
      titulo: 'Macarrão ao forno com bacon e mussarela',
      imagem: '../../../../../assets/images/macarrao-bacon-mussarela.jpg',
      curtidas: 59314,
      autor: 'Avery Brooks',
      avatar: 'https://i.pravatar.cc/300',
    }
  ];  

  ngAfterViewInit(): void {
     // Inicialização do Glider (carrossel)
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
