import { Gamepad2, Music, BookOpen, Coffee, Bot, Tv, Smile, Send, Hash, ShieldCheck, Sparkles, UserCheck } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import patoGif from '@/assets/pato.webp';

interface HobbyMessage {
  icon: any;
  user: string;
  roleBadge?: string;
  roleColor?: string;
  isBot?: boolean;
  isOwner?: boolean;
  message: string;
  time: string;
  color: string;
  image?: string;
  reactions: { emoji: string; count: number }[];
}

const initialHobbies: HobbyMessage[] = [
  {
    icon: Gamepad2,
    user: 'Juan Diego',
    isOwner: true,
    roleBadge: 'GAMER / XBOX',
    roleColor: 'bg-[#107C41]', // Xbox Green
    message: '¡Gran fan de Xbox! 🎮 Me apasionan los shooters competitivos 🎯 y los RPGs profundos con historias envolventes 🗡️✨',
    time: 'Hoy a las 14:32',
    color: 'text-accent-green',
    reactions: [
      { emoji: '🎮', count: 28 },
      { emoji: '🔥', count: 16 },
      { emoji: '🎯', count: 9 },
      { emoji: '🗡️', count: 7 },
    ],
  },
  {
    icon: Music,
    user: 'Rock & Pop Bot',
    isBot: true,
    roleBadge: 'MUSIC BOT',
    roleColor: 'bg-[#eb459e]',
    message: 'Soundtrack diario 🎧: Baladas de rock legendarias 🎸 (Metallica, Aerosmith, Scorpions, Bon Jovi, Skid Row, Guns N\' Roses 🤘) combinadas con el estilo de Bruno Mars, The Weeknd y Coldplay 🎤✨',
    time: 'Hoy a las 14:35',
    color: 'text-accent-pink',
    reactions: [
      { emoji: '🎸', count: 32 },
      { emoji: '🤘', count: 21 },
      { emoji: '🎵', count: 18 },
      { emoji: '✨', count: 12 },
    ],
  },
  {
    icon: BookOpen,
    user: 'Juan Diego',
    isOwner: true,
    roleBadge: 'READER',
    roleColor: 'bg-[#7C3AED]',
    message: 'Gran admirador de la literatura de H. P. Lovecraft 📚. El terror cósmico, los mitos de Cthulhu y sus misterios son una increíble fuente de inspiración 🌌🦑',
    time: 'Hoy a las 14:38',
    color: 'text-accent-purple',
    reactions: [
      { emoji: '📖', count: 19 },
      { emoji: '🦑', count: 14 },
      { emoji: '🌌', count: 10 },
      { emoji: '📜', count: 6 },
    ],
  },
  {
    icon: Coffee,
    user: 'CoffeeMaster',
    isBot: true,
    roleBadge: 'BARISTA',
    roleColor: 'bg-[#d97706]',
    message: 'Adicto al café ☕. El combustible indiscutible ⚡ para cada sesión intensa de código, debug y resolución de problemas 💻.',
    time: 'Hoy a las 14:42',
    color: 'text-accent-orange',
    reactions: [
      { emoji: '☕', count: 42 },
      { emoji: '❤️', count: 25 },
      { emoji: '⚡', count: 17 },
      { emoji: '🔥', count: 14 },
    ],
  },
  {
    icon: Bot,
    user: 'DevWumpus',
    isBot: true,
    roleBadge: 'AI BOT',
    roleColor: 'bg-[#5865F2]',
    message: 'Experimentar con nuevos modelos de IA autónomos 🤖 y construir micro-herramientas los fines de semana 🛠️🚀',
    time: 'Hoy a las 14:48',
    color: 'text-accent-blue',
    reactions: [
      { emoji: '🤖', count: 31 },
      { emoji: '💻', count: 18 },
      { emoji: '🚀', count: 15 },
      { emoji: '🛠️', count: 9 },
    ],
  },
  {
    icon: Tv,
    user: 'Juan Diego',
    isOwner: true,
    roleBadge: 'STREAMING',
    roleColor: 'bg-[#00c2a8]',
    message: 'En mis momentos de descanso disfruto maratonear buenas series 🎬 en Disney+, Netflix, Prime Video y HBO Max 📺🍿',
    time: 'Hoy a las 15:05',
    color: 'text-accent-cyan',
    reactions: [
      { emoji: '🍿', count: 23 },
      { emoji: '📺', count: 18 },
      { emoji: '🎬', count: 12 },
      { emoji: '⭐', count: 8 },
    ],
  },
];

