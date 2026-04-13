import styled from "styled-components";
import { motion } from "framer-motion";

export const HeroContainer = styled.div`
  background: transparent;
  display: flex;
  justify-content: center;
  position: relative;
  padding: 80px 30px;
  @media (max-width: 960px) {
    padding: 66px 16px;
  }
  @media (max-width: 640) {
    padding: 32px 16px;
  }
  z-index: 1;

  clip-path: polygon(0 0, 100% 0, 100% 100%, 70% 95%, 0 100%);
  
  /* Animated gradient overlay */
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse at 20% 50%, rgba(133, 76, 230, 0.08) 0%, transparent 50%),
                radial-gradient(ellipse at 80% 20%, rgba(0, 194, 255, 0.06) 0%, transparent 50%),
                radial-gradient(ellipse at 50% 80%, rgba(255, 122, 224, 0.05) 0%, transparent 50%);
    animation: heroGradientShift 15s ease-in-out infinite;
    pointer-events: none;
    z-index: -1;
  }
  
  @keyframes heroGradientShift {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.7; }
  }
`;

export const HeroRightActions = styled.div`
  position: absolute;
  right: -6px;
  bottom: -64px;
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  justify-content: flex-end;
  z-index: 30;

  @media (max-width: 960px) {
    position: static;
    margin-top: 18px;
    justify-content: center;
  }
`;

export const HeroLeftActions = styled.div`
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 14px;

  @media (max-width: 960px) {
    justify-content: center;
  }
`;

export const HeroDocButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  padding: 10px 16px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.3px;
  white-space: nowrap;
  cursor: pointer;

  color: ${({ theme }) => theme.white};
  background: linear-gradient(120deg, rgba(133,76,230,0.85) 0%, rgba(0,194,255,0.65) 55%, rgba(255,122,224,0.55) 100%);
  border: 1px solid rgba(255,255,255,0.16);
  box-shadow: 0 14px 34px rgba(0, 0, 0, 0.42), 0 0 0 1px rgba(133,76,230,0.18);
  backdrop-filter: blur(10px) saturate(160%);
  -webkit-backdrop-filter: blur(10px) saturate(160%);
  transition: transform 220ms ease, filter 220ms ease, box-shadow 220ms ease;

  &:hover {
    transform: translateY(-2px) scale(1.03);
    filter: brightness(1.08);
    box-shadow: 0 18px 46px rgba(0, 0, 0, 0.52), 0 0 0 1px rgba(0,194,255,0.22);
  }

  &:active {
    transform: translateY(-1px) scale(1.01);
  }

  @media (max-width: 640px) {
    padding: 9px 14px;
    font-size: 12px;
  }
`;

export const HeroBg = styled.div`
  position: absolute;
  display: flex;
  justify-content: end;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 100%;
  max-width: 1360px;
  overflow: hidden;
  padding: 0 30px;
  top: 50%;
  left: 50%;
  -webkit-transform: translateX(-50%) translateY(-50%);
  transform: translateX(-50%) translateY(-50%);

  @media (max-width: 960px) {
    justify-content: center;
    padding: 0 0px;
  }
`;

export const HeroInnerContainer = styled.div`
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  max-width: 1100px;

  @media (max-width: 960px) {
    flex-direction: column;
  }
