import { useCallback, useState } from 'react';
import { useReadingStore } from '../stores/readingStore';
import { useHistoryStore } from '../stores/historyStore';
import { apiKeyStorage } from '../services/apiKeyStorage';
import { streamClaudeReading } from '../services/claudeApi';
import { buildReadingPrompt, SYSTEM_PROMPT, determineYesNo } from '../services/claudePrompts';
import { spreadConfigs } from '../data/spreadConfigs';
import { ReadingHistoryEntry } from '../types/reading';

export function useClaudeReading() {
  const [error, setError] = useState<string | null>(null);
  const reading = useReadingStore((s) => s.currentReading);
  const isStreaming = useReadingStore((s) => s.isStreaming);
  const setStatus = useReadingStore((s) => s.setStatus);
  const appendStreamChunk = useReadingStore((s) => s.appendStreamChunk);
  const finalizeReading = useReadingStore((s) => s.finalizeReading);
  const setYesNoAnswer = useReadingStore((s) => s.setYesNoAnswer);
  const setStoreError = useReadingStore((s) => s.setError);
  const addHistory = useHistoryStore((s) => s.addEntry);

  const startReading = useCallback(async () => {
    if (!reading) return;
    setError(null);

    const apiKey = await apiKeyStorage.load();
    if (!apiKey) {
      setError('請先在設定頁輸入 Claude API 金鑰。');
      return;
    }

    // Handle Yes/No answer before streaming
    if (reading.spreadType === 'yesno' && reading.drawnCards.length > 0) {
      const answer = determineYesNo(reading.drawnCards[0]);
      setYesNoAnswer(answer);
    }

    setStatus('interpreting');
    const prompt = buildReadingPrompt(reading.spreadType, reading.question, reading.drawnCards);

    await streamClaudeReading({
      system: SYSTEM_PROMPT,
      userMessage: prompt,
      apiKey,
      onChunk: appendStreamChunk,
      onComplete: (fullText, tokensUsed) => {
        finalizeReading(fullText, tokensUsed);

        // Persist to history
        const config = spreadConfigs[reading.spreadType];
        const entry: ReadingHistoryEntry = {
          id: reading.id,
          spreadType: reading.spreadType,
          spreadLabelZh: config.labelZh,
          question: reading.question,
          cardNames: reading.drawnCards.slice(0, 3).map((dc) => dc.card.nameZh),
          interpretationPreview: fullText.slice(0, 100),
          createdAt: reading.createdAt,
          yesNoAnswer: reading.yesNoAnswer,
        };
        addHistory(entry);
      },
      onError: (msg) => {
        setError(msg);
        setStoreError(msg);
      },
    });
  }, [reading]);

  return { startReading, isStreaming, error, clearError: () => setError(null) };
}
