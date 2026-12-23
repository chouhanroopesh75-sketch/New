/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';
import {
  getTestFeedbackMessage,
  incrementClicks,
  resetClicks,
  type TestCounterState,
} from './utils/counter';

export default function App() {
  const [counter, setCounter] = useState<TestCounterState>({ clicks: 0 });
  const feedbackMessage = getTestFeedbackMessage(counter.clicks);

  const handleTestClick = () => {
    setCounter((prev) => incrementClicks(prev));
  };

  const handleReset = () => {
    setCounter(resetClicks());
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fafaf9] text-[#111827]">
      <header className="w-full border-b border-stone-200/80">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="/"
            className="text-base font-bold tracking-tight text-stone-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1d4ed8] rounded-sm"
          >
            मेरी वेबसाइट
          </a>
        </div>
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto px-6 flex items-center justify-center py-20 sm:py-28">
        <section className="w-full max-w-2xl text-center">
          <p className="text-xs sm:text-sm font-medium text-stone-500 mb-5">
            पब्लिश टेस्ट <span aria-hidden="true">·</span> लाइव पेज
          </p>

          <h1
            className="font-bold tracking-tight text-stone-950 leading-[1.2] mb-6"
            style={{
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              textWrap: 'balance',
            }}
          >
            नमस्ते दुनिया, वेबसाइट तैयार है!
          </h1>

          <p className="text-base sm:text-lg text-stone-600 leading-[1.7] max-w-xl mx-auto mb-10">
            यह एक छोटी-सी टेस्ट वेबसाइट है। अगर आपको यह पेज ऑनलाइन लिंक पर दिख
            रहा है, तो आपकी वेबसाइट सफलतापूर्वक पब्लिक हो चुकी है।
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={handleTestClick}
              className="min-h-[44px] px-7 py-3 bg-[#1d4ed8] hover:bg-[#1e40af] active:scale-[0.98] text-white text-sm sm:text-base font-semibold rounded-lg transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8]"
            >
              टेस्ट बटन दबाएँ
            </button>

            {counter.clicks > 0 && (
              <button
                type="button"
                onClick={handleReset}
                aria-label="काउंटर रीसेट करें"
                className="min-h-[44px] px-5 py-3 text-sm sm:text-base font-medium text-stone-700 hover:text-stone-950 hover:bg-stone-200/60 rounded-lg transition-colors duration-150 cursor-pointer inline-flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-400"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                रीसेट करें
              </button>
            )}
          </div>

          <div
            role="status"
            aria-live="polite"
            className="mt-8 min-h-[28px] flex items-center justify-center"
          >
            {feedbackMessage && (
              <p className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-emerald-700 tabular-nums">
                <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{feedbackMessage}</span>
              </p>
            )}
          </div>
        </section>
      </main>

      <footer className="w-full border-t border-stone-200/80">
        <div className="max-w-5xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm text-stone-500">
          <p>© 2026 मेरी वेबसाइट</p>
          <p>पब्लिक टेस्ट के लिए बनाया गया</p>
        </div>
      </footer>
    </div>
  );
}
