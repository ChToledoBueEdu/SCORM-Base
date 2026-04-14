import { Injectable } from '@angular/core';
import { StepstatusService } from './stepstatus.service';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ScoreSCORMService {
  
  private score: number = 0;
  private restoreSubject = new Subject<any>();

  constructor(private stepService: StepstatusService) { 
    window.addEventListener("message", (event) => {
      if (event.data.type === 'restore') {
        const value = event.data.value;
        this.restoreSubject.next(value);
      }
    });
  }

  addScore(scoreItem: number) {
    this.score += scoreItem;
  }

  getActualScore() {
    return this.score;
  }

  getPreviousAttempt() {
    let value: any = {};
    window.addEventListener("message", (event) => {
      if (event.data.type === 'restore') {
        value = event.data.value;
      }
    });
    return value;
  }

  onRestoreAttempt() {
    return this.restoreSubject.asObservable();
  }

  saveAttempt() {
    const valueSend = {
      score: this.getActualScore(),
      completed: this.stepService.finishedActivitiesIndex(),
      totalActivities: this.stepService.getTotalSteps()
    };

    window.parent.postMessage({ type: 'score', value: valueSend }, '*');
  }

  resetScore() {
    this.score = 0;
  }

  // Para actividades individuales (sin conjunto o fuera del conjunto)
  sendSingleActivityResult(completed: boolean) {
    const valueSend = {
      score: completed ? 1 : 0,
      completed: completed,
      totalActivities: 1
    };

    window.parent.postMessage({ type: 'score', value: valueSend }, '*');
  }
}