`;
export const HeroLeftContainer = styled.div`
  width: 100%;
  flex: 1 1 0;
  min-width: 0;
  order: 1;
  @media (max-width: 960px) {
    order: 2;
    margin-bottom: 30px;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  @media (max-width: 640px) {
    order: 2;
    margin-bottom: 30px;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
`;

export const HeroRightContainer = styled.div`
  width: auto;
  flex: 0 0 auto;
  display: flex;
  order: 2;
  justify-content: end;
  gap: 18px;
  @media (max-width: 960px) {
    order: 1;
    width: 100%;
    justify-content: center;
    align-items: center;
    margin-bottom: 80px;
  }

  @media (max-width: 640px) {
    margin-bottom: 30px;
  }
`;

export const Img = styled.img`
  position: relative;
  width: 270px;
  height: 270px;
  border-radius: 50%;
  border: 3px solid ${({ theme }) => theme.primary};
  object-fit: cover;
  box-shadow:
    0 18px 45px rgba(0, 0, 0, 0.65),
    0 0 0 1px rgba(133, 76, 230, 0.5),
    0 0 40px rgba(133, 76, 230, 0.45),
    0 0 80px rgba(133, 76, 230, 0.2);
  background:
    radial-gradient(circle at 20% 0%, rgba(255,255,255,0.12), transparent 55%),
    radial-gradient(circle at 80% 120%, rgba(133,76,230,0.28), transparent 60%);
  transform: translateZ(0);
  transition: transform 260ms ease, box-shadow 260ms ease, filter 260ms ease, border-color 260ms ease;
  animation: imgFloat 6s ease-in-out infinite;

  &:hover {
    transform: translateY(-8px) scale(1.03);
    box-shadow:
      0 26px 60px rgba(0, 0, 0, 0.8),
      0 0 0 2px rgba(133, 76, 230, 0.9),
      0 0 55px rgba(133, 76, 230, 0.65),
      0 0 100px rgba(133, 76, 230, 0.3);
    filter: brightness(1.05);
    border-color: #00c2ff;
    animation-play-state: paused;
  }
  
  @keyframes imgFloat {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-10px); }
  }

  @media (max-width: 768px) {
    width: 240px;
    height: 240px;
  }

  @media (max-width: 640px) {
    width: 210px;
    height: 210px;
  }
