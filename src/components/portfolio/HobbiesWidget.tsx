import {
  Gamepad2,
  Music,
  BookOpen,
  Coffee,
  Bot,
  Tv,
  SmilePlus,
  Send,
  Hash,
  ShieldCheck,
  Sparkles,
  UserCheck,
  type LucideIcon,
} from 'lucide-react';
import { useState } from 'react';
import patoGif from '@/assets/pato.webp';
import { useSound } from '@/hooks/useSound';

interface HobbyReaction {
  emoji: string;
  count: number;
  reacted: boolean;
}

interface HobbyMessage {
  id: string;
  icon: LucideIcon;
  user: string;
  roleBadge?: string;
  roleColor?: string;
  isBot?: boolean;
  isOwner?: boolean;
  message: string;
  time: string;
  color: string;
  reactions: HobbyReaction[];
}

const initialHobbies: HobbyMessage[] = [
  {
    id: 'hobby-xbox',
    icon: Gamepad2,
    user: 'Juan Diego',
    isOwner: true,
    roleBadge: 'GAMER / XBOX',
    roleColor: 'bg-[#107C41] text-white',
    message:
      '¡Gran fan de Xbox! Me apasionan los shooters competitivos y los RPGs profundos con historias envolventes.',
    time: 'Hoy a las 14:32',
    color: 'text-accent-green',
    reactions: [
      { emoji: '🎮', count: 28, reacted: false },
      { emoji: '🔥', count: 16, reacted: true },
      { emoji: '🎯', count: 9, reacted: false },
      { emoji: '🗡️', count: 7, reacted: false },
    ],
  },
  {
    id: 'hobby-music',
    icon: Music,
    user: 'Rock & Pop Bot',
    isBot: true,
    roleBadge: 'MUSIC BOT',
    roleColor: 'bg-[#d63384] text-white',
    message:
      "Soundtrack diario: Baladas de rock legendarias (Metallica, Aerosmith, Scorpions, Bon Jovi, Skid Row, Guns N' Roses) combinadas con el estilo de Bruno Mars, The Weeknd y Coldplay.",
    time: 'Hoy a las 14:35',
    color: 'text-accent-pink',
    reactions: [
      { emoji: '🎸', count: 32, reacted: true },
      { emoji: '🤘', count: 21, reacted: false },
      { emoji: '🎵', count: 18, reacted: false },
    ],
  },
  {
    id: 'hobby-books',
    icon: BookOpen,
    user: 'Juan Diego',
    isOwner: true,
    roleBadge: 'READER',
    roleColor: 'bg-[#7C3AED] text-white',
    message:
      'Gran admirador de la literatura de H. P. Lovecraft. El terror cósmico, los mitos de Cthulhu y sus misterios son una increíble fuente de inspiración.',
    time: 'Hoy a las 14:38',
    color: 'text-accent-purple',
    reactions: [
      { emoji: '📖', count: 19, reacted: false },
      { emoji: '🦑', count: 14, reacted: false },
      { emoji: '🌌', count: 10, reacted: false },
    ],
  },
  {
    id: 'hobby-coffee',
    icon: Coffee,
    user: 'CoffeeMaster',
    isBot: true,
    roleBadge: 'BARISTA',
    roleColor: 'bg-[#c26d06] text-white',
    message:
      'Adicto al café. El combustible indiscutible para cada sesión intensa de código, debug y resolución de problemas.',
    time: 'Hoy a las 14:42',
    color: 'text-accent-orange',
    reactions: [
      { emoji: '☕', count: 42, reacted: true },
      { emoji: '❤️', count: 25, reacted: false },
      { emoji: '⚡', count: 17, reacted: false },
    ],
  },
  {
    id: 'hobby-ai',
    icon: Bot,
    user: 'DevWumpus',
    isBot: true,
    roleBadge: 'AI BOT',
    roleColor: 'bg-[#5865F2] text-white',
    message:
      'Experimentar con nuevos modelos de IA autónomos y construir micro-herramientas los fines de semana.',
    time: 'Hoy a las 14:48',
    color: 'text-accent-blue',
    reactions: [
      { emoji: '🤖', count: 31, reacted: false },
      { emoji: '💻', count: 18, reacted: false },
      { emoji: '🚀', count: 15, reacted: true },
    ],
  },
  {
    id: 'hobby-series',
    icon: Tv,
    user: 'Juan Diego',
    isOwner: true,
    roleBadge: 'STREAMING',
    roleColor: 'bg-[#008f7a] text-white',
    message:
      'En mis momentos de descanso disfruto maratonear buenas series en Disney+, Netflix, Prime Video y HBO Max.',
    time: 'Hoy a las 15:05',
    color: 'text-accent-cyan',
    reactions: [
      { emoji: '🍿', count: 23, reacted: false },
      { emoji: '📺', count: 18, reacted: false },
      { emoji: '🎬', count: 12, reacted: false },
    ],
  },
];

