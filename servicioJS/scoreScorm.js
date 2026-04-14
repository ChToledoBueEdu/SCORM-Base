export class ScoreSCORMService {
  constructor(stepService) {
    this.score = 0;
    this.stepService = stepService;

    this.restoreListeners = [];

    window.addEventListener("message", (event) => {
      if (event.data?.type === 'restore') {
        this.restoreListeners.forEach(cb => cb(event.data.value));
      }
    });
  }

  // ---- Observer ----
  onRestoreAttempt(callback) {
    this.restoreListeners.push(callback);
  }

  // ---- lógica ----
  addScore(scoreItem) {
    this.score += scoreItem;
  }

  getActualScore() {
    return this.score;
  }

  saveAttempt() {
    const valueSend = {
      score: this.getActualScore(),
      completed: this.stepService.finishedActivitiesIndex,
      totalActivities: this.stepService.getTotalSteps()
    };

    window.parent.postMessage({ type: 'score', value: valueSend }, '*');
  }

  resetScore() {
    this.score = 0;
  }

  sendSingleActivityResult(completed) {
    const valueSend = {
      score: completed ? 1 : 0,
      completed,
      totalActivities: 1
    };

    window.parent.postMessage({ type: 'score', value: valueSend }, '*');
  }
}