import { Component, OnInit, OnDestroy, HostListener } from '@angular/core';
import { LearnModeService, LearnModeStep, LEARN_MODE_STEPS } from '../learn-mode.service';
import { Subscription } from 'rxjs';
import { StateService } from '@app/services/state.service';
import { faGraduationCap, faTimes, faArrowLeft, faArrowRight } from '@fortawesome/free-solid-svg-icons';

interface TooltipPosition {
  left?: string;
  right?: string;
  top?: string;
  bottom?: string;
  transform?: string;
}

@Component({
  selector: 'app-learn-mode-overlay',
  templateUrl: './learn-mode-overlay.component.html',
  styleUrls: ['./learn-mode-overlay.component.scss'],
  standalone: false,
})
export class LearnModeOverlayComponent implements OnInit, OnDestroy {
  steps = LEARN_MODE_STEPS;
  stepIndex = 0;
  active = false;
  tooltip: TooltipPosition = { top: '1rem', left: '1rem' };
  targetRect: DOMRect | null = null;
  targetFound = false;
  targetId: string | null = null;

  icons = { faGraduationCap, faTimes, faArrowLeft, faArrowRight };

  private subs: Subscription = new Subscription();

  constructor(
    public learnMode: LearnModeService,
    public stateService: StateService,
  ) {}

  ngOnInit(): void {
    this.subs.add(this.learnMode.isActive().subscribe((active) => {
      this.active = active;
      if (active) {
        setTimeout(() => this.refreshTarget(), 50);
      }
    }));
    this.subs.add(this.learnMode.getStepIndex().subscribe((index) => {
      if (this.stepIndex !== index) {
        this.stepIndex = index;
        if (this.active) {
          setTimeout(() => this.refreshTarget(), 50);
        }
      }
    }));
    this.subs.add(this.stateService.mempoolBlocks$.subscribe(() => {
      if (this.active) {
        this.refreshTarget();
      }
    }));
  }

  @HostListener('window:resize')
  onResize(): void {
    if (this.active) {
      this.refreshTarget();
    }
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  get currentStep(): LearnModeStep {
    return this.steps[this.stepIndex];
  }

  next(): void {
    this.learnMode.next();
  }

  previous(): void {
    this.learnMode.previous();
  }

  close(): void {
    this.learnMode.stop();
  }

  refreshTarget(): void {
    this.targetId = this.currentStep.target;
    let element: HTMLElement | null = null;
    if (this.targetId === 'bitcoin-block-latest') {
      element = document.querySelector('.bitcoin-block.mined-block');
    } else if (this.targetId === 'mempool-info-unconfirmed') {
      element = document.querySelector('.mempool-info-data .item:nth-child(2)');
    } else if (this.targetId === 'fees-box') {
      element = document.querySelector('app-fees-box');
    } else if (this.targetId === 'mempool-block-0') {
      element = document.getElementById('mempool-block-0');
    }
    this.targetFound = !!element;
    if (element) {
      this.targetRect = element.getBoundingClientRect();
      this.positionTooltip(element);
    } else {
      this.targetRect = null;
      this.tooltip = { top: '50%', left: '50%', transform: 'translate(-50%, -50%)' };
    }
  }

  positionTooltip(target: HTMLElement): void {
    const rect = target.getBoundingClientRect();
    const gap = 16;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const cardWidth = Math.min(360, vw - 32);
    let left = rect.left + rect.width / 2 - cardWidth / 2;
    let top = rect.bottom + gap;
    if (left < gap) {
      left = gap;
    }
    if (left + cardWidth > vw - gap) {
      left = vw - gap - cardWidth;
    }
    if (top + 260 > vh - gap) {
      top = rect.top - gap - 220;
    }
    if (top < gap) {
      top = gap;
    }
    this.tooltip = {
      left: `${left}px`,
      top: `${top}px`,
    };
  }
}
