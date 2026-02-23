import { useState, useEffect, useCallback } from 'react';
import { Zap, Calendar, UserCheck, Users } from 'lucide-react';

// Card data with background images related to each topic
const CARDS = [
  {
    id: 1,
    title: 'VERIFIED FACILITIES',
    description: 'Access to certified sports venues and training centers',
    icon: Zap,
    gradient: 'linear-gradient(135deg, #FF5722 0%, #FF7043 100%)',
    color: '#FF5722',
    backgroundImage: '/images/facilities_segment_bg.jpg',
  },
  {
    id: 2,
    title: 'DAILY EVENTS',
    description: 'Join live sports activities and tournaments every day',
    icon: Calendar,
    gradient: 'linear-gradient(135deg, #4CAF50 0%, #66BB6A 100%)',
    color: '#4CAF50',
    backgroundImage: '/images/event_marathon_main.png',
  },
  {
    id: 3,
    title: 'EXPERT COACHES',
    description: 'Learn from professional trainers and sports experts',
    icon: UserCheck,
    gradient: 'linear-gradient(135deg, #2196F3 0%, #42A5F5 100%)',
    color: '#2196F3',
    backgroundImage: '/images/coach_hero.png',
  },
  {
    id: 4,
    title: 'GROWING COMMUNITY',
    description: 'Connect with thousands of sports enthusiasts nationwide',
    icon: Users,
    gradient: 'linear-gradient(135deg, #FFC107 0%, #FFD54F 100%)',
    color: '#FFC107',
    backgroundImage: '/images/community_hub_feature.png',
  },
];

// Types for the card data
interface CardData {
  id: number;
  title: string;
  description: string;
  icon: React.ElementType;
  gradient: string;
  color: string;
  backgroundImage: string;
}

// Individual Card Component
interface CardProps {
  card: CardData;
  virtualPosition: number; // The virtual position in the infinite sequence
  activeVirtualIndex: number; // The current active virtual index
  total: number;
  onClick: (virtualPosition: number) => void;
}

