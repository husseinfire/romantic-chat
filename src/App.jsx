import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ===== Floating Hearts Background =====
const FloatingHearts = () => {
  const hearts = ['❤️', '💕', '💖', '💗', '🌸', '✨', '💘', '💝'];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {Array.from({ length: 35 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-xl md:text-2xl opacity-20"
          initial={{
            x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
            y: (typeof window !== 'undefined' ? window.innerHeight : 800) + 50,
            rotate: Math.random() * 360,
            scale: 0.3 + Math.random() * 0.7,
          }}
          animate={{
            y: -100,
            rotate: Math.random() * 720 + 360,
          }}
          transition={{
            duration: 12 + Math.random() * 16,
            repeat: Infinity,
            delay: Math.random() * 15,
            ease: 'linear',
          }}
          style={{ left: `${Math.random() * 100}%` }}
        >
          {hearts[Math.floor(Math.random() * hearts.length)]}
        </motion.div>
      ))}
    </div>
  );
};

// ===== Background Gradient Orbs =====
const BgOrbs = () => (
  <div className="fixed inset-0 overflow-hidden pointer-events-none">
    <motion.div
      animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
      transition={{ duration: 20, repeat: Infinity }}
      className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-pink-500/20 rounded-full blur-3xl"
    />
    <motion.div
      animate={{ scale: [1, 1.3, 1], rotate: [0, -90, 0] }}
      transition={{ duration: 25, repeat: Infinity }}
      className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-rose-500/20 rounded-full blur-3xl"
    />
    <motion.div
      animate={{ scale: [1, 1.1, 1], x: [0, 80, 0] }}
      transition={{ duration: 15, repeat: Infinity }}
      className="absolute top-2/5 left-1/3 w-1/3 h-1/3 bg-red-500/20 rounded-full blur-3xl"
    />
    <motion.div
      animate={{ scale: [1, 1.4, 1], y: [0, -60, 0] }}
      transition={{ duration: 18, repeat: Infinity }}
      className="absolute top-1/3 right-1/4 w-1/4 h-1/4 bg-purple-500/15 rounded-full blur-3xl"
    />
  </div>
);

