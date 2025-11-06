import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import barbershopImage from 'figma:asset/4def5b242e1baebb9cf6e273267ec395b840dc2e.png';

interface Hotspot {
  id: string;
  label: string;
  icon: string;
  position: { top: string; left: string };
  size: { width: string; height: string };
  link: string;
}

const hotspots: Hotspot[] = [
  {
    id: 'chair',
    label: 'Book Appointment',
    icon: '🪑',
    position: { top: '71%', left: '58%' },
    size: { width: '23%', height: '35%' },
    link: '/booking',
  },
  {
    id: 'mirror',
    label: 'Client Gallery',
    icon: '🪞',
    position: { top: '8%', left: '15%' },
    size: { width: '26%', height: '53%' },
    link: '/gallery',
  },
  {
    id: 'door',
    label: 'Login / Account',
    icon: '🚪',
    position: { top: '15%', left: '65%' },
    size: { width: '27%', height: '50%' },
    link: '/login',
  },
  {
    id: 'phone',
    label: 'Send Bulk SMS',
    icon: '📱',
    position: { top: '16%', left: '48%' },
    size: { width: '4%', height: '20%' },
    link: '/sms',
  },
];

export default function HomePage() {
  const [hoveredHotspot, setHoveredHotspot] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleClick = (link: string) => {
    navigate(link);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      {/* Background Image with Parallax Effect */}
      <motion.div
        className="absolute inset-0 w-full h-full"
        animate={{
          scale: hoveredHotspot ? 1.02 : 1,
        }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <img
          src={barbershopImage}
          alt="Barbershop Interior"
          className="w-full h-full object-cover"
        />
        
        {/* Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/60" />
        
        {/* Animated Light Effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-transparent pointer-events-none"
          animate={{
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </motion.div>

      {/* Interactive Hotspots */}
      {hotspots.map((hotspot) => (
        <div
          key={hotspot.id}
          className="absolute cursor-pointer"
          style={{
            top: hotspot.position.top,
            left: hotspot.position.left,
            width: hotspot.size.width,
            height: hotspot.size.height,
          }}
          onMouseEnter={() => setHoveredHotspot(hotspot.id)}
          onMouseLeave={() => setHoveredHotspot(null)}
          onClick={() => handleClick(hotspot.link)}
        >
          {/* Invisible Hotspot Area */}
          <div className="w-full h-full relative">
            {/* Glow Effect on Hover */}
            <AnimatePresence>
              {hoveredHotspot === hotspot.id && (
                <motion.div
                  className="absolute inset-0 rounded-lg"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  style={{
                    background:
                      'radial-gradient(circle, rgba(218, 165, 32, 0.15) 0%, transparent 70%)',
                    boxShadow: '0 0 0px rgba(218, 165, 32, 0.3)',
                  }}
                />
              )}
            </AnimatePresence>

            {/* Floating Label */}
            <AnimatePresence>
              {hoveredHotspot === hotspot.id && (
                <motion.div
                  className="absolute left-1/2 -translate-x-1/2 pointer-events-none"
                  style={{ top: '-60px' }}
                  initial={{ opacity: 0, y: 10, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.9 }}
                  transition={{
                    duration: 0.4,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <motion.div
                    className="relative px-6 py-3 rounded-lg backdrop-blur-md whitespace-nowrap"
                    style={{
                      background:
                        'linear-gradient(135deg, rgba(218, 165, 32, 0.95) 0%, rgba(184, 134, 11, 0.95) 100%)',
                      boxShadow: '0 8px 32px rgba(218, 165, 32, 0.5), 0 0 60px rgba(218, 165, 32, 0.3)',
                    }}
                    animate={{
                      y: [0, -5, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    {/* Glowing Border */}
                    <div
                      className="absolute inset-0 rounded-lg"
                      style={{
                        background:
                          'linear-gradient(135deg, rgba(255, 215, 0, 0.6), rgba(218, 165, 32, 0.6))',
                        filter: 'blur(8px)',
                        zIndex: -1,
                      }}
                    />

                    {/* Text Content */}
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{hotspot.icon}</span>
                      <span className="text-white drop-shadow-lg">
                        {hotspot.label}
                      </span>
                    </div>

                    {/* Arrow Pointer */}
                    <div
                      className="absolute left-1/2 -translate-x-1/2 w-0 h-0"
                      style={{
                        bottom: '-8px',
                        borderLeft: '8px solid transparent',
                        borderRight: '8px solid transparent',
                        borderTop: '8px solid rgba(218, 165, 32, 0.95)',
                      }}
                    />
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      ))}

      {/* Ambient Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-amber-400/30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0, 0.5, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Subtle Instruction Text (fades out after hover) */}
      <AnimatePresence>
        {!hoveredHotspot && (
          <motion.div
            className="absolute bottom-12 left-1/2 -translate-x-1/2 text-amber-500/60 text-center pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 1, duration: 1 }}
          >
            <motion.p
              animate={{
                opacity: [0.4, 0.8, 0.4],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              Hover over the scene to explore
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