`;

export const HeroLogo = styled.div`
  width: 280px;
  height: 280px;
  border-radius: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 900;
  font-size: 98px;
  letter-spacing: 2px;
  color: ${({ theme }) => theme.white};
  background: radial-gradient(140% 140% at 30% 20%, #ff6b6b 0%, #ff3b30 40%, #d02113 100%);
  box-shadow: 0 20px 48px rgba(255,59,48,0.30), inset 0 -12px 24px rgba(0,0,0,0.35);
  position: relative;
  overflow: hidden;
  user-select: none;
  animation: logoBreath 6s ease-in-out infinite;
  
  &::before {
    content: '';
    position: absolute;
    top: 24px;
    left: 32px;
    right: 32px;
    height: 18px;
    border-radius: 16px;
    background: linear-gradient(90deg, rgba(255,255,255,0.55), rgba(255,255,255,0.0));
    opacity: 0.7;
    filter: blur(1px);
  }
  &::after {
    content: '';
    position: absolute;
    bottom: 20px;
    left: 50%;
    transform: translateX(-50%);
    width: 80%;
    height: 20px;
    border-radius: 50%;
    background: radial-gradient(closest-side, rgba(0,0,0,0.22), rgba(0,0,0,0));
    opacity: 0.6;
  }
  @media (max-width: 768px) {
    width: 230px;
    height: 230px;
    font-size: 84px;
  }
  @media (max-width: 640px) {
    width: 180px;
    height: 180px;
    font-size: 66px;
  }
  
  @keyframes logoBreath {
    0%, 100% { transform: translateZ(0) scale(1); box-shadow: 0 20px 48px rgba(255,59,48,0.30), inset 0 -12px 24px rgba(0,0,0,0.35); }
    50% { transform: translateZ(0) scale(1.02); box-shadow: 0 26px 58px rgba(255,59,48,0.36), inset 0 -14px 26px rgba(0,0,0,0.36); }
  }
`;

export const LogoStack = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
`;

export const LogoName = styled.div`
  font-weight: 800;
  font-size: 28px;
  color: ${({ theme }) => theme.white};
  letter-spacing: 0.8px;
  text-transform: none;
  filter: drop-shadow(0 6px 18px rgba(255,59,48,0.25));
  
  @media (max-width: 768px) {
    font-size: 24px;
  }
  @media (max-width: 640px) {
    font-size: 20px;
  }
`;

export const Title = styled.div`
  font-weight: 800;
  font-size: 44px;
  line-height: 1.22;
  margin-bottom: 20px;
  color: rgba(255,255,255,0.93);
  position: relative;
  display: inline-block;

  /* Glass card */
  padding: 16px 28px 14px;
  border-radius: 18px;
  background: rgba(255,255,255,0.055);
  border: 1px solid rgba(255,255,255,0.13);
  border-top: 1px solid rgba(255,255,255,0.22);
  backdrop-filter: blur(20px) saturate(160%);
  -webkit-backdrop-filter: blur(20px) saturate(160%);
  box-shadow:
    0 4px 24px rgba(0,0,0,0.38),
    0 0 0 1px rgba(133,76,230,0.14),
    inset 0 1px 0 rgba(255,255,255,0.15),
    inset 0 -1px 0 rgba(0,0,0,0.12);

  /* Soft purple glow behind top-left */
  &::before {
    content: '';
    position: absolute;
    top: -24px; left: -20px;
    width: 160px; height: 120px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(133,76,230,0.28) 0%, transparent 70%);
    filter: blur(18px);
    pointer-events: none;
    z-index: -1;
  }
  /* Cyan glow bottom-right */
  &::after {
    content: '';
    position: absolute;
    bottom: -16px; right: -16px;
    width: 120px; height: 100px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(0,194,255,0.20) 0%, transparent 70%);
    filter: blur(14px);
    pointer-events: none;
    z-index: -1;
  }

  @media (max-width: 960px) {
    text-align: center;
    padding: 14px 20px 12px;
  }
  @media (max-width: 640px) {
    font-size: 32px;
    padding: 12px 16px 10px;
    border-radius: 14px;
    margin-bottom: 8px;
  }
`;

export const TextLoop = styled.div`
  font-weight: 600;
  font-size: 32px;
  display: flex;
  gap: 12px;
  align-items: baseline;
  flex-wrap: wrap;
  color: ${({ theme }) => theme.text_primary};
  line-height: 68px;
  @media (max-width: 960px) {
    text-align: center;
    justify-content: center;
  }
  @media (max-width: 640px) {
    font-size: 22px;
    line-height: 48px;
    margin-bottom: 16px;
  }
`;

export const Span = styled.span`
  display: inline-flex;
  align-items: baseline;
  font-weight: 800;
  letter-spacing: 0.2px;
  background: linear-gradient(90deg, ${({ theme }) => theme.primary} 0%, #00C2FF 55%, #FF7AE0 100%);
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
  cursor: pointer;
  filter: drop-shadow(0 10px 22px rgba(133, 76, 230, 0.18));

  .Typewriter__cursor {
    color: ${({ theme }) => theme.primary};
    margin-left: 2px;
    font-weight: 700;
    opacity: 0.9;
    animation: cursorPulse 900ms ease-in-out infinite;
  }

  @keyframes cursorPulse {
    0%, 100% { opacity: 0.3; }
    50% { opacity: 1; }
  }
`;

export const Name = styled.span`
  display: block;
  font-weight: 900;
  font-size: 1.08em;
  margin-top: 2px;
  letter-spacing: -0.4px;
  cursor: pointer;

  background: linear-gradient(
    110deg,
    #c084fc 0%,
    #e879f9 28%,
    #f0abfc 50%,
    #67e8f9 78%,
    #c084fc 100%
  );
  background-size: 220% 100%;
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: nameShimmer 4s linear infinite;

  filter: drop-shadow(0 0 12px rgba(192,132,252,0.5))
          drop-shadow(0 2px 20px rgba(133,76,230,0.28));

  @keyframes nameShimmer {
    0%   { background-position: 0% 0%; }
    100% { background-position: 220% 0%; }
  }
`;

export const SubTitle = styled.div`
  font-size: 20px;
  line-height: 32px;
  margin-bottom: 42px;
  color: ${({ theme }) => theme.text_primary + 95};
  width: 100%;
  max-width: 640px;
  padding: 14px 18px;
  border-radius: 14px;
  border: 1px solid ${({ theme }) => theme.primary + 20};
  border-left: 5px solid ${({ theme }) => theme.primary};
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.10) 0%,
    rgba(133, 76, 230, 0.06) 100%
  );
  box-shadow: 0 14px 40px rgba(0, 0, 0, 0.35);
  backdrop-filter: blur(10px);

  @media (max-width: 960px) {
    text-align: center;
  }

  @media (max-width: 640px) {
    font-size: 16px;
    line-height: 32px;
    padding: 12px 14px;
  }
`;

export const ResumeButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  text-decoration: none;
  width: 95%;
  max-width: 240px;
  text-align: center;
  padding: 13px 0;
  color: #fff;
  border-radius: 14px;
  cursor: pointer;
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 0.3px;
  position: relative;
  overflow: hidden;

  /* Gradient fill */
  background: linear-gradient(
    120deg,
    rgba(133,76,230,0.85) 0%,
    rgba(192,76,230,0.80) 40%,
    rgba(96,200,255,0.75) 100%
  );
  border: 1px solid rgba(255,255,255,0.18);
  box-shadow:
    0 4px 18px rgba(133,76,230,0.40),
    inset 0 1px 0 rgba(255,255,255,0.20);
  backdrop-filter: blur(8px);
  transition: transform 220ms ease, box-shadow 220ms ease, filter 220ms ease;

  /* Shine sweep */
  &::before {
    content: '';
    position: absolute;
    top: 0; left: -75%;
    width: 50%; height: 100%;
    background: linear-gradient(120deg, transparent 30%, rgba(255,255,255,0.22) 50%, transparent 70%);
    transform: skewX(-18deg);
    transition: left 480ms ease;
    pointer-events: none;
  }

  &:hover {
    transform: translateY(-3px) scale(1.02);
    box-shadow:
      0 10px 32px rgba(133,76,230,0.55),
      0 0 0 1px rgba(133,76,230,0.35),
      inset 0 1px 0 rgba(255,255,255,0.25);
    filter: brightness(1.08);
    &::before { left: 130%; }
  }

  &:active { transform: translateY(-1px) scale(0.99); }

  @media (max-width: 640px) {
    padding: 11px 0;
    font-size: 14px;
    max-width: 200px;
    border-radius: 12px;
  }
`;

export const HeadlineWrapper = styled.div`
  width: 100%;
  min-width: 0;
  margin-top: 40px;
  background:
    linear-gradient(135deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.04) 100%),
    radial-gradient(120% 180% at 10% 0%, rgba(133, 76, 230, 0.16), transparent 58%),
    radial-gradient(140% 160% at 100% 100%, rgba(133, 76, 230, 0.10), transparent 62%),
    repeating-linear-gradient(
      0deg,
      rgba(255, 255, 255, 0.06) 0px,
      rgba(255, 255, 255, 0.06) 1px,
      rgba(255, 255, 255, 0.00) 9px,
      rgba(255, 255, 255, 0.00) 12px
    );
  border-radius: 16px;
  border: 1px dashed ${({ theme }) => theme.primary + 28};
  border-left: 6px solid ${({ theme }) => theme.primary};
  padding: 12px 20px 18px;
  display: flex;
  align-items: center;
  overflow: hidden;
  position: relative;
  backdrop-filter: blur(10px);
  box-shadow: 0 18px 48px rgba(0, 0, 0, 0.34);

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 16px;
    background: linear-gradient(120deg, rgba(255, 255, 255, 0.18), rgba(255, 255, 255, 0));
    opacity: 0.22;
    pointer-events: none;
  }

  &::before {
    content: '';
    position: absolute;
    top: 0;
    right: 0;
    width: 54px;
    height: 54px;
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.18), rgba(255, 255, 255, 0.02));
    clip-path: polygon(0 0, 100% 0, 100% 100%);
    pointer-events: none;
  }
  
  @media (max-width: 960px) {
    margin-top: 30px;
  }
