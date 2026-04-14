import { useEffect, useState } from 'react';
import { StepStatusService } from '../servicioJS/stepStatus';
import { ScoreSCORMService } from '../servicioJS/scoreScorm';

const stepService = new StepStatusService();
const scoreService = new ScoreSCORMService(stepService);

export default function App() {
  const [state, setState] = useState(stepService.getState());

  useEffect(() => {
    stepService.subscribe(setState);

    scoreService.onRestoreAttempt((data) => {
      console.log('restore:', data);
    });
  }, []);

  return (
    <div>
      <button onClick={() => stepService.markFinished(true, 'act1', 0)}>
        Completar
      </button>

      <button onClick={() => scoreService.addScore(10)}>
        +10 puntos
      </button>

      <button onClick={() => scoreService.saveAttempt()}>
        Guardar
      </button>

      <p>Completadas: {state.finishedActivities.length}</p>
    </div>
  );
}