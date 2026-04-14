import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StepstatusService {

  private stepsTotal = 0;
  private mode: string = '';
  stepFinished = signal(false);
  finishedActivities = signal<string[]>([]);
  finishedActivitiesIndex = signal<number[]>([]);

  setSteps(total: number) {
    this.stepsTotal = total;
  }

  getTotalSteps() {
    return this.stepsTotal;
  }

  setMode(mode: string) {
    this.mode = mode;
  }

  getMode() {
    return this.mode;
  }

  markFinished(value: boolean, activity: string = '', stepIndex: number) {
    this.stepFinished.set(value);
    
    if (activity !== '') {
      const current = this.finishedActivities();
      const currentIndex = this.finishedActivitiesIndex();

      if (!current.includes(activity)) {
        this.finishedActivities.set([...current, activity]);
        this.finishedActivitiesIndex.set([...currentIndex, stepIndex]);
      }
    }
  }

  countFinished() {
    return this.finishedActivities().length;
  }

  resetFinished() {
    this.finishedActivities.set([]);
  }
}