`;

export const HeadlineUnderline = styled.div`
  position: absolute;
  left: 18px;
  right: 18px;
  bottom: 10px;
  height: 3px;
  border-radius: 999px;
  background: linear-gradient(90deg, #854ce6, #00c2ff, #ff7ae0, #854ce6);
  background-size: 220% 100%;
  opacity: 0.9;
  filter: blur(0.1px);
  box-shadow: 0 0 14px rgba(133, 76, 230, 0.35), 0 0 18px rgba(0, 194, 255, 0.18);
  animation: headlineUnderlineMove 4.5s linear infinite;
  pointer-events: none;

  @keyframes headlineUnderlineMove {
    0% {
      background-position: 0% 50%;
    }
    100% {
      background-position: 100% 50%;
    }
  }

  @media (max-width: 640px) {
    left: 14px;
    right: 14px;
    bottom: 9px;
    height: 2px;
  }
`;

export const NewsTag = styled.div`
  background: rgba(255, 255, 255, 0.10);
  color: ${({ theme }) => theme.text_primary};
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid ${({ theme }) => theme.primary + 26};
  font-size: 11px;
  font-weight: 800;
  text-transform: uppercase;
  margin-right: 15px;
  letter-spacing: 0.8px;
  white-space: nowrap;
  z-index: 2;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.22);
