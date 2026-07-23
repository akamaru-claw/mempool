import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface LearnModeStep {
  id: string;
  title: string;
  text: string;
  target: string;
}

export const LEARN_MODE_STEPS: LearnModeStep[] = [
  {
    id: 'latest-block',
    title: 'Aktueller Block',
    text: 'Hier siehst du den zuletzt von den Minern erstellten Block mit seiner Höhe (Blocknummer) und dem Zeitstempel. Jeder Block bestätigt alle darin enthaltenen Transaktionen und verknüpft sie dauerhaft mit der Blockchain.',
    target: 'bitcoin-block-latest'
  },
  {
    id: 'mempool',
    title: 'Mempool',
    text: 'Der Mempool ist der "Warteraum" für noch unbestätigte Transaktionen. Die Anzahl und Größe zeigt, wie viele Zahlungen gerade darauf warten, in einen Block aufgenommen zu werden.',
    target: 'mempool-info-unconfirmed'
  },
  {
    id: 'fees',
    title: 'Gebühren',
    text: 'Weil Platz in einem Block begrenzt ist, bieten Nutzer Gebühren an, um Miner zur schnelleren Bestätigung zu motivieren. Niedrig/Mittel/Hoch zeigt, wie schnell deine Transaktion wahrscheinlich bestätigt wird.',
    target: 'fees-box'
  },
  {
    id: 'next-blocks',
    title: 'Nächste Blöcke',
    text: 'Diese Visualisierung zeigt, aus welchen Transaktionen die nächsten Blöcke zusammengesetzt werden könnten. Miner wählen üblicherweise die Transaktionen mit den höchsten Gebühren zuerst aus.',
    target: 'mempool-block-0'
  }
];

@Injectable({
  providedIn: 'root'
})
export class LearnModeService {
  private active$ = new BehaviorSubject<boolean>(false);
  private stepIndex$ = new BehaviorSubject<number>(0);

  isActive(): Observable<boolean> {
    return this.active$.asObservable();
  }

  get active() {
    return this.active$.value;
  }

  getStepIndex(): Observable<number> {
    return this.stepIndex$.asObservable();
  }

  get currentStepIndex() {
    return this.stepIndex$.value;
  }

  start(): void {
    this.stepIndex$.next(0);
    this.active$.next(true);
  }

  stop(): void {
    this.active$.next(false);
  }

  next(): void {
    if (this.stepIndex$.value < LEARN_MODE_STEPS.length - 1) {
      this.stepIndex$.next(this.stepIndex$.value + 1);
    }
  }

  previous(): void {
    if (this.stepIndex$.value > 0) {
      this.stepIndex$.next(this.stepIndex$.value - 1);
    }
  }

  getSteps(): LearnModeStep[] {
    return LEARN_MODE_STEPS;
  }
}
