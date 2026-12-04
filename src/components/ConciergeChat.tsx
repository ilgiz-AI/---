import {useEffect, useRef, useState, type FormEvent} from 'react';
import {AlertCircle, MessageSquare, RotateCcw, Send, X} from 'lucide-react';
import {TRANSLATIONS, type Language} from '../data/translations';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

interface ConciergeChatProps {
  language: Language;
  onOpenBooking: () => void;
}

export function ConciergeChat({language, onOpenBooking}: ConciergeChatProps) {
  const t = TRANSLATIONS[language].chat;

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorText, setErrorText] = useState('');
  const [failedMessage, setFailedMessage] = useState('');

  const listEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      listEndRef.current?.scrollIntoView({behavior: 'smooth'});
    }
  }, [isOpen, messages, isLoading, errorText]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const sendMessage = async (textToSend: string, isRetry = false) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isLoading) return;

    setErrorText('');
    setFailedMessage('');

    const historyForRequest = isRetry ? messages.slice(0, -1) : messages;

    if (!isRetry) {
      const userMessage: ChatMessage = {
        id: `u-${Date.now()}`,
        role: 'user',
        text: trimmed,
      };
      setMessages((prev) => [...prev, userMessage]);
      setInput('');
    }

    setIsLoading(true);

    try {
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 28000);
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        signal: controller.signal,
        body: JSON.stringify({
          message: trimmed,
          language,
          history: historyForRequest.map((m) => ({role: m.role, text: m.text})),
        }),
      });
      window.clearTimeout(timeoutId);

      const payload = (await response.json().catch(() => ({}))) as {
        reply?: string;
        error?: string;
        code?: string;
      };

      if (!response.ok || !payload.reply) {
        let localizedMsg = payload.error || t.genericError;
        if (payload.code === 'QUOTA_EXCEEDED' || response.status === 429) {
          localizedMsg = t.quotaError;
        } else if (payload.code === 'SERVICE_BUSY' || response.status === 503) {
          localizedMsg = t.busyError;
        } else if (
          payload.code === 'AUTH_ERROR' ||
          response.status === 401 ||
          response.status === 403
        ) {
          localizedMsg = t.authError;
        }
        setFailedMessage(trimmed);
        setErrorText(localizedMsg);
        return;
      }

      const modelMessage: ChatMessage = {
        id: `m-${Date.now()}`,
        role: 'model',
        text: payload.reply,
      };
      setMessages((prev) => [...prev, modelMessage]);
    } catch (err: unknown) {
      setFailedMessage(trimmed);
      if (err instanceof DOMException && err.name === 'AbortError') {
        setErrorText(t.busyError);
      } else {
        setErrorText(t.genericError);
      }
    } finally {
      setIsLoading(false);
      window.setTimeout(() => inputRef.current?.focus(), 50);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleClear = () => {
    setMessages([]);
    setErrorText('');
    setFailedMessage('');
    setInput('');
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
      {isOpen ? (
        <section
          aria-label={t.title}
          className="w-[calc(100vw-2rem)] sm:w-[400px] h-[520px] max-h-[82vh] flex flex-col bg-[#13110F] border border-[#2C2722] rounded-xl shadow-2xl overflow-hidden"
        >
          <div className="px-4 py-3.5 bg-[#171412] border-b border-[#24201C] flex items-center justify-between gap-3">
            <div className="min-w-0">
              <h2 className="font-display text-lg font-semibold text-[#F3EFEA] truncate">
                {t.title}
              </h2>
              <p className="text-[11px] text-[#A8A095] truncate">{t.subtitle}</p>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  onOpenBooking();
                }}
                className="px-3 py-1.5 text-xs font-semibold text-[#0D0C0B] bg-[#C89B54] hover:bg-[#D7AC67] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.bookBtn}
              </button>

              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={handleClear}
                  title={t.clearBtn}
                  aria-label={t.clearBtn}
                  className="w-8 h-8 inline-flex items-center justify-center rounded-md text-[#A8A095] hover:text-[#F3EFEA] hover:bg-[#221E1A] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label={t.closeAria}
                className="w-8 h-8 inline-flex items-center justify-center rounded-md text-[#A8A095] hover:text-[#F3EFEA] hover:bg-[#221E1A] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
            <div className="p-3.5 rounded-lg bg-[#1A1714] border border-[#26221E] text-xs sm:text-sm text-[#E6DFD5] leading-relaxed">
              {t.welcomeMessage}
            </div>

            {messages.length === 0 && (
              <div className="space-y-2 pt-1">
                {t.quickPrompts.map((promptText) => (
                  <button
                    key={promptText}
                    type="button"
                    disabled={isLoading}
                    onClick={() => void sendMessage(promptText)}
                    className="w-full text-left px-3.5 py-2.5 text-xs text-[#D6CFC5] bg-[#161412] hover:bg-[#1E1B17] border border-[#26221E] hover:border-[#C89B54]/60 rounded-lg transition-colors cursor-pointer"
                  >
                    {promptText}
                  </button>
                ))}
              </div>
            )}

            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] px-3.5 py-2.5 rounded-lg text-xs sm:text-sm leading-relaxed whitespace-pre-wrap ${
                      isUser
                        ? 'bg-[#C89B54] text-[#0D0C0B] font-medium'
                        : 'bg-[#1A1714] border border-[#26221E] text-[#E6DFD5]'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              );
            })}

            {isLoading && (
              <div className="flex justify-start">
                <div className="px-3.5 py-2.5 rounded-lg bg-[#1A1714] border border-[#26221E] text-xs text-[#A8A095]">
                  {t.thinkingLabel}
                </div>
              </div>
            )}

            {errorText && (
              <div
                role="alert"
                className="flex flex-col gap-2.5 p-3 rounded-lg bg-[#2B1717] border border-[#5B2A2A] text-xs text-[#F4B4B4]"
              >
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{errorText}</span>
                </div>
                {failedMessage && (
                  <button
                    type="button"
                    disabled={isLoading}
                    onClick={() => void sendMessage(failedMessage, true)}
                    className="self-start px-3 py-1.5 text-xs font-medium text-[#F3EFEA] bg-[#3B2121] hover:bg-[#4A2929] border border-[#6C3535] rounded-md transition-colors cursor-pointer"
                  >
                    {t.retryBtn}
                  </button>
                )}
              </div>
            )}

            <div ref={listEndRef} />
          </div>

          <form
            onSubmit={handleSubmit}
            className="p-3 bg-[#171412] border-t border-[#24201C] flex items-center gap-2"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.placeholder}
              disabled={isLoading}
              className="flex-1 min-w-0 px-3.5 py-2.5 text-xs sm:text-sm text-[#F3EFEA] placeholder:text-[#6D655C] bg-[#100E0D] border border-[#2B2620] rounded-lg focus:outline-none focus:border-[#C89B54]"
            />

            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              aria-label={t.sendAria}
              className="w-10 h-10 inline-flex items-center justify-center rounded-lg bg-[#C89B54] hover:bg-[#D7AC67] disabled:bg-[#2A2520] disabled:text-[#6D655C] text-[#0D0C0B] transition-colors shrink-0 cursor-pointer disabled:cursor-not-allowed"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </section>
      ) : (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="inline-flex items-center gap-2.5 h-12 px-5 bg-[#161412] hover:bg-[#1E1B17] text-[#F3EFEA] border border-[#C89B54]/70 rounded-lg shadow-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B54]"
        >
          <MessageSquare className="w-4 h-4 text-[#C89B54] shrink-0" />
          <span className="text-sm font-medium">{t.launcherLabel}</span>
        </button>
      )}
    </div>
  );
}