`;

export const NewsTicker = styled.div`
  display: flex;
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  position: relative;
  z-index: 1;
  
  &::before,
  &::after {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    width: 50px;
    pointer-events: none;
    z-index: 2;
  }
  &::before {
    left: 0;
    background: linear-gradient(90deg, rgba(0, 0, 0, 0.38), rgba(0, 0, 0, 0));
  }
  &::after {
    right: 0;
    background: linear-gradient(270deg, rgba(0, 0, 0, 0.38), rgba(0, 0, 0, 0));
  }
`;

export const NewsTickerTrack = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 14px;
  white-space: nowrap;
  padding-left: 6px;
  will-change: transform;
  animation: tickerTrack 22s linear infinite;

  ${NewsTicker}:hover & {
    animation-play-state: paused;
  }

  @media (max-width: 640px) {
    animation-duration: 26s;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    transform: translateX(0);
  }

  @keyframes tickerTrack {
    0% { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }
`;

export const HeadlineText = styled.span`
  font-size: 16px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
  letter-spacing: 0.25px;
  
  @media (max-width: 640px) {
    font-size: 14px;
  }
`;

export const TickerDot = styled.span`
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: ${({ theme }) => theme.primary};
  box-shadow: 0 0 12px ${({ theme }) => theme.primary + 55};
  flex: 0 0 auto;
`;

// Floating Tech Badges around Hero Image
export const TechBadgeContainer = styled.div`
  position: absolute;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 10;
`;

export const TechBadge = styled(motion.div)`
  position: absolute;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  background: linear-gradient(135deg, rgba(133, 76, 230, 0.15) 0%, rgba(0, 194, 255, 0.1) 100%);
  border: 1px solid rgba(133, 76, 230, 0.3);
  border-radius: 50px;
  backdrop-filter: blur(10px);
  box-shadow: 
    0 8px 32px rgba(0, 0, 0, 0.3),
    0 0 20px rgba(133, 76, 230, 0.2),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
  font-size: 13px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
  pointer-events: auto;
  cursor: default;
  
  &::before {
    content: '';
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${({ color }) => color || '#854ce6'};
    box-shadow: 0 0 10px ${({ color }) => color || '#854ce6'};
  }
  
  &:hover {
    transform: scale(1.05);
    border-color: rgba(133, 76, 230, 0.6);
    box-shadow: 
      0 12px 40px rgba(0, 0, 0, 0.4),
      0 0 30px rgba(133, 76, 230, 0.4),
      inset 0 1px 0 rgba(255, 255, 255, 0.15);
  }
`;

// Floating Particles
export const FloatingParticle = styled(motion.div)`
  position: absolute;
  width: ${({ size }) => size || 4}px;
  height: ${({ size }) => size || 4}px;
  border-radius: 50%;
  background: ${({ color }) => color || 'rgba(133, 76, 230, 0.6)'};
  box-shadow: 0 0 ${({ glow }) => glow || 10}px ${({ color }) => color || 'rgba(133, 76, 230, 0.6)'};
  pointer-events: none;
`;

