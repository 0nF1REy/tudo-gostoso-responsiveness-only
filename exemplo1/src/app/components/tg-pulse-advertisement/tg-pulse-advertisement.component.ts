import { Component, OnDestroy, AfterViewInit, ElementRef, Renderer2 } from '@angular/core';
import { CommonModule } from '@angular/common';
import { takeUntil } from 'rxjs/operators';
import { fromEvent, Subject } from 'rxjs';

@Component({
  selector: 'tg-pulse-advertisement',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tg-pulse-advertisement.component.html',
  styleUrl: './tg-pulse-advertisement.component.css',
})
export class TgPulseAdvertisementComponent implements OnDestroy, AfterViewInit {
  private destroy$ = new Subject<void>();

  constructor(
    private renderer: Renderer2,
    private elementRef: ElementRef,
  ) {}

  ngAfterViewInit(): void {
    const closeBtn = this.elementRef.nativeElement.querySelector('#closePulse');
    const pulseAd = this.elementRef.nativeElement.querySelector('#pulseAd');

    if (closeBtn && pulseAd) {
      fromEvent<MouseEvent>(closeBtn, 'click')
        .pipe(takeUntil(this.destroy$))
        .subscribe((event: MouseEvent) => {
          event.preventDefault();
          this.renderer.setStyle(pulseAd, 'display', 'none');
        });
    } else {
      console.warn('Elementos "closePulse" ou "pulseAd" não encontrados no DOM.');
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
