import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { LearnModeOverlayComponent } from './learn-mode-overlay/learn-mode-overlay.component';

@NgModule({
  declarations: [
    LearnModeOverlayComponent,
  ],
  imports: [
    CommonModule,
    FontAwesomeModule,
  ],
  exports: [
    LearnModeOverlayComponent,
  ]
})
export class LearnModeModule { }
