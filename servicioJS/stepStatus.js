export class StepStatusService {
  constructor() {
    this.stepsTotal = 0;
    this.mode = '';

    this.stepFinished = false;
    this.finishedActivities = [];
    this.finishedActivitiesIndex = [];

    this.listeners = [];
  }

  // ---- Observer simple ----
  subscribe(callback) {
    this.listeners.push(callback);
  }

  notify() {
    this.listeners.forEach(cb => cb(this.getState()));
  }

  getState() {
    return {
      stepFinished: this.stepFinished,
      finishedActivities: this.finishedActivities,
      finishedActivitiesIndex: this.finishedActivitiesIndex
    };
  }

  // ---- lógica ----
  setSteps(total) {
    this.stepsTotal = total;
  }

  getTotalSteps() {
    return this.stepsTotal;
  }

  setMode(mode) {
    this.mode = mode;
  }

  getMode() {
    return this.mode;
  }

  markFinished(value, activity = '', stepIndex) {
    this.stepFinished = value;

    if (activity !== '') {
      if (!this.finishedActivities.includes(activity)) {
        this.finishedActivities.push(activity);
        this.finishedActivitiesIndex.push(stepIndex);
      }
    }

    this.notify();
  }

  countFinished() {
    return this.finishedActivities.length;
  }

  resetFinished() {
    this.finishedActivities = [];
    this.finishedActivitiesIndex = [];
    this.notify();
  }
}