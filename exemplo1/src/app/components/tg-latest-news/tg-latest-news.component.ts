import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'tg-latest-news',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tg-latest-news.component.html',
  styleUrl: './tg-latest-news.component.css',
})
export class TgLatestNewsComponent {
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
