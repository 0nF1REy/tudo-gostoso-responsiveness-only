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
  receitas = [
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
    {
      titulo: 'Receitas de páscoa',
      imagem: '../../../../../assets/images/banner-pascoa.jpeg',
      icone: '../../../../../assets/icons/icone-pascoa.png',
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
