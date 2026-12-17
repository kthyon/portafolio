import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUp, ArrowUpRight, RotateCcw, Sparkles, Square, X } from 'lucide-react';
import { localHref } from './links';
import { BOT_ENDPOINT } from './botConfig';
import { emptyMemory, respond, starterQuestions, type Lang, type Memory, type Reply } from './profileBotEngine';

type ChatMessage = { role: 'user' | 'assistant'; content: string; reply?: Reply };
type Stage = { step: 'idle' } | { step: 'think' } | { step: 'stream' };

const STORE = 'cris-profile-bot:v3';
const copy = {
    es: {
        title: 'Pregúntale a Cris',
        opener: 'Hola 👋 Puedo contarte qué construye Cris, el impacto de su trabajo, su stack o cómo contactarlo. ¿Qué te gustaría saber?',
        placeholder: 'Escribe tu pregunta...',
        sources: 'Ver en el portafolio',
        launcher: 'Pregúntale a Cris',
        close: 'Cerrar asistente',
        send: 'Enviar pregunta',
        stop: 'Mostrar respuesta completa',
        reset: 'Nueva conversación',
    },
    en: {
        title: 'Ask about Cris',
        opener: 'Hi 👋 I can tell you what Cris builds, the impact of his work, his stack or how to reach him. What would you like to know?',
        placeholder: 'Type your question...',
        sources: 'See in portfolio',
        launcher: 'Ask about Cris',
        close: 'Close assistant',
        send: 'Send question',
        stop: 'Show full answer',
        reset: 'New conversation',
    },
};

function getLang(): Lang {
    if (typeof document === 'undefined') return 'en';
    return document.documentElement.lang === 'es' ? 'es' : 'en';
}

function renderText(content: string) {
    return content.split(/(https:\/\/[^\s]+)/g).map((part, index) =>
        part.startsWith('https://') ? (
            <a key={index} href={part} target="_blank" rel="noopener noreferrer" className="text-action underline underline-offset-4 hover:text-action-hover">
                {part.includes('linkedin.com') ? 'LinkedIn' : part}
            </a>
        ) : (
            <React.Fragment key={index}>{part}</React.Fragment>
        ),
    );
}

// Splits a reply into small chunks so it can be revealed progressively.
const chunk = (text: string) => text.match(/\S+\s*/g) ?? [text];

