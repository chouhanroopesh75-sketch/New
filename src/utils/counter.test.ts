import test from 'node:test';
import assert from 'node:assert/strict';
import { getTestFeedbackMessage, incrementClicks, resetClicks } from './counter';

test('incrementClicks increments click count immutably', () => {
  const initial = { clicks: 0 };
  const next = incrementClicks(initial);
  assert.equal(initial.clicks, 0);
  assert.equal(next.clicks, 1);
  assert.equal(incrementClicks(next).clicks, 2);
});

test('resetClicks resets click count to zero', () => {
  assert.deepEqual(resetClicks(), { clicks: 0 });
});

test('getTestFeedbackMessage returns empty string at zero and Hindi message above zero', () => {
  assert.equal(getTestFeedbackMessage(0), '');
  assert.equal(getTestFeedbackMessage(1), 'बढ़िया! बटन सही से काम कर रहा है। (क्लिक: 1)');
  assert.equal(getTestFeedbackMessage(5), 'बढ़िया! बटन सही से काम कर रहा है। (क्लिक: 5)');
});