const QUICK_ADD_EMOJIS = ['🔥', '👏', '✨', '❤️'];

export const HobbiesWidget = () => {
  const [messagesList, setMessagesList] = useState<HobbyMessage[]>(initialHobbies);
  const [inputText, setInputText] = useState('');
  const [openPickerId, setOpenPickerId] = useState<string | null>(null);
  const { playClick, playHover } = useSound();

  const toggleReaction = (messageId: string, emoji: string) => {
    playClick();
    setMessagesList((prev) =>
      prev.map((msg) => {
        if (msg.id !== messageId) return msg;
        const exists = msg.reactions.some((r) => r.emoji === emoji);
        if (exists) {
          return {
            ...msg,
            reactions: msg.reactions.map((r) =>
              r.emoji === emoji
                ? { ...r, reacted: !r.reacted, count: r.reacted ? r.count - 1 : r.count + 1 }
                : r
            ),
          };
        }
        return {
          ...msg,
          reactions: [...msg.reactions, { emoji, count: 1, reacted: true }],
        };
      })
    );
    setOpenPickerId(null);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    playClick();
    const newMessage: HobbyMessage = {
      id: `visitor-${Date.now()}`,
      icon: Sparkles,
      user: 'Tú (Visitante)',
      roleBadge: 'COMMUNITY',
      roleColor: 'bg-primary text-primary-foreground',
      message: inputText.trim(),
      time: 'Justo ahora',
      color: 'text-primary',
      reactions: [{ emoji: '👋', count: 1, reacted: true }],
    };

    setMessagesList((prev) => [...prev, newMessage]);
    setInputText('');
  };

  return (
    <div className="widget scroll-widget space-y-4">
      {/* Channel Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-border/70">
        <div className="flex items-center gap-2 min-w-0">
          <Hash className="w-5 h-5 text-muted-foreground shrink-0" aria-hidden="true" />
          <h2 className="font-bold text-foreground text-base">mis-hobbies</h2>
          <div className="h-4 w-px bg-border mx-1 hidden sm:block" aria-hidden="true" />
          <span className="text-xs text-muted-foreground hidden sm:inline truncate">
            Canal oficial de pasatiempos e intereses de Juan Diego
          </span>
        </div>
        <div
          className="flex items-center gap-1.5 text-xs text-muted-foreground font-mono px-2.5 py-1 rounded-md border border-border/50"
          style={{ backgroundColor: 'var(--bg-main)' }}
        >
          <UserCheck className="w-3.5 h-3.5 text-accent-green" aria-hidden="true" />
          <span>8 Miembros</span>
        </div>
      </div>

      {/* Welcome Banner — palette-aware */}
      <div
        className="p-4 rounded-xl border border-border/50 flex items-start gap-3"
        style={{ backgroundColor: 'var(--bg-main)' }}
      >
        <div className="w-11 h-11 rounded-2xl bg-primary/15 flex items-center justify-center shrink-0">
          <Hash className="w-6 h-6 text-primary" aria-hidden="true" />
        </div>
        <div>
          <h3 className="text-base sm:text-lg font-bold text-foreground">
            ¡Bienvenido a #mis-hobbies!
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mt-0.5">
            Este es el inicio del canal{' '}
            <span className="font-semibold text-foreground">#mis-hobbies</span>. Aquí
            comparto las actividades, pasiones y gustos que disfruto en mi tiempo libre.
          </p>
        </div>
      </div>

      {/* Chat Messages — clean CSS entrance without resetting prior messages */}
      <div className="space-y-3">
        {messagesList.map((hobby) => {
          const isRightSide = Boolean(hobby.isOwner || hobby.user.includes('Tú'));
          const Icon = hobby.icon;

          return (
            <div
              key={hobby.id}
              className={`animate-message-appear group flex gap-3 px-3 py-2.5 rounded-xl border border-transparent hover:border-border/60 hover:bg-[var(--bg-main)]/55 transition-colors duration-150 relative ${
                isRightSide ? 'flex-row-reverse text-right' : 'flex-row text-left'
              }`}
            >
              {/* Animated pato avatar (cached 260KB optimized WebP from ProfileCard) */}
              <div className="relative shrink-0 w-10 h-10 mt-0.5">
                <div className="w-full h-full rounded-full overflow-hidden bg-secondary ring-2 ring-border/70">
                  <img
                    src={patoGif}
                    alt={hobby.user}
                    width={40}
                    height={40}
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div
                  className={`absolute -bottom-1 ${
                    isRightSide ? '-left-1' : '-right-1'
                  } w-5 h-5 rounded-full flex items-center justify-center z-10 border border-border/60`}
                  style={{
                    backgroundColor: 'var(--bg-main)',
                    boxShadow: '0 0 0 2px var(--bg-secondary)',
                  }}
                >
                  <Icon className={`w-3 h-3 ${hobby.color}`} aria-hidden="true" />
                </div>
              </div>

              {/* Message Bubble */}
              <div className={`flex-1 min-w-0 max-w-[88%] ${isRightSide ? 'items-end' : 'items-start'}`}>
                <div
                  className={`flex items-center gap-2 mb-1 flex-wrap ${
                    isRightSide ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <span className="font-semibold text-sm text-foreground">
                    {hobby.user}
                  </span>

                  {hobby.roleBadge && (
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider inline-flex items-center gap-1 leading-none ${
                        hobby.roleColor ?? 'bg-primary text-primary-foreground'
                      }`}
                    >
                      {hobby.isOwner && <ShieldCheck className="w-2.5 h-2.5" aria-hidden="true" />}
                      {hobby.isBot && <Bot className="w-2.5 h-2.5" aria-hidden="true" />}
                      {hobby.roleBadge}
                    </span>
                  )}

                  <span className="text-xs text-muted-foreground">{hobby.time}</span>
                </div>

                {/* Bubble surface reacts to active palette */}
                <div
                  className={`inline-block p-3 rounded-2xl text-sm leading-relaxed border text-foreground ${
                    isRightSide ? 'rounded-tr-sm' : 'rounded-tl-sm'
                  }`}
                  style={
                    isRightSide
                      ? {
                          backgroundColor: 'hsl(var(--primary) / 0.14)',
                          borderColor: 'hsl(var(--primary) / 0.35)',
                        }
                      : {
                          backgroundColor: 'var(--bg-main)',
                          borderColor: 'color-mix(in srgb, var(--border-palette) 60%, transparent)',
                        }
                  }
                >
                  <p>{hobby.message}</p>
                </div>

                {/* Interactive Reactions + Touch-accessible Add Button */}
                <div
                  className={`relative flex flex-wrap items-center gap-1.5 mt-2 ${
                    isRightSide ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {hobby.reactions.map((reaction) => (
                    <button
                      key={reaction.emoji}
                      type="button"
                      onClick={() => toggleReaction(hobby.id, reaction.emoji)}
                      onMouseEnter={playHover}
                      aria-pressed={reaction.reacted}
                      aria-label={`Reacción ${reaction.emoji}: ${reaction.count}`}
                      className={`pressable inline-flex items-center gap-1.5 px-2.5 py-1 min-h-[32px] rounded-lg border text-xs font-bold tabular-nums focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                        reaction.reacted
                          ? 'bg-primary/15 border-primary/70 text-foreground'
                          : 'bg-[var(--bg-main)] border-border/50 text-muted-foreground hover:border-primary/50 hover:text-foreground'
                      }`}
                    >
                      <span className="text-sm leading-none" aria-hidden="true">
                        {reaction.emoji}
                      </span>
                      <span>{reaction.count}</span>
                    </button>
                  ))}

                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => {
                        playClick();
                        setOpenPickerId((prev) => (prev === hobby.id ? null : hobby.id));
                      }}
                      aria-label="Añadir reacción al mensaje"
                      aria-expanded={openPickerId === hobby.id}
                      className="pressable inline-flex items-center justify-center w-8 h-8 rounded-lg border border-border/50 bg-[var(--bg-main)] text-muted-foreground hover:text-foreground hover:border-primary/50 sm:opacity-60 sm:group-hover:opacity-100 transition-opacity duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <SmilePlus className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>

                    {openPickerId === hobby.id && (
                      <div
                        className={`absolute bottom-10 ${
                          isRightSide ? 'right-0 origin-bottom-right' : 'left-0 origin-bottom-left'
                        } z-20 flex items-center gap-1 p-1.5 rounded-xl border shadow-xl animate-popover-in`}
                        style={{
                          backgroundColor: 'var(--bg-secondary)',
                          borderColor: 'var(--border-palette)',
                        }}
                      >
                        {QUICK_ADD_EMOJIS.map((emoji) => (
                          <button
                            key={emoji}
                            type="button"
                            onClick={() => toggleReaction(hobby.id, emoji)}
                            className="pressable w-8 h-8 rounded-lg hover:bg-primary/15 flex items-center justify-center text-base"
                            aria-label={`Reaccionar con ${emoji}`}
                          >
                            {emoji}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive message composer */}
      <form onSubmit={handleSendMessage} className="mt-4">
        <div
          className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl border border-border/60 focus-within:ring-2 focus-within:ring-primary transition-shadow"
          style={{ backgroundColor: 'var(--bg-main)' }}
        >
          <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 ring-1 ring-border">
            <img
              src={patoGif}
              alt="Tu avatar"
              width={32}
              height={32}
              className="w-full h-full object-cover"
            />
          </div>
          <label htmlFor="hobbies-input" className="sr-only">
            Escribe un mensaje en mis hobbies
          </label>
          <input
            id="hobbies-input"
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Escribe un mensaje en #mis-hobbies..."
            className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none min-w-0"
          />
          <button
            type="submit"
            disabled={!inputText.trim()}
            aria-label="Enviar mensaje"
            className="pressable p-2 rounded-lg bg-primary text-primary-foreground hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </form>

      {/* Typing Indicator */}
      <div className="flex items-center gap-2 px-2 py-1 text-xs text-muted-foreground font-medium">
        <div className="flex gap-1 items-center h-3" aria-hidden="true">
          <span
            className="w-1.5 h-1.5 rounded-full bg-primary animate-typing-dot"
            style={{ animationDelay: '0ms' }}
          />
          <span
            className="w-1.5 h-1.5 rounded-full bg-accent-pink animate-typing-dot"
            style={{ animationDelay: '180ms' }}
          />
          <span
            className="w-1.5 h-1.5 rounded-full bg-accent-yellow animate-typing-dot"
            style={{ animationDelay: '360ms' }}
          />
        </div>
        <span>
          <strong className="text-foreground">Juan Diego</strong> y{' '}
          <strong className="text-foreground">DevWumpus</strong> están activos en el canal
        </span>
      </div>
    </div>
  );
};