// ===== Intro Screen =====
const IntroScreen = ({ onYes }) => {
  const [noStyle, setNoStyle] = useState({ x: 220, y: 0 });
  const [isEscaping, setIsEscaping] = useState(false);
  const [tauntFace, setTauntFace] = useState('😛');
  const [showSpeedLines, setShowSpeedLines] = useState(false);
  const noRef = useRef(null);
  const containerRef = useRef(null);
  const tauntFaces = ['😛', '😜', '🤪', '😝', '👅', '🤣', '😏', '🫣'];

  const escapeNo = useCallback((mouseX, mouseY) => {
    if (!noRef.current || !containerRef.current) return;
    const btn = noRef.current.getBoundingClientRect();
    const cont = containerRef.current.getBoundingClientRect();

    // Available area inside container
    const pad = 10;
    const maxX = cont.width - btn.width - pad * 2;
    const maxY = cont.height - btn.height - pad * 2;
    if (maxX <= 0 || maxY <= 0) return;

    const newX = Math.random() * maxX;
    const newY = Math.random() * maxY;

    setNoStyle({ x: newX, y: newY });
    setIsEscaping(true);
    setTauntFace(tauntFaces[Math.floor(Math.random() * tauntFaces.length)]);
    setShowSpeedLines(true);
    setTimeout(() => setShowSpeedLines(false), 300);
    setTimeout(() => setIsEscaping(false), 600);
  }, []);

  // Track mouse to escape when close
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!noRef.current) return;
      const rect = noRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      if (Math.sqrt(dx * dx + dy * dy) < 160) {
        escapeNo(e.clientX, e.clientY);
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [escapeNo]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative z-10 flex items-center justify-center min-h-screen px-4 py-8"
    >
      <motion.div
        initial={{ y: -40, opacity: 0, scale: 0.95 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.8, type: 'spring' }}
        className="relative"
        ref={containerRef}
      >
        <div className="relative glass-card p-8 md:p-12 max-w-xl w-full text-center overflow-visible">
          {/* Glow ring */}
          <motion.div
            animate={{ scale: [1, 1.05, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute -inset-4 bg-gradient-to-r from-pink-500/20 via-rose-500/20 to-red-500/20 rounded-[40px] blur-xl -z-10"
          />

          {/* Kiss icon */}
          <motion.div
            animate={{ rotate: [0, -15, 15, -15, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-6xl md:text-7xl mb-4"
          >
            💋
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-2xl md:text-4xl font-bold gradient-text mb-6 leading-tight"
          >
            ¿Me das un besito? 🥺💋
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-pink-200/60 text-sm md:text-base mb-8"
          >
            Una canción te está esperando para conversar contigo 🎵💕
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="relative flex flex-col items-center mb-6"
            style={{ minHeight: '150px' }}
          >
            {/* Sí Button */}
            <motion.button
              whileHover={{ scale: 1.08, boxShadow: '0 0 40px rgba(255, 105, 180, 0.5)' }}
              whileTap={{ scale: 0.95 }}
              onClick={onYes}
              className="px-10 py-5 bg-gradient-to-r from-pink-500 via-rose-500 to-red-500 text-white text-xl md:text-2xl font-bold rounded-2xl shadow-xl hover:shadow-2xl transition-shadow"
            >
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="inline-block"
              >
                Sí 💘
              </motion.span>
            </motion.button>

            {/* No Button (absolute within container) */}
            <motion.button
              ref={noRef}
              animate={{
                left: noStyle.x,
                top: noStyle.y,
              }}
              transition={{ type: 'spring', stiffness: 350, damping: 22 }}
              className="absolute px-8 py-5 bg-gradient-to-r from-gray-500/80 to-gray-600/80 text-white text-lg md:text-xl font-bold rounded-2xl shadow-lg cursor-default"
              style={{ left: 0, top: 0, whiteSpace: 'nowrap' }}
            >
              No 😭
            </motion.button>

            {/* Running feet */}
            <AnimatePresence>
              {isEscaping && (
                <motion.div
                  key="feet"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0 }}
                  className="absolute text-2xl"
                  style={{
                    left: noStyle.x - 40,
                    top: noStyle.y + 18,
                    pointerEvents: 'none',
                  }}
                >
                  <motion.span
                    animate={{ x: [-4, 4, -4] }}
                    transition={{ duration: 0.12, repeat: Infinity }}
                  >
                    👟
                  </motion.span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Taunt face */}
            <AnimatePresence>
              {isEscaping && (
                <motion.div
                  key="taunt"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0 }}
                  className="absolute text-3xl"
                  style={{
                    left: noStyle.x + 120,
                    top: noStyle.y - 15,
                    pointerEvents: 'none',
                  }}
                >
                  <motion.span
                    animate={{ y: [0, -8, 0], rotate: [-5, 5, -5] }}
                    transition={{ duration: 0.3, repeat: Infinity }}
                  >
                    {tauntFace}
                  </motion.span>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Comic text */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="text-pink-300/70 text-sm md:text-base font-medium"
          >
            ⚠️ El botón "No" tiene miedo del mouse 😂
          </motion.p>

          {/* Speed lines */}
          <AnimatePresence>
            {showSpeedLines && (
              <>
                <motion.div
                  key="s1"
                  initial={{ opacity: 0.7, scaleX: 1 }}
                  animate={{ opacity: 0, scaleX: 0.3, x: -40 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="absolute top-1/2 left-0 w-8 h-0.5 bg-gradient-to-r from-pink-400/50 to-transparent rounded-full"
                />
                <motion.div
                  key="s2"
                  initial={{ opacity: 0.7, scaleX: 1 }}
                  animate={{ opacity: 0, scaleX: 0.3, x: -40 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25, delay: 0.05 }}
                  className="absolute top-1/2 left-4 w-6 h-0.5 bg-gradient-to-r from-rose-400/50 to-transparent rounded-full"
                />
              </>
            )}
          </AnimatePresence>

          {/* Sparkle particles on Sí button glow */}
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2">
            <motion.div
              animate={{ opacity: [0, 0.5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-pink-300/40 text-xs"
            >
              ✨ Haz clic si eres valiente ✨
            </motion.div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

// ===== Chat Message =====
const ChatMessage = ({ message, isUser, delay, isLast }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.4, type: 'spring' }}
      className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-3`}
    >
      <motion.div
        whileHover={{ scale: 1.02 }}
        className={`max-w-[85%] md:max-w-[75%] p-3.5 md:p-4 rounded-2xl shadow-lg ${
          isUser
            ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-br-md'
            : 'bg-white/10 backdrop-blur-md border border-white/10 text-white/90 rounded-bl-md'
        }`}
      >
        <p className="text-sm md:text-base leading-relaxed">{message}</p>
        <span className="text-[10px] md:text-xs opacity-50 mt-1.5 block">
          {new Date().toLocaleTimeString('es-ES', {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </span>
      </motion.div>
    </motion.div>
  );
};

// ===== Typing Indicator =====
const TypingIndicator = () => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    className="flex justify-start mb-3"
  >
    <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl rounded-bl-md px-5 py-3.5">
      <div className="flex gap-1.5">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
            className="w-2 h-2 bg-pink-400/60 rounded-full"
          />
        ))}
      </div>
    </div>
  </motion.div>
);

// ===== Chat Screen =====
const ChatScreen = ({ onBack }) => {
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const audioRef = useRef(null);
  const chatEndRef = useRef(null);
  const songIdxRef = useRef(0);

  const songReplies = [
    'Vente, mi amor 💕 Hoy desperté con ganas de verte…',
    'Tus caricias han dañado mi mente, ey ✨',
    'Solo para mí hoy quiero tenerte 🌸',
    'Contigo he tenido suerte 🍀',
    'No me mires así, que yo no soy de acero 💫',
    'Me pierdo en tus ojos, vuelvo a estar en cero 🌙',
    'Pienso en esos labios y me acelero 😘',
    'Mira, baby, que no me enamoro, pero… 💕',
    'Tú me lo haces fácil, mi amor ❤️',
    'No perdamos más tiempo, quiero sentir tu cuerpo ✨',
    'Bien lento… 💫',
    'Es algo que no puedo evitar, las 24/7 pensarte 💗',
    'Me tocas, comienzo a temblar 🌸',
    'Acaríciame por todas partes 💕',
    'Solo perdámonos por hoy, que no importe na\' 🌙',
    'Entremos a la habitación sin pensar en el mañana ✨',
    'No puedo evitarlo, me muero con solo imaginarlo 💗',
    'Tu cuerpo me tiene delirando 🔥',
    'De repente, te estoy extrañando 🌙',
    'Y es que no puedo evitarlo 💕',
  ];

  // Auto-scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Auto-play music and send intro messages
  useEffect(() => {
    // Auto-start music
    if (audioRef.current) {
      audioRef.current.volume = 0.3;
      audioRef.current.play().catch(() => {});
    }

    // Send intro messages with delays
    const introMessages = [
      { text: '🎵 *la música comienza a sonar*', delay: 500 },
    ];

    introMessages.forEach((m) => {
      setTimeout(() => {
        setMessages((prev) => [...prev, { text: m.text, isUser: false }]);
      }, m.delay);
    });

    // Start auto-chat with song lyrics
    const timers = [];
    for (let i = 0; i < 4; i++) {
      const delay = 2500 + i * 3000;
      timers.push(
        setTimeout(() => {
          const idx = songIdxRef.current % songReplies.length;
          songIdxRef.current++;
          setIsTyping(true);
          setTimeout(() => {
            setIsTyping(false);
            setMessages((prev) => [
              ...prev,
              { text: songReplies[idx], isUser: false },
            ]);
          }, 1500);
        }, delay),
      );
    }

    // Mark intro as done after first auto messages
    setTimeout(() => setIntroDone(true), 13000);

    return () => timers.forEach(clearTimeout);
  }, []);

  const getNextSongReply = () => {
    const idx = songIdxRef.current % songReplies.length;
    songIdxRef.current++;
    return songReplies[idx];
  };

  const handleSendMessage = () => {
    if (!inputText.trim()) return;
    const userMsg = inputText.trim();
    setInputText('');
    setMessages((prev) => [...prev, { text: userMsg, isUser: true }]);

    // Bot types and replies
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      const reply = getNextSongReply();
      setMessages((prev) => [...prev, { text: reply, isUser: false }]);
    }, 1000 + Math.random() * 1200);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSendMessage();
  };

  // Popup message variants
  const popupMessages = [
    {
      title: '¡La canción te contesta! 🎤',
      text: 'Tú me lo haces fácil, mi amor… No perdamos más tiempo, quiero sentir tu cuerpo bien lento 💋',
    },
    {
      title: '🎵 Ella te quiere decir algo…',
      text: 'Me pierdo en tus ojos, vuelvo a estar en cero. Pienso en esos labios y me acelero 😘🔥',
    },
    {
      title: '💕 La canción susurra…',
      text: 'Es algo que no puedo evitar, las 24/7 pensarte. Acaríciame por todas partes 🌸',
    },
  ];

  const handleTalkToSong = () => {
    const popup = popupMessages[Math.floor(Math.random() * popupMessages.length)];
    setShowPopup(popup);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative z-10 flex items-center justify-center min-h-screen px-4 py-8"
    >
      <motion.div
        initial={{ y: 40, opacity: 0, scale: 0.95 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, type: 'spring' }}
        className="w-full max-w-xl"
      >
        <div className="glass-card flex flex-col overflow-hidden h-[75vh] md:h-[650px]">
          {/* Header */}
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="p-4 border-b border-white/10 flex items-center gap-3 shrink-0"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              className="w-11 h-11 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 flex items-center justify-center text-lg shrink-0"
            >
              🎵
            </motion.div>
            <div className="min-w-0">
              <h2 className="text-white font-bold text-base md:text-lg truncate">
                Tú Me Lo Haces Fácil
              </h2>
              <p className="text-pink-200/70 text-xs md:text-sm truncate">
                María Becerra 💕
              </p>
            </div>
            <div className="ml-auto flex items-center gap-2 shrink-0">
              <motion.div
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-2.5 h-2.5 rounded-full bg-green-400"
              />
              <span className="text-[10px] md:text-xs text-green-400/70 font-medium">
        En línea
              </span>
            </div>
          </motion.div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-1 custom-scrollbar">
            {messages.map((msg, i) => (
              <ChatMessage
                key={i}
                message={msg.text}
                isUser={msg.isUser}
                delay={0.05}
                isLast={i === messages.length - 1}
              />
            ))}

            <AnimatePresence>{isTyping && <TypingIndicator />}</AnimatePresence>
            <div ref={chatEndRef} />
          </div>

          {/* Input */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="p-4 border-t border-white/10 shrink-0"
          >
            <div className="flex gap-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Escribe algo romántico... 💕"
                className="flex-1 px-4 py-2.5 md:py-3 bg-white/10 border border-white/20 rounded-xl text-white text-sm md:text-base placeholder-pink-200/40 focus:outline-none focus:border-pink-400 focus:bg-white/15 transition-all"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSendMessage}
                className="px-5 md:px-6 py-2.5 md:py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-xl font-semibold text-sm md:text-base shrink-0"
              >
                Enviar
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Talk to Song Button */}
        <motion.button
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1 }}
          whileHover={{
            scale: 1.05,
            boxShadow: '0 0 40px rgba(255, 105, 180, 0.5)',
          }}
          whileTap={{ scale: 0.95 }}
          onClick={handleTalkToSong}
          className="mt-5 w-full px-6 py-3.5 md:py-4 bg-gradient-to-r from-purple-600 via-pink-500 to-rose-500 text-white text-base md:text-lg font-bold rounded-2xl shadow-xl hover:shadow-2xl transition-shadow"
        >
          <motion.span
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-flex items-center gap-2"
          >
            Hablar con la canción 🎤
          </motion.span>
        </motion.button>
      </motion.div>

      {/* Popup Modal */}
      <AnimatePresence>
        {showPopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowPopup(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 30 }}
              transition={{ type: 'spring', damping: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card p-6 md:p-8 max-w-sm w-full text-center"
            >
              <motion.div
                animate={{ rotate: [0, -15, 15, -15, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="text-5xl md:text-6xl mb-4"
              >
                🎤🎵
              </motion.div>

              <h3 className="text-xl md:text-2xl font-bold gradient-text mb-3">
                {showPopup.title || '¡La canción te escucha! 💕'}
              </h3>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="mb-6"
              >
                <p className="text-pink-200/80 text-sm md:text-base leading-relaxed italic">
                  &ldquo;{showPopup.text}&rdquo;
                </p>
              </motion.div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowPopup(false)}
                className="px-8 py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-xl font-semibold shadow-lg"
              >
                ¡Ay, qué romántico! 😍
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hidden Audio */}
      <audio ref={audioRef} loop preload="auto">
        <source src="/tu-me-lo-haces-facil.m4a" type="audio/mp4" />
      </audio>
    </motion.div>
  );
};

// ===== Main App =====
function App() {
  const [showChat, setShowChat] = useState(false);
  // Track if we should show the page at all (after hydration)
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-900 via-rose-900 to-red-900" />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-900 via-rose-900 to-red-900 relative overflow-hidden">
      <BgOrbs />
      <FloatingHearts />

      <AnimatePresence mode="wait">
        {!showChat ? (
          <IntroScreen key="intro" onYes={() => setShowChat(true)} />
        ) : (
          <ChatScreen key="chat" />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
