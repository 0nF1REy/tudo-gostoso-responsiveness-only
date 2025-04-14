import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconsModule } from '../../../../icons.module';
import { TgHighlightCarouselComponent } from '../../../../../app/components/tg-highlight-carousel/tg-highlight-carousel.component';
import { TgFeaturedRecipesComponent } from '../../../../../app/components/tg-featured-recipes/tg-featured-recipes.component';
import { TgBannerAdvertisementComponent } from '../../../../../app/components/tg-banner-advertisement/tg-banner-advertisement.component';

@Component({
  selector: 'app-content',
  standalone: true,
  imports: [
    CommonModule,
    IconsModule,
    TgHighlightCarouselComponent,
    TgFeaturedRecipesComponent,
    TgBannerAdvertisementComponent,
  ],
  templateUrl: './content.component.html',
  styleUrls: ['./content.component.css'],
})
export class ContentComponent {
  // ==================================
  // Receitas em Alta (cards verticais)
  // ==================================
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

  // ================
  // Últimas notícias
  // ================
  ultimasNoticias = [
    {
      titulo:
        'Pão de Páscoa chileno: uma receita tradicional da Semana Santa para compartilhar com a família',
      descricao:
        'O pão de Páscoa é a estrela das mesas chilenas na época da Páscoa e tem tudo para se tornar uma das suas receitas preferidas.',
      imagem: '../../../../../assets/images/noticia-01.jpg',
      data: new Date(2025, 3, 6),
    },
    {
      titulo:
        'A indústria está adicionando proteína ao café, iogurte e até mesmo no pão: mas será que esses produtos são realmente benéficos para a saúde?',
      descricao:
        'O mercado de alimentos proteicos está crescendo rapidamente e eles querem fazer você acreditar que quanto mais proteína melhor.',
      imagem: '../../../../../assets/images/noticia-02.jpg',
      data: new Date(2025, 3, 6),
    },
    {
      titulo:
        '“Encontramos a mesma coisa sob seus sapatos”: esse é um dos erros mais graves que cometemos na cozinha, segundo um microbiologista',
      descricao:
        'O que você faz com sua sacola de compras quando chega em casa? Se a resposta for colocá-la diretamente na mesa, saiba que está cometendo um erro grave.',
      imagem: '../../../../../assets/images/noticia-03.jpg',
      data: new Date(2025, 3, 6),
    },
    {
      titulo:
        'Esses são os melhores truques de jardineiros para evitar a queda prematura das folhas em suas plantas',
      descricao: 'A queda prematura das folhas pode ser evitada com uma série de cuidados.',
      imagem: '../../../../../assets/images/noticia-04.jpg',
      data: new Date(2025, 3, 6),
    },
    {
      titulo: 'Pouca gente sabe, mas esse hábito comum te faz comer mais fast-food, segundo estudo',
      descricao: 'Estudo aborda como a falta de tempo afeta a qualidade da nossa alimentação.',
      imagem: '../../../../../assets/images/noticia-05.jpg',
      data: new Date(2025, 3, 6),
    },
  ];
}
