import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, CornerDownLeft, Eraser, Square, Terminal } from 'lucide-react';
import { localHref } from './links';
import { BOT_ENDPOINT } from './botConfig';
import { emptyMemory, respond, starterQuestions, type Lang, type Memory, type Reply } from './profileBotEngine';

type Mode = 'ai' | 'local';
type ChatMessage = { role: 'user' | 'assistant'; content: string; reply?: Reply; ms?: number; mode?: Mode };
type Stage = { step: 'idle' } | { step: 'classify' } | { step: 'retrieve'; labels: string[] } | { step: 'compose' } | { step: 'stream' };
type Pending = { reply: Reply; timers: number[]; started: number; mode: Mode; text?: string; abort?: AbortController };

const MODEL_LABEL = 'llama-3.3-70b';
const STORE = 'cris-profile-bot:v5';
const copy = {
    es: {
        title: 'cris — perfil',
        opener: 'Pregúntame por Cris: impacto de su trabajo, agentes de IA y MCP, Mercado Pago, Nexo, stack o disponibilidad. Entiendo preguntas de seguimiento.',
        placeholder: 'Pregunta lo que quieras sobre Cris',
        classify: 'analizando la pregunta',
        compose: 'redactando respuesta',
        retrieve: 'leyendo contexto',
        noContext: 'sin coincidencias en el perfil',
        sources: 'fuentes',
        launcher: 'Preguntar por Cris',
        close: 'Cerrar',
        minimize: 'Minimizar',
        expand: 'Ampliar',
        shrink: 'Reducir',
        send: 'Enviar',
        stop: 'Mostrar respuesta completa',
        reset: 'Limpiar consola',
        how: 'cómo funciona',
        local: 'motor local',
        hint: 'enviar',
    },
    en: {
        title: 'cris — profile',
        opener: 'Ask me about Cris: the impact of his work, AI agents and MCP, Mercado Pago, Nexo, stack or availability. I understand follow-up questions.',
        placeholder: 'Ask anything about Cris',
        classify: 'analyzing the question',
        compose: 'composing answer',
        retrieve: 'reading context',
        noContext: 'no match in the profile',
        sources: 'sources',
        launcher: 'Ask about Cris',
        close: 'Close',
        minimize: 'Minimize',
        expand: 'Expand',
        shrink: 'Restore size',
        send: 'Send',
        stop: 'Show full answer',
        reset: 'Clear console',
        how: 'how it works',
        local: 'local engine',
        hint: 'send',
    },
};

const SPINNER = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];

function getLang(): Lang {
    if (typeof document === 'undefined') return 'en';
    return document.documentElement.lang === 'es' ? 'es' : 'en';
}

function renderText(content: string) {
    return content.split(/(https:\/\/[^\s]+)/g).map((part, index) =>
        part.startsWith('https://') ? (
            <a key={index} href={part} target="_blank" rel="noopener noreferrer" className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
                {part.includes('linkedin.com') ? 'LinkedIn' : part}
            </a>
        ) : (
            <React.Fragment key={index}>{part}</React.Fragment>
        ),
    );
}

// Splits a reply into small chunks so it can be revealed progressively.
const chunk = (text: string) => text.match(/\S+\s*/g) ?? [text];
const seconds = (ms?: number) => (ms ? `${(ms / 1000).toFixed(1)}s` : '');

function Spinner() {
    const [i, setI] = useState(0);
    useEffect(() => {
        const id = window.setInterval(() => setI((v) => (v + 1) % SPINNER.length), 80);
        return () => clearInterval(id);
    }, []);
    return <span className="inline-block w-3 text-neon">{SPINNER[i]}</span>;
}

function ModelChip({ mode, label }: { mode: Mode; label: string }) {
    return (
        <span className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] text-white/60">
            <span className={`h-1.5 w-1.5 rounded-full ${mode === 'ai' ? 'bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.8)]' : 'bg-white/40'}`} aria-hidden="true" />
            <span className="whitespace-nowrap">{label.split(' · ')[0]}</span>{label.includes(' · ') && <span className="hidden whitespace-nowrap sm:inline">· {label.split(' · ')[1]}</span>}
        </span>
    );
}