// Glow Ring around Image
export const GlowRing = styled(motion.div)`
  position: absolute;
  width: 320px;
  height: 320px;
  border-radius: 50%;
  border: 2px solid transparent;
  background: linear-gradient(45deg, #854ce6, #00c2ff, #ff7ae0, #854ce6) border-box;
  -webkit-mask: linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0);
  mask: linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  opacity: 0.6;
  animation: rotateRing 10s linear infinite;
  
  @keyframes rotateRing {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
  
  @media (max-width: 768px) {
    width: 280px;
    height: 280px;
  }
  
  @media (max-width: 640px) {
    width: 250px;
    height: 250px;
  }
`;

// Designer Label Badge
export const DesignerLabel = styled(motion.div)`
  position: absolute;
  bottom: -10px;
  right: -20px;
  padding: 12px 20px;
  background: linear-gradient(135deg, rgba(0, 194, 255, 0.2) 0%, rgba(133, 76, 230, 0.15) 100%);
  border: 1px solid rgba(0, 194, 255, 0.4);
  border-radius: 16px;
  backdrop-filter: blur(12px);
  box-shadow: 
    0 10px 40px rgba(0, 0, 0, 0.3),
    0 0 25px rgba(0, 194, 255, 0.3);
  z-index: 20;
  
  &::before {
    content: '';
    position: absolute;
    inset: -2px;
    border-radius: 18px;
    background: linear-gradient(45deg, #00c2ff, #854ce6, #ff7ae0, #00c2ff);
    z-index: -1;
    opacity: 0.5;
    filter: blur(8px);
  }
`;

export const DesignerLabelText = styled.div`
  font-size: 14px;
  font-weight: 700;
  color: ${({ theme }) => theme.white};
  letter-spacing: 1px;
  text-transform: uppercase;
  
  span {
    display: block;
    font-size: 11px;
    font-weight: 500;
    color: ${({ theme }) => theme.text_secondary};
    letter-spacing: 2px;
    margin-top: 2px;
  }
`;

// Enhanced Glow Ring with Pulse
export const PulsingGlowRing = styled(motion.div)`
  position: absolute;
  width: 340px;
  height: 340px;
  border-radius: 50%;
  border: 1px solid rgba(133, 76, 230, 0.3);
  opacity: 0.4;
  animation: pulseRing 3s ease-in-out infinite;
  
  @keyframes pulseRing {
    0%, 100% { 
      transform: scale(1); 
      opacity: 0.4;
      border-color: rgba(133, 76, 230, 0.3);
    }
    50% { 
      transform: scale(1.05); 
      opacity: 0.7;
      border-color: rgba(0, 194, 255, 0.5);
    }
  }
  
  @media (max-width: 768px) {
    width: 300px;
    height: 300px;
  }
  
  @media (max-width: 640px) {
    width: 270px;
    height: 270px;
  }
`;

// Second pulsing ring
export const PulsingGlowRing2 = styled(motion.div)`
  position: absolute;
  width: 360px;
  height: 360px;
  border-radius: 50%;
  border: 1px dashed rgba(255, 122, 224, 0.2);
  opacity: 0.3;
  animation: pulseRing2 4s ease-in-out infinite;
  animation-delay: 1s;
  
  @keyframes pulseRing2 {
    0%, 100% { 
      transform: scale(1) rotate(0deg); 
      opacity: 0.3;
    }
    50% { 
      transform: scale(1.08) rotate(180deg); 
      opacity: 0.5;
    }
  }
  
  @media (max-width: 768px) {
    width: 320px;
    height: 320px;
  }
  
  @media (max-width: 640px) {
    width: 290px;
    height: 290px;
  }
`;

// Connection Lines between badges
export const ConnectionLine = styled(motion.svg)`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 400px;
  height: 400px;
  pointer-events: none;
  z-index: 5;
  
  line {
    stroke: url(#lineGradient);
    stroke-width: 1;
    opacity: 0.3;
    stroke-dasharray: 5, 5;
    animation: dash 20s linear infinite;
  }
  
  @keyframes dash {
    to {
      stroke-dashoffset: -100;
    }
  }
  
  @media (max-width: 768px) {
    width: 350px;
    height: 350px;
  }
  
  @media (max-width: 640px) {
    width: 320px;
    height: 320px;
  }
`;

