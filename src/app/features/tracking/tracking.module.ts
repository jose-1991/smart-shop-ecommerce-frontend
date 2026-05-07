import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { SharedModule } from '../../shared/shared.module';
import { TrackingComponent } from './tracking.component';

const routes: Routes = [{ path: '', component: TrackingComponent }];

@NgModule({
  declarations: [TrackingComponent],
  imports: [SharedModule, RouterModule.forChild(routes), MatProgressSpinnerModule]
})
export class TrackingModule {}
