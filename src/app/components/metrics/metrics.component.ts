import { Component, ElementRef, AfterViewInit, OnDestroy } from '@angular/core';
import { MEES_CLIENTS, PORTFOLIO_PROJECTS } from '../projects/project-data';

@Component({
  selector: 'app-metrics',
  templateUrl: './metrics.component.html',
  styleUrls: ['./metrics.component.scss']
})
export class MetricsComponent implements AfterViewInit, OnDestroy {
  metrics = [
    { value: 0, target: 5, label: 'Years of Experience', color: 'blue' },
    { value: 0, target: PORTFOLIO_PROJECTS.length, label: 'Featured Projects', color: 'indigo' },
    { value: 0, target: MEES_CLIENTS.length, label: 'MeeS Enterprise Clients', color: 'purple' },
    { value: 0, target: 2, label: 'Companies Worked With', color: 'cyan' }
  ];
  private observer?: IntersectionObserver;
  private animationFrame?: number;

  constructor(private el: ElementRef) {}

  ngAfterViewInit(): void {
    if (typeof IntersectionObserver === 'undefined' ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // Defer the update until after the initial Angular change-detection pass.
      this.animationFrame = window.requestAnimationFrame(() => this.showTotals());
      return;
    }
    this.observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        this.observer?.disconnect();
        this.animateCounters();
      }
    }, { threshold: 0.15 });
    this.observer.observe(this.el.nativeElement);
  }

  private showTotals(): void {
    this.metrics.forEach(metric => metric.value = metric.target);
  }

  private animateCounters(): void {
    let start: number | undefined;
    const duration = 1400;
    const step = (time: number) => {
      if (start === undefined) start = time;
      const progress = Math.min((time - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      this.metrics.forEach(metric => metric.value = Math.floor(metric.target * eased));
      if (progress < 1) this.animationFrame = window.requestAnimationFrame(step);
      else this.showTotals();
    };
    this.animationFrame = window.requestAnimationFrame(step);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    if (this.animationFrame !== undefined) window.cancelAnimationFrame(this.animationFrame);
  }
}