export default function ProfileBot({ initialLanguage = 'en' }: { initialLanguage?: Lang }) {
    const [open, setOpen] = useState(false);
    const [lang, setLang] = useState<Lang>(initialLanguage);
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [stage, setStage] = useState<Stage>({ step: 'idle' });
    const [partial, setPartial] = useState('');
    const memory = useRef<Memory>(emptyMemory());
    const pending = useRef<{ reply: Reply; timers: number[]; text?: string; abort?: AbortController } | null>(null);
    const listRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const t = copy[lang];
    const busy = stage.step !== 'idle';

    useEffect(() => {
        const sync = () => setLang(getLang());
        sync();
        window.addEventListener('languageChange', sync);
        return () => window.removeEventListener('languageChange', sync);
    }, []);

    // Restore the conversation across page navigations within the same tab.
    useEffect(() => {
        try {
            const saved = JSON.parse(sessionStorage.getItem(STORE) ?? 'null');
            if (saved?.messages?.length) {
                setMessages(saved.messages);
                memory.current = saved.memory ?? emptyMemory();
                setOpen(Boolean(saved.open));
            }
        } catch { /* storage unavailable: start fresh */ }
        return () => pending.current?.timers.forEach(clearTimeout);
    }, []);
    useEffect(() => {
        try { sessionStorage.setItem(STORE, JSON.stringify({ messages, memory: memory.current, open })); } catch { /* ignore */ }
    }, [messages, open]);

    useEffect(() => {
        const el = listRef.current;
        if (el) el.scrollTop = el.scrollHeight;
    }, [messages, stage, partial, open]);
    useEffect(() => {
        if (!open) return;
        inputRef.current?.focus({ preventScroll: true });
        const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false); };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [open]);

    const finish = useCallback(() => {
        const current = pending.current;
        if (!current) return;
        current.timers.forEach(clearTimeout);
        current.abort?.abort();
        pending.current = null;
        const text = current.text?.trim() || current.reply.text;
        setMessages((prev) => [...prev, { role: 'assistant', content: text, reply: { ...current.reply, text } }]);
        setPartial('');
        setStage({ step: 'idle' });
    }, []);

    const ask = (raw?: string) => {
        const question = (raw ?? input).trim();
        if (question.length < 2) return;
        if (pending.current) finish();
        setInput('');
        setMessages((prev) => [...prev, { role: 'user', content: question }]);

        const result = respond(question, lang, memory.current);
        memory.current = result.memory;
        const reply = result.reply;
        const timers: number[] = [];
        const entry: { reply: Reply; timers: number[]; text?: string; abort?: AbortController } = { reply, timers };
        pending.current = entry;
        const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms));
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        // Local engine: short length-aware pause, then stream the reply word by word.
        const playLocal = () => {
            if (pending.current !== entry) return;
            if (reduced) { finish(); return; }
            setStage({ step: 'think' });
            const parts = chunk(reply.text);
            let at = 420 + Math.min(question.length * 6, 380) + Math.random() * 180;
            later(() => setStage({ step: 'stream' }), at);
            let shown = '';
            parts.forEach((part) => {
                at += 14 + Math.min(part.length, 10) * 2.5 + (/[.:;]\s*$/.test(part) ? 110 : /,\s*$/.test(part) ? 45 : 0);
                later(() => { shown += part; setPartial(shown); }, at);
            });
            later(finish, at + 120);
        };

        if (!BOT_ENDPOINT) { playLocal(); return; }

        // AI answer from the Worker, streamed; any failure before the first token falls back to the local engine.
        setStage({ step: 'think' });
        const history = [...messages.slice(-9), { role: 'user' as const, content: question }].map(({ role, content }) => ({ role, content }));
        const abort = new AbortController();
        entry.abort = abort;
        const firstToken = window.setTimeout(() => abort.abort(), 10000);
        (async () => {
            let text = '';
            try {
                const res = await fetch(BOT_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: history, lang }), signal: abort.signal });
                if (!res.ok || !res.body) throw new Error(String(res.status));
                const reader = res.body.getReader();
                const decoder = new TextDecoder();
                for (;;) {
                    const { done, value } = await reader.read();
                    if (done) break;
                    const piece = decoder.decode(value, { stream: true });
                    if (!piece) continue;
                    if (!text) { clearTimeout(firstToken); setStage({ step: 'stream' }); }
                    text += piece;
                    entry.text = text;
                    if (pending.current === entry) setPartial(text);
                }
                clearTimeout(firstToken);
                if (!text.trim()) throw new Error('empty');
                if (pending.current === entry) finish();
            } catch {
                clearTimeout(firstToken);
                if (pending.current !== entry) return;
                if (text.trim()) finish();
                else { entry.abort = undefined; playLocal(); }
            }
        })();
    };

    const reset = () => {
        pending.current?.timers.forEach(clearTimeout);
        pending.current = null;
        memory.current = emptyMemory();
        setMessages([]); setPartial(''); setStage({ step: 'idle' });
        inputRef.current?.focus();
    };

    const lastReply = useMemo(() => [...messages].reverse().find((m) => m.role === 'assistant')?.reply, [messages]);
    const suggestions = busy ? [] : messages.length ? lastReply?.suggestions ?? [] : starterQuestions(lang).slice(0, 4);
    const chip = 'rounded-full border border-white/10 px-2.5 py-1 text-[12px] leading-snug text-white/65 transition hover:border-white/30 hover:text-white';

    const bubble = (role: 'user' | 'assistant') =>
        role === 'user'
            ? 'ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-white/[0.09] px-3.5 py-2.5 text-white'
            : 'max-w-[92%] text-white/80';

    return (
        <div className="fixed bottom-5 right-4 z-[120] sm:bottom-6 sm:right-6" data-component="ProfileBot">
            {open && (
                <section aria-label={t.title} className="mb-4 w-[calc(100vw-2rem)] max-w-[400px] overflow-hidden rounded-2xl border border-white/12 bg-[#151515]/95 shadow-[0_24px_80px_rgba(0,0,0,0.6)] backdrop-blur-2xl">
                    <header className="flex items-center justify-between gap-3 border-b border-white/[0.08] px-4 py-3">
                        <div className="flex min-w-0 items-center gap-3">
                            <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/[0.08] text-white">
                                <Sparkles className="h-4 w-4" aria-hidden="true" />
                                <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#151515] bg-emerald-400" aria-hidden="true" />
                            </span>
                            <h3 className="truncate text-sm font-semibold text-white">{t.title}</h3>
                        </div>
                        <div className="flex shrink-0 gap-1">
                            <button onClick={reset} className="rounded-lg p-2 text-white/50 transition hover:bg-white/[0.06] hover:text-white" aria-label={t.reset} title={t.reset}><RotateCcw className="h-4 w-4" /></button>
                            <button onClick={() => setOpen(false)} className="rounded-lg p-2 text-white/50 transition hover:bg-white/[0.06] hover:text-white" aria-label={t.close} title={t.close}><X className="h-4 w-4" /></button>
                        </div>
                    </header>

                    <div ref={listRef} className="max-h-[min(400px,54vh)] space-y-4 overflow-y-auto px-4 py-4 text-[14px] leading-relaxed">
                        <div className={bubble('assistant')}>{t.opener}</div>
                        {messages.map((message, index) => (
                            <div key={index} className={bubble(message.role)}>
                                {renderText(message.content)}
                                {message.reply && message.reply.sources.length > 0 && (
                                    <p className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-white/40">
                                        <span>{copy[message.reply.lang].sources}:</span>
                                        {message.reply.sources.map((source) => (
                                            <a key={source.href} href={localHref(source.href, lang)} className="inline-flex items-center gap-0.5 text-white/70 underline decoration-white/25 underline-offset-4 hover:text-white">{source.label}<ArrowUpRight className="h-3 w-3" /></a>
                                        ))}
                                    </p>
                                )}
                            </div>
                        ))}
                        {busy && (
                            <div aria-hidden="true" className={bubble('assistant')}>
                                {stage.step === 'think' ? (
                                    <span className="inline-flex items-center gap-1 py-1.5">
                                        {[0, 1, 2].map((i) => <span key={i} className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/45" style={{ animationDelay: `${i * 0.15}s`, animationDuration: '0.9s' }} />)}
                                    </span>
                                ) : (
                                    <>{renderText(partial)}<span className="ml-0.5 inline-block h-3.5 w-[2px] translate-y-0.5 animate-pulse bg-white/60" /></>
                                )}
                            </div>
                        )}
                        <p className="sr-only" role="status" aria-live="polite">{!busy && messages.length && messages[messages.length - 1].role === 'assistant' ? messages[messages.length - 1].content : ''}</p>
                    </div>

                    <div className="border-t border-white/[0.08] p-3">
                        {suggestions.length > 0 && (
                            <div className="mb-2.5 flex flex-wrap gap-1.5">
                                {suggestions.map((prompt) => <button key={prompt} onClick={() => ask(prompt)} className={chip}>{prompt}</button>)}
                            </div>
                        )}
                        <form onSubmit={(event) => { event.preventDefault(); ask(); }} className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/30 py-1 pl-3.5 pr-1 focus-within:border-white/25">
                            <input ref={inputRef} value={input} onChange={(event) => setInput(event.target.value)} placeholder={t.placeholder} aria-label={t.placeholder} maxLength={240} className="min-w-0 flex-1 bg-transparent py-2 text-sm text-white outline-none focus-visible:outline-none placeholder:text-white/35" />
                            {busy ? (
                                <button type="button" onClick={finish} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-white/80 transition hover:text-white" aria-label={t.stop} title={t.stop}><Square className="h-3 w-3" /></button>
                            ) : (
                                <button type="submit" disabled={input.trim().length < 2} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-black transition disabled:cursor-not-allowed disabled:opacity-25" aria-label={t.send}><ArrowUp className="h-4 w-4" /></button>
                            )}
                        </form>
                    </div>
                </section>
            )}

            <button onClick={() => setOpen((value) => !value)} aria-expanded={open} className="group flex items-center gap-2.5 rounded-full border border-white/15 bg-[#151515]/90 py-2 pl-2 pr-2 text-sm font-medium text-white shadow-[0_18px_60px_rgba(0,0,0,0.45)] backdrop-blur-2xl transition hover:border-white/30 sm:pr-4" aria-label={t.launcher}>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-black"><Sparkles className="h-4 w-4" /></span>
                <span className="hidden sm:inline">{t.launcher}</span>
            </button>
        </div>
    );
}