function Card({ card, virtualPosition, activeVirtualIndex, total, onClick }: CardProps) {
  const Icon = card.icon;
  const offset = virtualPosition - activeVirtualIndex;

  // 3D fan positioning calculations
  const rotateY = offset * 18; // degrees fan spread
  const translateX = offset * 160; // px spread
  const translateZ = -Math.abs(offset) * 80; // depth recession
  const scale = offset === 0 ? 1 : 0.88 - Math.abs(offset) * 0.04;
  const opacity = Math.abs(offset) > 2 ? 0 : 1 - Math.abs(offset) * 0.15;
  const zIndex = total - Math.abs(offset);

  return (
    <div
      onClick={() => onClick(virtualPosition)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          onClick(virtualPosition);
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`${card.title} card`}
      style={{
        position: 'absolute',
        width: 280,
        height: 320,
        cursor: 'pointer',
        userSelect: 'none',
        perspective: 1200,
        zIndex,
        transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
        transition: 'all 0.6s cubic-bezier(0.4, 0.2, 0.2, 1)',
        opacity,
      }}
    >
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          borderRadius: 16,
          overflow: 'hidden',
          border:
            offset === 0
              ? `1.5px solid #ff4d1c`
              : '1.5px solid rgba(255,255,255,0.08)',
          boxShadow:
            offset === 0
              ? '0 0 40px rgba(255,77,28,0.27), 0 30px 60px rgba(0,0,0,0.6)'
              : '0 20px 50px rgba(0,0,0,0.5)',
          background: '#111',
        }}
      >
        {/* Background Image */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `url(${card.backgroundImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: offset === 0 ? 'none' : 'brightness(0.7)',
            transition: 'filter 0.4s ease',
          }}
        />

        {/* Dark gradient overlay for text readability */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.3) 100%)',
          }}
        />

        {/* Content */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'flex-end',
            padding: '30px 24px',
            boxSizing: 'border-box',
            zIndex: 1,
          }}
        >
          {/* Icon */}
          <div
            style={{
              marginBottom: 16,
              filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.5))',
            }}
          >
            <Icon size={40} color="white" strokeWidth={1.5} />
          </div>

          {/* Title */}
          <h3
            style={{
              color: '#fff',
              fontSize: '1rem',
              fontWeight: 800,
              marginBottom: 8,
              textAlign: 'center',
              letterSpacing: '0.05em',
              textShadow: '0 2px 8px rgba(0,0,0,0.6)',
            }}
          >
            {card.title}
          </h3>

          {/* Description */}
          <p
            style={{
              color: 'rgba(255,255,255,0.9)',
              fontSize: '0.8rem',
              textAlign: 'center',
              lineHeight: 1.5,
              margin: 0,
              textShadow: '0 1px 4px rgba(0,0,0,0.5)',
            }}
          >
            {card.description}
          </p>
        </div>
      </div>
    </div>
  );
}

// Main Carousel Component
export default function CardFlipCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Get the actual card index for display (handles infinite loop)
  const getCardIndex = (virtualIndex: number) => {
    return ((virtualIndex % CARDS.length) + CARDS.length) % CARDS.length;
  };

  // Get display cards based on current active index
  const displayIndex = getCardIndex(activeIndex);

  // Auto-rotation with 5 second interval, pauses on hover
  // Always moves forward (cards come from right side)
  useEffect(() => {
    if (!isHovered) {
      const interval = setInterval(() => {
        setActiveIndex((prev) => prev + 1); // Always increment, no modulo here
      }, 5000);

      return () => clearInterval(interval);
    }
  }, [isHovered]);

  const handleClick = useCallback((virtualPosition: number) => {
    // Move to the clicked virtual position
    setActiveIndex(virtualPosition);
  }, []);

  const prev = useCallback(() => {
    setActiveIndex((i) => i - 1);
  }, []);

  const next = useCallback(() => {
    setActiveIndex((i) => i + 1);
  }, []);

  // Generate virtual positions for visible cards (centered around activeIndex)
  // This ensures cards always appear to come from the right when moving forward
  const getVisibleVirtualPositions = () => {
    const positions = [];
    // Show 2 cards to the left and 2 cards to the right of active
    for (let offset = -2; offset <= 2; offset++) {
      positions.push(activeIndex + offset);
    }
    return positions;
  };

  const visiblePositions = getVisibleVirtualPositions();

  return (
    <div
      style={{
        background: 'transparent',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: "'Inter', system-ui, sans-serif",
        overflow: 'visible',
        width: '100%',
        minHeight: 500,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Carousel stage */}
      <div
        style={{
          position: 'relative',
          height: 360,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '100%',
        }}
      >
        <div
          style={{
            position: 'relative',
            width: 280,
            height: 320,
            transformStyle: 'preserve-3d',
            perspective: 1200,
          }}
        >
          {visiblePositions.map((virtualPos) => {
            const cardIndex = getCardIndex(virtualPos);
            const card = CARDS[cardIndex];
            return (
              <Card
                key={`${virtualPos}-${cardIndex}`}
                card={card}
                virtualPosition={virtualPos}
                activeVirtualIndex={activeIndex}
                total={CARDS.length}
                onClick={handleClick}
              />
            );
          })}
        </div>
      </div>

      {/* Navigation */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          justifyContent: 'center',
          marginTop: 40,
        }}
      >
        {/* Previous button */}
        <button
          onClick={prev}
          aria-label="Previous card"
          style={{
            width: 44,
            height: 44,
            borderRadius: '50%',
            background: 'rgba(255,77,28,0.15)',
            border: '1.5px solid #ff4d1c',
            color: '#ff4d1c',
            fontSize: 18,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.2s',
          }}
        >
          ‹
        </button>

        {/* Dot indicators */}
        {CARDS.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              // Calculate the shortest path to the clicked card
              const currentCard = displayIndex;
              const targetCard = i;
              const diff = targetCard - currentCard;
              
              // Choose the direction that gives continuous forward motion
              // For the loop to always repeat from right side, we go forward
              setActiveIndex((prev) => prev + diff);
            }}
            aria-label={`Go to card ${i + 1}`}
            style={{
              width: i === displayIndex ? 24 : 6,
              height: 6,
              borderRadius: 3,
              background: i === displayIndex ? '#ff4d1c' : 'rgba(255,255,255,0.2)',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              border: 'none',
              padding: 0,
            }}
          />
        ))}

        {/* Next button */}
        <button
          onClick={next}
          aria-label="Next card"
          style={{
            width: 44,
            height: 44,
            borderRadius: '50%',
            background: 'rgba(255,77,28,0.15)',
            border: '1.5px solid #ff4d1c',
            color: '#ff4d1c',
            fontSize: 18,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.2s',
          }}
        >
          ›
        </button>
      </div>
    </div>
  );
}