export const HobbiesWidget = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [messagesList, setMessagesList] = useState<HobbyMessage[]>(initialHobbies);
  const [visibleMessages, setVisibleMessages] = useState<number[]>([]);
  const [inputText, setInputText] = useState('');

  useEffect(() => {
    // Animate messages appearing smoothly
    messagesList.forEach((_, index) => {
      setTimeout(() => {
        setVisibleMessages(prev => [...new Set([...prev, index])]);
      }, index * 250);
    });
  }, [messagesList.length]);

  useEffect(() => {
    if (containerRef.current) {
      const messages = containerRef.current.querySelectorAll('.chat-message-animate');

      gsap.set(messages, { autoAlpha: 0, y: 15, scale: 0.98 });

      messages.forEach((msg, index) => {
        if (visibleMessages.includes(index)) {
          gsap.to(msg, {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.4,
            ease: 'back.out(1.2)',
            overwrite: 'auto'
          });
        }
      });
    }
  }, [visibleMessages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMessage: HobbyMessage = {
      icon: Sparkles,
      user: 'Tú (Visitante)',
      roleBadge: 'COMMUNITY',
      roleColor: 'bg-[#00c2a8]',
      message: inputText.trim(),
      time: 'Justo ahora',
      color: 'text-accent-cyan',
      reactions: [{ emoji: '👋', count: 1 }],
    };

    setMessagesList(prev => [...prev, newMessage]);
    setInputText('');
  };

  return (
    <div className="widget scroll-widget space-y-4">
      {/* Channel Header bar */}
      <div className="flex items-center justify-between pb-3 mb-2 border-b border-border">
        <div className="flex items-center gap-2">
          <Hash className="w-5 h-5 text-muted-foreground" />
          <span className="font-bold text-foreground text-base">mis-hobbies</span>
          <div className="h-4 w-px bg-border mx-1" />
          <span className="text-xs text-muted-foreground hidden sm:inline">
            Canal oficial de pasatiempos e intereses de Juan Diego
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-mono bg-secondary/50 px-2 py-1 rounded-md">
          <UserCheck className="w-3.5 h-3.5 text-accent-green" />
          <span>8 Miembros</span>
        </div>
      </div>

      {/* Discord Welcome Banner */}
      <div className="p-4 rounded-xl bg-secondary/40 border border-white/5 flex items-start gap-3">
        <div className="w-12 h-12 rounded-2xl bg-[#5865F2]/20 flex items-center justify-center shrink-0">
          <Hash className="w-7 h-7 text-[#5865F2]" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
            ¡Bienvenido a #mis-hobbies!
          </h2>
          <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">
            Este es el inicio del canal <span className="font-bold text-foreground">#mis-hobbies</span>. Aquí comparto las actividades, pasiones y proyectos personales que desarrollo en mi tiempo libre.
          </p>
        </div>
      </div>

      {/* Chat Messages */}
      <div ref={containerRef} className="space-y-3">
        {messagesList.map((hobby, index) => {
          const isRightSide = hobby.isOwner || hobby.user.includes('Tú');

          return (
            <div
              key={index}
              className={`chat-message-animate group flex gap-3.5 px-3.5 py-3 hover:bg-[#2e3035]/60 transition-all duration-200 relative opacity-0 rounded-xl border border-transparent hover:border-white/5 ${
                isRightSide ? 'flex-row-reverse text-right' : 'flex-row text-left'
              }`}
            >
              {/* Avatar con contorno circular perfecto y resaltado */}
              <div className="relative shrink-0 w-10 h-10 mt-0.5">
                <div className="w-full h-full rounded-full overflow-hidden bg-secondary ring-2 ring-white/10 group-hover:ring-[#5865F2]/60 transition-all shadow-md">
                  <img src={patoGif} alt={hobby.user} className="w-full h-full object-cover" />
                </div>
                {/* Badge del icono circular con borde nítido e iluminado */}
                <div
                  className={`absolute -bottom-1 ${
                    isRightSide ? '-left-1' : '-right-1'
                  } w-5 h-5 rounded-full bg-[#1e1f22] flex items-center justify-center ring-[2.5px] ring-[#2b2d31] z-10 shadow-lg border border-white/10`}
                >
                  <hobby.icon className={`w-3 h-3 ${hobby.color}`} />
                </div>
              </div>

              {/* Message Content Bubble */}
              <div className={`flex-1 min-w-0 max-w-[85%] ${isRightSide ? 'items-end' : 'items-start'}`}>
                {/* Header info */}
                <div className={`flex items-center gap-2 mb-1 flex-wrap ${isRightSide ? 'justify-end' : 'justify-start'}`}>
                  <span className="font-semibold text-sm text-foreground hover:underline cursor-pointer">
                    {hobby.user}
                  </span>

                  {/* Discord Role Badge */}
                  {hobby.roleBadge && (
                    <span
                      className={`text-[9px] font-extrabold px-1.5 py-0.2 rounded text-white ${
                        hobby.roleColor || 'bg-[#5865F2]'
                      } uppercase tracking-wider flex items-center gap-0.5 shadow-sm`}
                    >
                      {hobby.isOwner && <ShieldCheck className="w-2.5 h-2.5" />}
                      {hobby.isBot && <Bot className="w-2.5 h-2.5" />}
                      {hobby.roleBadge}
                    </span>
                  )}

                  <span className="text-[11px] text-muted-foreground font-medium">{hobby.time}</span>
                </div>

                {/* Message Box */}
                <div
                  className={`inline-block p-3 rounded-2xl text-[14px] leading-relaxed shadow-md border ${
                    isRightSide
                      ? 'bg-[#5865F2]/15 text-[#dbdee1] border-[#5865F2]/30 rounded-tr-none'
                      : 'bg-[#2b2d31]/90 text-[#dbdee1] border-white/5 rounded-tl-none'
                  }`}
                >
                  <p>{hobby.message}</p>

                  {/* Optional Image Attachment */}
                  {hobby.image && (
                    <div className="mt-2.5 max-w-[360px] rounded-xl overflow-hidden border border-[#1e1f22] hover:border-[#5865f2]/50 transition-colors shadow-lg">
                      <img
                        src={hobby.image}
                        alt="Chat attachment"
                        className="w-full h-auto object-cover cursor-pointer hover:opacity-95 transition-opacity"
                        loading="lazy"
                      />
                    </div>
                  )}
                </div>

                {/* Reactions */}
                <div className={`flex flex-wrap gap-1.5 mt-2 ${isRightSide ? 'justify-end' : 'justify-start'}`}>
                  {hobby.reactions.map((reaction, rIndex) => (
                    <button
                      key={rIndex}
                      onClick={(e) => {
                        const el = e.currentTarget;
                        el.classList.add('animate-pop-reaction');
                        gsap.to(el, {
                          scale: 1.25,
                          duration: 0.15,
                          yoyo: true,
                          repeat: 1,
                          ease: 'back.out(2)',
                        });
                        setTimeout(() => el.classList.remove('animate-pop-reaction'), 400);
                      }}
                      className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#2b2d31] border border-white/5 hover:border-[#5865f2] hover:bg-[#35373c] transition-all text-sm group/reaction"
                    >
                      <span className="group-hover/reaction:scale-110 transition-transform">{reaction.emoji}</span>
                      <span className="text-xs font-bold text-[#b5bac1] group-hover/reaction:text-white transition-colors">
                        {reaction.count}
                      </span>
                    </button>
                  ))}
                  <button className="opacity-0 group-hover:opacity-100 flex items-center px-2 py-1 rounded-lg bg-[#2b2d31] hover:bg-[#5865F2] transition-all duration-200">
                    <Smile className="w-3.5 h-3.5 text-[#b5bac1] hover:text-white" />
                  </button>
                </div>
              </div>

              {/* Message Actions on hover */}
              <div
                className={`absolute -top-3 hidden group-hover:flex items-center gap-0.5 bg-[#313338] border border-[#1e1f22] rounded-md p-1 shadow-xl z-20 ${
                  isRightSide ? 'left-4' : 'right-4'
                }`}
              >
                <button className="p-1 hover:bg-[#35373c] rounded text-[#b5bac1] hover:text-white">
                  <Smile className="w-3.5 h-3.5" />
                </button>
                <button className="p-1 hover:bg-[#35373c] rounded text-[#b5bac1] hover:text-white">
                  <Bot className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Input de mensaje interactivo real */}
      <form onSubmit={handleSendMessage} className="mt-4">
        <div className="flex items-center gap-3 px-4 py-3 bg-[#383a40] rounded-xl border border-[#1e1f22] focus-within:border-[#5865F2] transition-colors shadow-inner">
          <div className="w-7 h-7 rounded-full overflow-hidden shrink-0 ring-2 ring-white/10">
            <img src={patoGif} alt="Tu avatar" className="w-full h-full object-cover" />
          </div>
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Escribe un mensaje en #mis-hobbies..."
            className="flex-1 bg-transparent text-sm text-foreground placeholder:text-[#72767d] outline-none font-medium"
          />
          <button
            type="submit"
            className="p-1.5 rounded-lg bg-[#5865F2] hover:bg-[#4752C4] text-white transition-all transform active:scale-95 disabled:opacity-50"
            disabled={!inputText.trim()}
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </form>

      {/* Typing Indicator */}
      <div className="flex items-center gap-2 px-3 py-1 text-xs text-muted-foreground font-medium">
        <div className="flex gap-1 items-center h-3">
          <span className="w-1.5 h-1.5 bg-[#5865F2] rounded-full animate-[bounce_1s_infinite_0ms]" />
          <span className="w-1.5 h-1.5 bg-[#eb459e] rounded-full animate-[bounce_1s_infinite_200ms]" />
          <span className="w-1.5 h-1.5 bg-[#f0b232] rounded-full animate-[bounce_1s_infinite_400ms]" />
        </div>
        <span><strong className="text-foreground">Juan Diego</strong> y <strong className="text-foreground">DevWumpus</strong> están escribiendo<span className="animate-pulse">...</span></span>
      </div>
    </div>
  );
};

