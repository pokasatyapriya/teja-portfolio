import { useState, useCallback, useEffect } from 'react';
import { useWebSocket } from './useWebSocket';

interface AIStreamOptions {
  model: 'tensorflow' | 'bedrock' | 'sagemaker';
  endpoint: string;
}

export function useAIStream({ model, endpoint }: AIStreamOptions) {
  const [stream, setStream] = useState<string>('');
  const [isStreaming, setIsStreaming] = useState(false);
  const { socket } = useWebSocket(`wss://api.teja.dev/stream`);

  const startStream = useCallback((prompt: string) => {
    setIsStreaming(true);
    setStream('');
    socket?.emit('ai:generate', {
      model,
      prompt,
      stream: true,
    });
  }, [socket, model]);

  useEffect(() => {
    socket?.on('ai:chunk', (chunk: string) => {
      setStream(prev => prev + chunk);
    });
    socket?.on('ai:complete', () => {
      setIsStreaming(false);
    });
    return () => {
      socket?.off('ai:chunk');
      socket?.off('ai:complete');
    };
  }, [socket]);

  return { stream, isStreaming, startStream };
}