export default function ProfileBot({ initialLanguage = 'en' }: { initialLanguage?: Lang }) {
    const [open, setOpen] = useState(false);
    const [expanded, setExpanded] = useState(false);
    const [lang, setLang] = useState<Lang>(initialLanguage);
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [stage, setStage] = useState<Stage>({ step: 'idle' });
    const [partial, setPartial] = useState('');
    const memory = useRef<Memory>(emptyMemory());
    const pending = useRef<Pending | null>(null);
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

    // Links to #ask anywhere on the site open the assistant.
    useEffect(() => {
        const check = () => { if (window.location.hash === '#ask') setOpen(true); };
        check();
        window.addEventListener('hashchange', check);
        return () => window.removeEventListener('hashchange', check);
    }, []);

    // Restore the conversation across page navigations within the same tab.
    useEffect(() => {
        try {
            const saved = JSON.parse(sessionStorage.getItem(STORE) ?? 'null');
            if (saved?.messages?.length) {
                setMessages(saved.messages);
                memory.current = saved.memory ?? emptyMemory();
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
        const onKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setOpen(false);
            if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'l') { event.preventDefault(); resetRef.current(); }
        };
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
        const ms = Date.now() - current.started;
        setMessages((prev) => [...prev, { role: 'assistant', content: text, reply: { ...current.reply, text }, ms, mode: current.mode }]);
        setPartial('');
        setStage({ step: 'idle' });
    }, []);

    const ask = (raw?: string) => {
        const question = (raw ?? input).trim();
        if (/^(clear|cls|limpiar)$/i.test(question)) { setInput(''); reset(); return; }
        if (question.length < 2) return;
        if (pending.current) finish();
        setInput('');
        setMessages((prev) => [...prev, { role: 'user', content: question }]);

        const result = respond(question, lang, memory.current);
        memory.current = result.memory;
        const reply = result.reply;
        const timers: number[] = [];
        const entry: Pending = { reply, timers, started: Date.now(), mode: BOT_ENDPOINT ? 'ai' : 'local' };
        pending.current = entry;
        const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms));
        const labels = reply.topics.map((topic) => topic.label);

        // Local engine: staged reveal (analyze → read context → stream the composed reply).
        const playLocal = (resume = false) => {
            if (pending.current !== entry) return;
            entry.mode = 'local';
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { finish(); return; }
            if (!resume) setStage({ step: 'classify' });
            if (!resume) later(() => setStage({ step: 'retrieve', labels }), 320);
            const parts = chunk(reply.text);
            let at = resume ? 120 : 760;
            later(() => setStage({ step: 'stream' }), at);
            let shown = '';
            parts.forEach((part) => {
                at += 16 + Math.min(part.length, 12) * 3 + (/[.:;]\s*$/.test(part) ? 150 : /,\s*$/.test(part) ? 60 : 0);
                later(() => { shown += part; setPartial(shown); }, at);
            });
            later(finish, at + 120);
        };

        if (!BOT_ENDPOINT) { playLocal(); return; }

        // Model answer from the Worker, streamed. Any failure before the first token falls back to the local engine.
        setStage({ step: 'classify' });
        later(() => setStage({ step: 'retrieve', labels: labels.length ? labels : [lang === 'es' ? 'perfil' : 'profile'] }), 320);
        later(() => setStage((current) => (current.step === 'stream' ? current : { step: 'compose' })), 900);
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
                    if (!text) { clearTimeout(firstToken); timers.forEach(clearTimeout); timers.length = 0; setStage({ step: 'stream' }); }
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
                if (text.trim()) { finish(); return; }
                entry.abort = undefined;
                timers.forEach(clearTimeout); timers.length = 0;
                playLocal(true);
            }
        })();
    };

    const reset = () => {
        setInput('');
        pending.current?.timers.forEach(clearTimeout);
        pending.current?.abort?.abort();
        pending.current = null;
        memory.current = emptyMemory();
        setMessages([]); setPartial(''); setStage({ step: 'idle' });
        inputRef.current?.focus();
    };

    const resetRef = useRef(reset);
    resetRef.current = reset;

    const lastReply = useMemo(() => [...messages].reverse().find((m) => m.role === 'assistant')?.reply, [messages]);
    const lastMode = useMemo<Mode>(() => [...messages].reverse().find((m) => m.role === 'assistant')?.mode ?? (BOT_ENDPOINT ? 'ai' : 'local'), [messages]);
    const suggestions = busy ? [] : messages.length ? lastReply?.suggestions ?? [] : starterQuestions(lang).slice(0, 4);
    const modelLabel = (mode: Mode) => (mode === 'ai' ? `${MODEL_LABEL} · workers ai` : t.local);

    // Pair each question with its answer so the transcript renders as Warp-style blocks.
    const blocks = useMemo(() => {
        const out: { q?: ChatMessage; a?: ChatMessage }[] = [];
        for (const m of messages) {
            if (m.role === 'user') out.push({ q: m });
            else if (out.length && !out[out.length - 1].a) out[out.length - 1].a = m;
            else out.push({ a: m });
        }
        return out;
    }, [messages]);

    const stageText = stage.step === 'classify' ? t.classify
        : stage.step === 'compose' ? t.compose
        : stage.step === 'retrieve' ? (stage.labels.length ? `${t.retrieve} · ${stage.labels.join(' · ')}` : t.noContext)
        : '';

    return (
        <div id="ask" className="fixed bottom-5 right-4 z-[120] flex flex-col items-end sm:bottom-6 sm:right-6" data-component="ProfileBot">
            {open && (
                <section aria-label={t.title} className={`relative mb-4 w-[calc(100vw-2rem)] ${expanded ? 'max-w-[680px]' : 'max-w-[440px]'} overflow-hidden transition-[max-width] duration-300 rounded-xl border border-white/[0.12] bg-[linear-gradient(180deg,#1b1c1e_0%,#121314_100%)] font-mono shadow-[0_30px_90px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl`}>
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" aria-hidden="true" />

                    {/* Title bar */}
                    <div className="relative flex items-center justify-between gap-3 border-b border-white/[0.07] px-3.5 py-2.5">
                        <div className="group/lights flex items-center gap-1.5">
                            <button type="button" onClick={() => setOpen(false)} aria-label={t.close} title={t.close} className="relative h-3 w-3 rounded-full before:absolute before:-inset-2 before:content-[''] bg-[#ff5f57] transition hover:brightness-110" />
                            <button type="button" onClick={() => setOpen(false)} aria-label={t.minimize} title={t.minimize} className="relative h-3 w-3 rounded-full before:absolute before:-inset-2 before:content-[''] bg-[#febc2e] transition hover:brightness-110" />
                            <button type="button" onClick={() => setExpanded((v) => !v)} aria-label={expanded ? t.shrink : t.expand} title={expanded ? t.shrink : t.expand} aria-pressed={expanded} className="relative h-3 w-3 rounded-full before:absolute before:-inset-2 before:content-[''] bg-[#28c840] transition hover:brightness-110" />
                        </div>
                        <h3 className="absolute left-1/2 -translate-x-1/2 text-[11px] tracking-wide text-white/55">{t.title}</h3>
                        <div className="flex shrink-0 items-center gap-1">
                            <button onClick={reset} disabled={!messages.length && !busy} className="inline-flex items-center gap-1.5 rounded-md border border-white/10 px-2 py-1 text-[10px] text-white/50 transition enabled:hover:border-white/25 enabled:hover:text-white disabled:opacity-30" aria-label={t.reset} title={`${t.reset} (Ctrl+L)`}><Eraser className="h-3 w-3" />clear</button>
                        </div>
                    </div>

                    {/* Context bar */}
                    <div className="flex items-center justify-between gap-2 border-b border-white/[0.05] bg-black/20 px-3.5 py-2">
                        <div className="flex min-w-0 items-center gap-1.5 text-[10px]">
                            <span className="rounded-md bg-white/[0.07] px-2 py-0.5 text-white/75">~/cris</span>
                            <ModelChip mode={busy ? (pending.current?.mode ?? lastMode) : lastMode} label={modelLabel(busy ? (pending.current?.mode ?? lastMode) : lastMode)} />
                        </div>
                        <a href={localHref('/about/#profile-assistant', lang)} onClick={() => setOpen(false)} className="shrink-0 text-[10px] text-white/40 underline decoration-white/20 underline-offset-4 transition hover:text-white">{t.how} ↗</a>
                    </div>

                    {/* Blocks */}
                    <div ref={listRef} className={`${expanded ? 'max-h-[min(640px,62vh)]' : 'max-h-[min(400px,52vh)]'} overflow-y-auto text-[13px] leading-relaxed transition-[max-height] duration-300`}>
                        <div className="border-b border-white/[0.05] px-4 py-3.5 text-white/60">{t.opener}</div>
                        {blocks.map((block, index) => (
                            <div key={index} className={`group border-b border-white/[0.05] px-4 py-3.5 transition-colors hover:bg-white/[0.025] ${index === blocks.length - 1 ? 'bg-white/[0.02]' : ''}`}>
                                {block.q && (
                                    <div className="flex items-start justify-between gap-3">
                                        <p className="font-semibold text-white"><span className="mr-2 text-neon">❯</span>{block.q.content}</p>
                                        {block.a?.ms ? <span className="shrink-0 pt-0.5 text-[10px] text-white/30">{seconds(block.a.ms)}</span> : null}
                                    </div>
                                )}
                                {!block.a && busy && index === blocks.length - 1 && (
                                    <div aria-hidden="true" className="mt-2 pl-[1.1rem]">
                                        {stage.step !== 'stream' && <p className="text-[11px] text-white/40"><Spinner /> {stageText}</p>}
                                        {stage.step === 'stream' && <p className="text-white/75">{renderText(partial)}<span className="ml-0.5 inline-block h-[1.05em] w-[7px] translate-y-[3px] animate-pulse bg-neon/80" /></p>}
                                    </div>
                                )}
                                {block.a && (
                                    <div className="mt-2 pl-[1.1rem] text-white/75">
                                        {renderText(block.a.content)}
                                        {block.a.reply && block.a.reply.sources.length > 0 && (
                                            <p className="mt-3 flex flex-wrap items-center gap-1.5 text-[10px] text-white/35">
                                                <span>{copy[block.a.reply.lang].sources}</span>
                                                {block.a.reply.sources.map((source) => (
                                                    <a key={source.href} href={localHref(source.href, lang)} className="inline-flex items-center gap-1 rounded-md border border-white/10 px-1.5 py-0.5 text-white/60 transition hover:border-white/25 hover:text-white">{source.label}<ArrowUpRight className="h-2.5 w-2.5" /></a>
                                                ))}
                                            </p>
                                        )}
                                    </div>
                                )}
                            </div>
                        ))}
                        <p className="sr-only" role="status" aria-live="polite">{!busy && messages.length && messages[messages.length - 1].role === 'assistant' ? messages[messages.length - 1].content : ''}</p>
                    </div>

                    {/* Input editor */}
                    <div className="border-t border-white/[0.07] bg-black/25 p-3">
                        {suggestions.length > 0 && (
                            <div className="mb-2.5 flex flex-wrap gap-1.5">
                                {suggestions.map((prompt) => (
                                    <button key={prompt} onClick={() => ask(prompt)} className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-1 text-left text-[11px] leading-snug text-white/55 transition hover:border-white/25 hover:bg-white/[0.06] hover:text-white">{prompt}</button>
                                ))}
                            </div>
                        )}
                        <form onSubmit={(event) => { event.preventDefault(); ask(); }} className="flex items-center gap-2 rounded-lg border border-white/10 bg-[#0d0d0e] px-3 py-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] transition focus-within:border-white/25 focus-within:shadow-[0_0_0_3px_rgba(211,215,218,0.06)]">
                            <span className="text-neon">❯</span>
                            <input ref={inputRef} value={input} onChange={(event) => setInput(event.target.value)} placeholder={t.placeholder} aria-label={t.placeholder} maxLength={240} className="min-w-0 flex-1 bg-transparent py-1.5 text-[16px] sm:text-[13px] text-white outline-none focus-visible:outline-none placeholder:text-white/25" />
                            {busy ? (
                                <button type="button" onClick={finish} className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-white/15 text-white/70 transition hover:text-white" aria-label={t.stop} title={t.stop}><Square className="h-3 w-3" /></button>
                            ) : (
                                <button type="submit" disabled={input.trim().length < 2} className="flex shrink-0 items-center gap-1 rounded-md border border-white/10 px-1.5 py-1 text-[10px] text-white/50 transition enabled:hover:border-white/30 enabled:hover:text-white disabled:opacity-40" aria-label={t.send}>
                                    <CornerDownLeft className="h-3 w-3" />{t.hint}
                                </button>
                            )}
                        </form>
                    </div>
                </section>
            )}

            <button onClick={() => setOpen((value) => !value)} aria-expanded={open} className="group flex items-center gap-3 rounded-xl border border-white/15 bg-[linear-gradient(180deg,#1d1e20,#141516)] py-2 pl-2 pr-2 font-mono text-[13px] text-white shadow-[0_18px_60px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.06)] transition hover:border-white/30 sm:pr-4" aria-label={t.launcher}>
                <span className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-black/40 text-neon">
                    <Terminal className="h-4 w-4" />
                    {BOT_ENDPOINT && <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.9)]" aria-hidden="true" />}
                </span>
                <span className="hidden sm:inline">{t.launcher}</span>
            </button>
        </div>
    );
}
