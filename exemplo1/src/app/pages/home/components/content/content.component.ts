import { Component, AfterViewInit } from '@angular/core';
import Glider from 'glider-js';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-content',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './content.component.html',
  styleUrls: ['./content.component.css']
})
export class ContentComponent implements AfterViewInit {

  receitas = [
    { titulo: 'Receita 1', imagem: '../../../../../assets/images/banner.png' },
    { titulo: 'Receita 2', imagem: '../../../../../assets/images/banner.png' },
    { titulo: 'Receita 3', imagem: '../../../../../assets/images/banner.png' },
    { titulo: 'Receita 4', imagem: '../../../../../assets/images/banner.png' },
  ];

  ngAfterViewInit(): void {
    setTimeout(() => {
      new Glider(document.querySelector('.glider'), {
        slidesToShow: 3,
        slidesToScroll: 1,
        draggable: true,
        arrows: {
          prev: '.glider-prev',
          next: '.glider-next'
        }
      });
    });
  }
  
}
