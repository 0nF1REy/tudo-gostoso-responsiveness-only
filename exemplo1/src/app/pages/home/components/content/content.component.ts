import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconsModule } from '../../../../icons.module';
import { TgHighlightCarouselComponent } from '../../../../../app/components/tg-highlight-carousel/tg-highlight-carousel.component';
import { TgFeaturedRecipesComponent } from '../../../../../app/components/tg-featured-recipes/tg-featured-recipes.component';
import { TgBannerAdvertisementComponent } from '../../../../../app/components/tg-banner-advertisement/tg-banner-advertisement.component';
import { TgTrendingRecipesComponent } from '../../../../../app/components/tg-trending-recipes/tg-trending-recipes.component';
import { TgLatestNewsComponent } from '../../../../../app/components/tg-latest-news/tg-latest-news.component';

@Component({
  selector: 'app-content',
  standalone: true,
  imports: [
    CommonModule,
    IconsModule,
    TgHighlightCarouselComponent,
    TgFeaturedRecipesComponent,
    TgBannerAdvertisementComponent,
    TgTrendingRecipesComponent,
    TgLatestNewsComponent,
  ],
  templateUrl: './content.component.html',
  styleUrls: ['./content.component.css'],
})
export class ContentComponent {}
