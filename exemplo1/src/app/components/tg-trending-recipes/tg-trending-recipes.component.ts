import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'tg-trending-recipes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tg-trending-recipes.component.html',
  styleUrl: './tg-trending-recipes.component.css',
})
export class TgTrendingRecipesComponent {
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
    },
  ];
}
