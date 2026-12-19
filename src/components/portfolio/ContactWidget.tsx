import { Hash, Send, PlusCircle, Smile } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
// import emailjs from '@emailjs/browser'; // Activar con variables VITE_EMAILJS_* al configurar EmailJS
import { toast } from 'sonner';
import { useSound } from '@/hooks/useSound';

interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  senderName: string;
  text: string;
  time: string;
}

const QUICK_EMOJIS = ['👋', '🚀', '💻', '🤝', '✨', '🔥'];

const QUICK_TEMPLATES = [
  'Hola Juan Diego, me gustaría conversar sobre un proyecto web.',
  '¿Estás disponible para una oportunidad laboral Full Stack?',
  'Me gustó tu portafolio, ¡conectemos!',
];

const formatNow = () =>
  new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

export const ContactWidget = () => {
  const [message, setMessage] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [showEmojiBar, setShowEmojiBar] = useState(false);
  const [templateIndex, setTemplateIndex] = useState(0);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome-1',
      sender: 'bot',
      senderName: 'Juan Diego',
      text: '¡Hola! ¿Tienes un proyecto en mente? Déjame tu nombre, tu correo y un mensaje, y te responderé lo antes posible.',
      time: formatNow(),
    },
  ]);

  const chatContainerRef = useRef<HTMLDivElement>(null);
  const { playClick } = useSound();

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [chatHistory, isSending]);

  const handleInsertTemplate = () => {
    playClick();
    const nextTemplate = QUICK_TEMPLATES[templateIndex % QUICK_TEMPLATES.length];
    setMessage(nextTemplate);
    setTemplateIndex((i) => i + 1);
  };

  const handleInsertEmoji = (emoji: string) => {
    playClick();
    setMessage((prev) => `${prev}${prev && !prev.endsWith(' ') ? ' ' : ''}${emoji} `);
    setShowEmojiBar(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedMessage || !trimmedName || !trimmedEmail) {
      toast.error('Completa tu nombre, correo y mensaje antes de enviar.');
      return;
    }

    playClick();
    const newMessageText = `Correo: ${trimmedEmail}\n\n${trimmedMessage}`;

    setChatHistory((prev) => [
      ...prev,
      {
        id: `user-${Date.now()}`,
        sender: 'user',
        senderName: trimmedName,
        text: newMessageText,
        time: formatNow(),
      },
    ]);

    setMessage('');
    setIsSending(true);

    try {
      // Configuración real con EmailJS (agregar VITE_EMAILJS_* en .env):
      /*
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: trimmedName,
          reply_to: trimmedEmail,
          message: trimmedMessage,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );
      */

      await new Promise((resolve) => window.setTimeout(resolve, 1100));

      setChatHistory((prev) => [
        ...prev,
        {
          id: `bot-${Date.now() + 1}`,
          sender: 'bot',
          senderName: 'Juan Diego',
          text: `¡Gracias por tu mensaje, ${trimmedName}! Lo he recibido y te responderé pronto a ${trimmedEmail}.`,
          time: formatNow(),
        },
      ]);

      toast.success('¡Mensaje enviado correctamente!');
      setName('');
      setEmail('');
    } catch {
      toast.error('No se pudo enviar el mensaje. Inténtalo de nuevo más tarde.');
    } finally {
      setIsSending(false);
    }
  };

  const canSubmit = Boolean(message.trim() && name.trim() && email.trim() && !isSending);

  return (
    <div className="discord-card overflow-hidden flex flex-col h-[520px]">
      {/* Channel Header */}
      <div
        className="h-12 border-b flex items-center px-4 shrink-0"
        style={{
          borderColor: 'var(--border-palette)',
          backgroundColor: 'var(--bg-secondary)',
        }}
      >
        <Hash className="w-5 h-5 text-muted-foreground mr-2 shrink-0" aria-hidden="true" />
        <h2 className="font-bold text-foreground">contacto</h2>
        <div
          className="mx-3 w-px h-5 shrink-0"
          style={{ backgroundColor: 'var(--border-palette)' }}
          aria-hidden="true"
        />
        <span className="text-xs sm:text-sm font-medium text-muted-foreground truncate">
          Envíame un mensaje para colaborar
        </span>
      </div>

      {/* Chat History */}
      <div
        ref={chatContainerRef}
        className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar"
        style={{ backgroundColor: 'var(--bg-main)' }}
      >
        {chatHistory.map((chat) => {
          const initials = chat.senderName.substring(0, 2).toUpperCase();
          return (
            <div
              key={chat.id}
              className="flex gap-3.5 animate-message-appear hover:bg-white/[0.03] p-2 -mx-2 rounded-xl transition-colors duration-150"
            >
              <div className="shrink-0 pt-0.5">
                {chat.sender === 'bot' ? (
                  <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-md font-bold text-sm">
                    JD
                  </div>
                ) : (
                  <div
                    className="w-10 h-10 rounded-full border flex items-center justify-center text-foreground font-bold text-xs"
                    style={{
                      backgroundColor: 'var(--bg-tertiary)',
                      borderColor: 'var(--border-palette)',
                    }}
                  >
                    {initials}
                  </div>
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-semibold text-sm sm:text-base text-foreground">
                    {chat.senderName}
                  </span>
                  {chat.sender === 'bot' && (
                    <span className="bg-primary text-primary-foreground text-[10px] uppercase font-bold px-1.5 py-0.5 rounded inline-flex items-center leading-none">
                      BOT
                    </span>
                  )}
                  <span className="text-xs font-medium text-muted-foreground tabular-nums">
                    {chat.time}
                  </span>
                </div>
                <p className="text-sm text-foreground/90 mt-1 leading-relaxed whitespace-pre-wrap break-words">
                  {chat.text}
                </p>
              </div>
            </div>
          );
        })}

        {isSending && (
          <div className="flex items-center gap-2 text-muted-foreground font-medium text-xs ml-14 pt-1">
            <span className="inline-flex gap-1" aria-hidden="true">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-typing-dot" style={{ animationDelay: '0ms' }} />
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-typing-dot" style={{ animationDelay: '160ms' }} />
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-typing-dot" style={{ animationDelay: '320ms' }} />
            </span>
            <span>Juan Diego está escribiendo...</span>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div
        className="p-3.5 sm:p-4 shrink-0 border-t"
        style={{
          backgroundColor: 'var(--bg-main)',
          borderColor: 'color-mix(in srgb, var(--border-palette) 45%, transparent)',
        }}
      >
        <form onSubmit={handleSubmit} className="flex flex-col gap-2">
          {/* Responsive Nombre & Email — stacks vertically on small phones */}
          <div className="flex flex-col sm:flex-row gap-2">
            <label htmlFor="contact-name" className="sr-only">
              Tu Nombre
            </label>
            <input
              id="contact-name"
              type="text"
              autoComplete="name"
              placeholder="Tu Nombre"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={isSending}
              className="flex-1 min-w-0 px-3 py-2 rounded-lg text-sm text-foreground placeholder:text-muted-foreground border border-border/50 focus:outline-none focus:ring-2 focus:ring-primary transition-shadow"
              style={{ backgroundColor: 'var(--bg-tertiary)' }}
            />
            <label htmlFor="contact-email" className="sr-only">
              Tu Correo Electrónico
            </label>
            <input
              id="contact-email"
              type="email"
              autoComplete="email"
              placeholder="Tu Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isSending}
              className="flex-1 min-w-0 px-3 py-2 rounded-lg text-sm text-foreground placeholder:text-muted-foreground border border-border/50 focus:outline-none focus:ring-2 focus:ring-primary transition-shadow"
              style={{ backgroundColor: 'var(--bg-tertiary)' }}
            />
          </div>

          <div
            className="relative flex items-center rounded-xl px-2.5 py-1.5 border border-border/50 focus-within:ring-2 focus-within:ring-primary transition-shadow"
            style={{ backgroundColor: 'var(--bg-tertiary)' }}
          >
            <button
              type="button"
              onClick={handleInsertTemplate}
              disabled={isSending}
              className="pressable p-2 text-muted-foreground hover:text-foreground rounded-lg hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              title="Insertar mensaje rápido"
              aria-label="Insertar mensaje rápido"
            >
              <PlusCircle className="w-5 h-5" aria-hidden="true" />
            </button>

            <label htmlFor="contact-message" className="sr-only">
              Mensaje para el canal contacto
            </label>
            <input
              id="contact-message"
              type="text"
              placeholder="Enviar mensaje a #contacto"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              disabled={isSending}
              className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none px-2 py-1.5 min-w-0 text-sm disabled:opacity-50"
            />

            <div className="relative flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  playClick();
                  setShowEmojiBar((prev) => !prev);
                }}
                disabled={isSending}
                className="pressable p-2 text-muted-foreground hover:text-foreground rounded-lg hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                aria-label="Insertar emoji"
                aria-expanded={showEmojiBar}
                title="Insertar emoji"
              >
                <Smile className="w-5 h-5" aria-hidden="true" />
              </button>

              {showEmojiBar && (
                <div
                  className="absolute bottom-12 right-8 z-20 flex items-center gap-1 p-1.5 rounded-xl border shadow-xl animate-popover-in origin-bottom-right"
                  style={{
                    backgroundColor: 'var(--bg-secondary)',
                    borderColor: 'var(--border-palette)',
                  }}
                >
                  {QUICK_EMOJIS.map((emoji) => (
                    <button
                      key={emoji}
                      type="button"
                      onClick={() => handleInsertEmoji(emoji)}
                      className="pressable w-8 h-8 rounded-lg hover:bg-primary/15 flex items-center justify-center text-base"
                      aria-label={`Insertar ${emoji}`}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              )}

              <button
                type="submit"
                disabled={!canSubmit}
                aria-label="Enviar mensaje"
                className="pressable p-2 rounded-lg bg-primary text-primary-foreground hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
