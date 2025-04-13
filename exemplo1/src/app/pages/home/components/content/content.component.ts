import { Component, AfterViewInit, OnDestroy } from '@angular/core';
import Glider from 'glider-js';
import { CommonModule } from '@angular/common';
import { fromEvent, Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-content',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './content.component.html',
  styleUrls: ['./content.component.css'],
})
export class ContentComponent implements AfterViewInit, OnDestroy {
  private destroy$ = new Subject<void>();
  // ===================
  // Carrossel principal
  // ===================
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

  // =======
  // Anúncio
  // =======
  anuncioBacana = [
    {
      imagem: '../../../../../assets/images/banner-anuncio.png',
      alt: 'Banner de anúncio',
    },
  ];

  // ============================
  // Cards de receitas destacadas
  // ============================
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

    const closeBtn = document.getElementById('closePulse');
    const pulseAd = document.getElementById('pulseAd');

    if (closeBtn && pulseAd) {
      fromEvent(closeBtn, 'click')
        .pipe(takeUntil(this.destroy$))
        .subscribe((event) => {
          event.preventDefault();
          pulseAd.style.display = 'none';
        });
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
