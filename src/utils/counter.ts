export interface TestCounterState {
  clicks: number;
}

export function incrementClicks(state: TestCounterState): TestCounterState {
  return { clicks: state.clicks + 1 };
}

export function resetClicks(): TestCounterState {
  return { clicks: 0 };
}

export function getTestFeedbackMessage(clicks: number): string {
  if (clicks <= 0) {
    return '';
  }
  return `बढ़िया! बटन सही से काम कर रहा है। (क्लिक: ${clicks})`;
}
