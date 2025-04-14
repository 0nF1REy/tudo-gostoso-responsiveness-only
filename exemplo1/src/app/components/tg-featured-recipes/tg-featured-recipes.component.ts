import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'tg-featured-recipes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tg-featured-recipes.component.html',
  styleUrl: './tg-featured-recipes.component.css',
})
export class TgFeaturedRecipesComponent {
  receitas = [
    {
      titulo:
        'O truque para fazer a parmegiana perfeita: depois que aprendi essa receita, nunca mais fiz de outro jeito',
      imagem: '../../../../../assets/images/parmegiana.jpg',
      autor: 'Morgan Lane',
      avatar: 'https://i.pravatar.cc/296',
      link: '/receitas/pascoa',
      data: 'Em 31/03/2025 às 18h37',
    },
    {
      titulo:
        'Essa é a melhor sobremesa com apenas 2 ingredientes para comer doce sem sair da dieta: receita sem adição de açúcar e sem creme de leite',
      imagem: '../../../../../assets/images/sobremesa.png',
      autor: 'Jordan Lee',
      avatar: 'https://i.pravatar.cc/297',
      link: '/receitas/hellmanns',
      data: 'Em 31/03/2025 às 17h08',
    },
  ];
}
