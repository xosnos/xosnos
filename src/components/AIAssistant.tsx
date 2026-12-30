'use client';

import { MessageCircle, Send, Sparkles, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { aiAssistantContent } from '@/data/ai-assistant';
import { useDialog } from '@/hooks/useDialog';

interface ChatMessage {
  id: number;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
  status?: 'streaming' | 'done' | 'aborted' | 'error';
}

interface AIAssistantProps {
  onOpenChange?: (open: boolean) => void;
}

function messageTimestamp(): number {
  return Date.now();
}

const GREETING_ID = 0;

const AIAssistant = ({ onOpenChange }: AIAssistantProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: GREETING_ID,
      role: 'model',
      text: aiAssistantContent.greeting,
      timestamp: messageTimestamp(),
      status: 'done',
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();
  const titleId = useId();
  const inputId = useId();

  const scrollRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const lastMessageIdRef = useRef(GREETING_ID);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const closeAssistant = useCallback(() => {
    // Abort any in-flight stream so closing the panel doesn't leave hidden work
    // (and token spend) running in the background.
    abortRef.current?.abort();
    setIsThinking(false);
    setIsOpen(false);
  }, []);

  useDialog(isOpen, closeAssistant, dialogRef);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isThinking, isOpen]);

  useEffect(() => {
    onOpenChange?.(isOpen);
  }, [isOpen, onOpenChange]);

  useEffect(() => {
    if (!isOpen) return;
    // Desktop-only autofocus — avoid pulling up the mobile keyboard on open.
    const isCoarsePointer =
      typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;
    if (isCoarsePointer) return;

    const t = setTimeout(() => inputRef.current?.focus(), 50);
    return () => clearTimeout(t);
  }, [isOpen]);

  // Abort any in-flight stream on unmount.
  useEffect(() => {
    return () => abortRef.current?.abort();
  }, []);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isThinking) return;

    // Cancel any prior in-flight stream
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    // A superseded request keeps settling after the next one starts, so it may only
    // touch its own reply, never the shared thinking and error state.
    const isCurrent = () => abortRef.current === controller;
    const userId = ++lastMessageIdRef.current;
    const replyId = ++lastMessageIdRef.current;

    setError(null);
    const historySnapshot: ChatMessage[] = [
      ...messages,
      {
        id: userId,
        role: 'user',
        text: trimmed,
        timestamp: messageTimestamp(),
        status: 'done',
      },
      {
        id: replyId,
        role: 'model',
        text: '',
        timestamp: messageTimestamp(),
        status: 'streaming',
      },
    ];
    setMessages(historySnapshot);
    setInputValue('');
    setIsThinking(true);

    // Build history payload from messages BEFORE the new user turn.
    const historyForApi = messages
      .filter((m) => m.text.length > 0)
      .map((m) => ({ role: m.role, text: m.text }));

    let res: Response;
    try {
      res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ history: historyForApi, message: trimmed }),
        signal: controller.signal,
      });
    } catch (err) {
      if ((err as Error).name === 'AbortError') {
        markReplyStatus(replyId, 'aborted');
        if (isCurrent()) setIsThinking(false);
        return;
      }
      removeEmptyReply(replyId);
      if (isCurrent()) {
        setError(aiAssistantContent.errors.generic);
        setIsThinking(false);
      }
      return;
    }

    if (!res.ok || !res.body) {
      let errMsg = aiAssistantContent.errors.generic;
      if (res.status === 429) errMsg = aiAssistantContent.errors.rateLimit;
      else if (res.status === 503) errMsg = aiAssistantContent.errors.notConfigured;
      removeEmptyReply(replyId);
      if (isCurrent()) {
        setError(errMsg);
        setIsThinking(false);
      }
      return;
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let firstChunk = true;

    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        if (firstChunk) {
          if (isCurrent()) setIsThinking(false);
          firstChunk = false;
        }
        appendToReply(replyId, chunk);
      }
      markReplyStatus(replyId, 'done');
    } catch (err) {
      if ((err as Error).name === 'AbortError') {
        markReplyStatus(replyId, 'aborted');
      } else {
        markReplyStatus(replyId, 'error');
        if (isCurrent()) setError(aiAssistantContent.errors.generic);
      }
    } finally {
      if (isCurrent()) setIsThinking(false);
    }
  };

  const appendToReply = (id: number, chunk: string) => {
    setMessages((prev) =>
      prev.map((msg) => (msg.id === id ? { ...msg, text: msg.text + chunk } : msg)),
    );
  };

  const markReplyStatus = (id: number, status: ChatMessage['status']) => {
    setMessages((prev) => prev.map((msg) => (msg.id === id ? { ...msg, status } : msg)));
  };

  const removeEmptyReply = (id: number) => {
    setMessages((prev) => prev.filter((msg) => msg.id !== id || msg.text.length > 0));
  };

  const handleSend = () => sendMessage(inputValue);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const showStarterPrompts =
    messages.length === 1 && messages[0].role === 'model' && !isThinking;

  return (
    <motion.div className="flex w-full flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="ai-panel"
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: reduceMotion ? 0 : 0.2, ease: 'easeOut' }}
            className="mb-4 flex h-[min(560px,calc(100dvh-var(--nav-height)-var(--fab-offset)))] w-full max-w-[380px] flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-2xl shadow-black/20 overscroll-contain"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-border bg-card/60">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-accent/15 flex items-center justify-center text-accent">
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="leading-tight">
                  <p
                    id={titleId}
                    className="font-display font-bold text-sm text-foreground"
                  >
                    {aiAssistantContent.title}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {aiAssistantContent.subtitle}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeAssistant}
                aria-label={aiAssistantContent.closeLabel}
                className="flex h-11 w-11 items-center justify-center rounded-md p-0 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto overscroll-contain px-4 py-5 space-y-4 bg-background"
              aria-live="polite"
            >
              {messages.map((msg, idx) => {
                const isUser = msg.role === 'user';
                const isLast = idx === messages.length - 1;
                const isStreaming = msg.status === 'streaming' && isLast;
                const isAwaitingReply = isStreaming && msg.text.length === 0;
                return (
                  <div
                    key={msg.id}
                    className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap break-words ${
                        isUser
                          ? 'bg-accent text-accent-foreground rounded-br-md'
                          : 'bg-card text-card-foreground border border-border rounded-bl-md'
                      }`}
                    >
                      {isAwaitingReply ? (
                        <span role="status">
                          <span className="sr-only">Assistant is thinking…</span>
                          <span className="flex gap-1 items-center" aria-hidden="true">
                            <span className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-pulse motion-reduce:animate-none [animation-delay:0ms]" />
                            <span className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-pulse motion-reduce:animate-none [animation-delay:150ms]" />
                            <span className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-pulse motion-reduce:animate-none [animation-delay:300ms]" />
                          </span>
                        </span>
                      ) : (
                        <>
                          {msg.text}
                          {isStreaming && msg.text.length > 0 && (
                            <span
                              aria-hidden="true"
                              className="inline-block w-[2px] h-4 align-middle ml-0.5 bg-current animate-pulse motion-reduce:animate-none"
                            />
                          )}
                          {msg.status === 'aborted' && (
                            <span className="block mt-1 text-xs text-muted-foreground italic">
                              {aiAssistantContent.errors.aborted}
                            </span>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                );
              })}

              {showStarterPrompts && (
                <div className="pt-2 space-y-2">
                  <p className="text-xs uppercase tracking-widest text-muted-foreground/80 font-display font-bold">
                    Try asking
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {aiAssistantContent.starterPrompts.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => sendMessage(prompt)}
                        className="min-h-11 rounded-full border border-border bg-card px-3 py-2 text-left text-xs text-foreground transition-[background-color,border-color] duration-200 hover:border-accent/40 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {error && (
                <div
                  role="alert"
                  className="text-xs text-destructive bg-destructive/10 border border-destructive/30 rounded-md px-3 py-2"
                >
                  {error}
                </div>
              )}
            </div>

            {/* Input */}
            <div className="px-4 py-3 border-t border-border bg-card/40">
              <div className="flex gap-2 items-center">
                <label htmlFor={inputId} className="sr-only">
                  Message
                </label>
                <input
                  ref={inputRef}
                  id={inputId}
                  name="ai-message"
                  type="text"
                  autoComplete="off"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={aiAssistantContent.placeholder}
                  maxLength={1000}
                  className="min-h-11 flex-1 min-w-0 rounded-full border border-border bg-background px-4 py-2.5 text-base text-foreground outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-muted-foreground focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/20 sm:text-sm"
                />
                <button
                  type="button"
                  onClick={handleSend}
                  disabled={!inputValue.trim() || isThinking}
                  aria-label="Send message"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground transition-[filter,opacity] duration-200 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              <p className="mt-2 text-xs tracking-wide text-muted-foreground/75 text-center font-sans">
                {aiAssistantContent.poweredBy}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => (isOpen ? closeAssistant() : setIsOpen(true))}
        aria-label={
          isOpen ? aiAssistantContent.closeLabel : aiAssistantContent.toggleLabel
        }
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-lg shadow-black/25 transition-[transform,filter,box-shadow] duration-200 ease-out hover:scale-105 hover:brightness-105 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        {isOpen ? (
          <X className="w-6 h-6" aria-hidden="true" />
        ) : (
          <MessageCircle className="w-6 h-6" aria-hidden="true" />
        )}
      </button>
    </motion.div>
  );
};

export default AIAssistant;