// Orbiting Dot
export const OrbitingDot = styled(motion.div)`
  position: absolute;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: linear-gradient(135deg, #854ce6, #00c2ff);
  box-shadow: 
    0 0 20px rgba(133, 76, 230, 0.8),
    0 0 40px rgba(0, 194, 255, 0.5),
    inset 0 0 10px rgba(255, 255, 255, 0.5);
  z-index: 15;
`;

// Sparkle Effect
export const Sparkle = styled(motion.div)`
  position: absolute;
  width: ${({ size }) => size || 10}px;
  height: ${({ size }) => size || 10}px;
  z-index: 12;
  
  &::before {
    content: '✦';
    font-size: ${({ size }) => size || 10}px;
    color: ${({ color }) => color || '#ffffff'};
    text-shadow: 0 0 10px ${({ color }) => color || '#ffffff'};
  }
`;

// Web Designer Badge (additional badge)
export const WebDesignerBadge = styled(motion.div)`
  position: absolute;
  top: -40px;
  left: -20px;
  padding: 10px 18px;
  background: linear-gradient(135deg, rgba(133, 76, 230, 0.25) 0%, rgba(255, 122, 224, 0.15) 100%);
  border: 1px solid rgba(133, 76, 230, 0.4);
  border-radius: 50px;
  backdrop-filter: blur(12px);
  box-shadow: 
    0 8px 32px rgba(0, 0, 0, 0.3),
    0 0 25px rgba(133, 76, 230, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.15);
  z-index: 20;
  display: flex;
  align-items: center;
  gap: 8px;
  
  &::before {
    content: '';
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #ff7ae0;
    box-shadow: 0 0 12px #ff7ae0;
  }
`;

export const WebDesignerText = styled.div`
  font-size: 12px;
  font-weight: 700;
  color: ${({ theme }) => theme.white};
  letter-spacing: 0.5px;
  text-transform: uppercase;
  line-height: 1.2;
  
  span {
    display: block;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 1px;
  }
`;

// Enhanced Tech Badge with Icon
export const TechBadgeEnhanced = styled(motion.div)`
  position: absolute;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 20px;
  background: linear-gradient(135deg, rgba(133, 76, 230, 0.2) 0%, rgba(0, 194, 255, 0.12) 50%, rgba(255, 122, 224, 0.08) 100%);
  border: 1px solid rgba(133, 76, 230, 0.35);
  border-radius: 50px;
  backdrop-filter: blur(12px);
  box-shadow: 
    0 10px 40px rgba(0, 0, 0, 0.35),
    0 0 25px rgba(133, 76, 230, 0.25),
    inset 0 1px 0 rgba(255, 255, 255, 0.12);
  font-size: 14px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
  pointer-events: auto;
  cursor: default;
  transition: all 0.3s ease;
  
  &::before {
    content: '';
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: ${({ color }) => color || '#854ce6'};
    box-shadow: 
      0 0 15px ${({ color }) => color || '#854ce6'},
      0 0 30px ${({ color }) => color || '#854ce6'};
    animation: pulseDot 2s ease-in-out infinite;
  }
  
  @keyframes pulseDot {
    0%, 100% { 
      transform: scale(1);
      opacity: 1;
    }
    50% { 
      transform: scale(1.2);
      opacity: 0.8;
    }
  }
  
  &:hover {
    transform: scale(1.08) translateY(-2px);
    border-color: rgba(133, 76, 230, 0.7);
    box-shadow: 
      0 15px 50px rgba(0, 0, 0, 0.45),
      0 0 40px rgba(133, 76, 230, 0.4),
      inset 0 1px 0 rgba(255, 255, 255, 0.2);
    background: linear-gradient(135deg, rgba(133, 76, 230, 0.3) 0%, rgba(0, 194, 255, 0.2) 50%, rgba(255, 122, 224, 0.12) 100%);
  }
  
  @media (max-width: 768px) {
    padding: 10px 16px;
    font-size: 12px;
  }
`;
