const CLAUDE_API_URL = 'https://api.anthropic.com/v1/messages';
const MODEL = 'claude-haiku-4-5-20251001';
const MAX_TOKENS = 1500;

export interface ClaudeStreamOptions {
  system: string;
  userMessage: string;
  apiKey: string;
  onChunk: (chunk: string) => void;
  onComplete: (fullText: string, tokensUsed: number) => void;
  onError: (error: string) => void;
}

export async function streamClaudeReading({
  system,
  userMessage,
  apiKey,
  onChunk,
  onComplete,
  onError,
}: ClaudeStreamOptions): Promise<void> {
  try {
    const response = await fetch(CLAUDE_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: MAX_TOKENS,
        stream: true,
        system,
        messages: [{ role: 'user', content: userMessage }],
      }),
    });

    if (!response.ok) {
      if (response.status === 401) {
        onError('API 金鑰無效，請前往設定頁重新輸入。');
      } else if (response.status === 429) {
        onError('請求過於頻繁，請稍後片刻再試。');
      } else {
        onError(`神諭暫時沉默（錯誤碼 ${response.status}），請稍後再試。`);
      }
      return;
    }

    const reader = response.body?.getReader();
    if (!reader) {
      onError('無法建立神諭連結，請檢查網路設定。');
      return;
    }

    const decoder = new TextDecoder();
    let fullText = '';
    let inputTokens = 0;
    let outputTokens = 0;

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const rawChunk = decoder.decode(value, { stream: true });
      const lines = rawChunk.split('\n');

      for (const line of lines) {
        if (!line.startsWith('data: ')) continue;
        const data = line.slice(6).trim();
        if (data === '[DONE]') continue;

        try {
          const parsed = JSON.parse(data);
          if (parsed.type === 'content_block_delta' && parsed.delta?.type === 'text_delta') {
            const text: string = parsed.delta.text;
            fullText += text;
            onChunk(text);
          }
          if (parsed.type === 'message_start' && parsed.message?.usage) {
            inputTokens = parsed.message.usage.input_tokens;
          }
          if (parsed.type === 'message_delta' && parsed.usage) {
            outputTokens = parsed.usage.output_tokens;
          }
        } catch {
          // malformed chunk, skip
        }
      }
    }

    onComplete(fullText, inputTokens + outputTokens);
  } catch {
    onError('網路連接失敗，請確認您的網路設定後再試。');
  }
}
