import { Component, OnDestroy } from '@angular/core';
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

export class TgPulseAdvertisementComponent implements OnDestroy {
  private destroy$ = new Subject<void>();

  ngAfterViewInit(): void {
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
