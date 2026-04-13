import React, { useState, useEffect } from 'react'
import HeroBgAnimation from '../HeroBgAnimation'
import { HeroContainer, HeroBg, HeroLeftContainer, HeroRightContainer, HeroInnerContainer, TextLoop, Title, Span, SubTitle, ResumeButton, Name, Img, HeadlineWrapper, HeadlineUnderline, NewsTag, NewsTicker, NewsTickerTrack, HeadlineText, TickerDot, TechBadgeContainer, FloatingParticle, GlowRing, DesignerLabel, DesignerLabelText, PulsingGlowRing, PulsingGlowRing2, ConnectionLine, Sparkle, WebDesignerBadge, WebDesignerText, TechBadgeEnhanced, HeroLeftActions, HeroDocButton } from './HeroStyle'
import HeroImg from '../../images/HeroImage.jpg'
import Typewriter from 'typewriter-effect';
import { Bio as DefaultBio } from '../../data/constants';

const HeroSection = () => {
    const [bio, setBio] = useState(DefaultBio);

    const mergeBio = (defaults, incoming) => {
        if (!incoming) return defaults;
        const merged = { ...defaults, ...incoming };
        for (const key of Object.keys(defaults)) {
            const dv = defaults[key];
            const iv = incoming[key];
            if (Array.isArray(dv)) {
                if (!Array.isArray(iv) || iv.length === 0) merged[key] = dv;
            } else if (typeof dv === 'string') {
                if (typeof iv !== 'string' || iv.trim() === '') merged[key] = dv;
            }
        }
        return merged;
    };

    useEffect(() => {
        // API Imports
        const { fetchBio } = require('../../utils/api');
        
        const loadBio = async () => {
            try {
                const res = await fetchBio();
            if (res.data) {
                setBio(mergeBio(DefaultBio, res.data));
            }
        } catch (err) {
                console.error(err);
            }
        }
        loadBio();
    }, []);

    return (
        <div id="about">
            <HeroContainer>
                <HeroBg>
                    <HeroBgAnimation />
                </HeroBg>
                <HeroInnerContainer >
                    <HeroLeftContainer id="Left">
                        <Title>Hi, I am <br /> <Name>{bio.name}</Name></Title>
                        <TextLoop>
                            I am a
                            <Span>
                                <Typewriter
                                    options={{
                                        strings: bio.roles,
                                        autoStart: true,
                                        loop: true,
                                        delay: 65,
                                        deleteSpeed: 35,
                                        cursor: '|',
                                    }}
                                />
                            </Span>
                        </TextLoop>
                        <SubTitle>{bio.description}</SubTitle>
                        <ResumeButton href={bio.resume} target="_blank">Check Resume</ResumeButton>

                        {(bio.experienceLetter || bio.lorCertificate) && (
                            <HeroLeftActions>
                                {bio.experienceLetter && (
                                    <HeroDocButton href={bio.experienceLetter} target="_blank" rel="noreferrer">
                                        Experience Letter
                                    </HeroDocButton>
                                )}
                                {bio.lorCertificate && (
                                    <HeroDocButton href={bio.lorCertificate} target="_blank" rel="noreferrer">
                                        LOR Certificate
                                    </HeroDocButton>
                                )}
                            </HeroLeftActions>
                        )}

                        <HeadlineWrapper>
                            <NewsTag>HIRING</NewsTag>
                            <NewsTicker>
                                <NewsTickerTrack>
                                    <HeadlineText>
                                        Now I am Hiring Best Frontend Developer and Backend Developer and i am also hiring best and proficient programmer.
                                    </HeadlineText>
                                    <TickerDot />
                                    <HeadlineText aria-hidden="true">
                                        Now I am Hiring Best Frontend Developer and Backend Developer and i am also hiring best and proficient programmer.
                                    </HeadlineText>
                                </NewsTickerTrack>
                            </NewsTicker>
                            <HeadlineUnderline />
                        </HeadlineWrapper>
                    </HeroLeftContainer>

                    <HeroRightContainer id="Right">
                        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            {/* Multiple Glow Rings */}
                            <GlowRing />
                            <PulsingGlowRing />
                            <PulsingGlowRing2 />
                            
                            {/* Connection Lines SVG */}
                            <ConnectionLine viewBox="0 0 400 400">
                                <defs>
                                    <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                        <stop offset="0%" stopColor="#854ce6" stopOpacity="0.5" />
                                        <stop offset="50%" stopColor="#00c2ff" stopOpacity="0.3" />
                                        <stop offset="100%" stopColor="#ff7ae0" stopOpacity="0.5" />
                                    </linearGradient>
                                </defs>
                                <line x1="80" y1="80" x2="200" y2="200" />
                                <line x1="320" y1="80" x2="200" y2="200" />
                                <line x1="60" y1="200" x2="200" y2="200" />
                                <line x1="340" y1="200" x2="200" y2="200" />
                                <line x1="80" y1="320" x2="200" y2="200" />
                                <line x1="320" y1="320" x2="200" y2="200" />
                            </ConnectionLine>
                            
                            {/* Enhanced Floating Particles */}
                            <FloatingParticle
                                size={8}
                                color="rgba(133, 76, 230, 0.9)"
                                glow={20}
                                style={{ top: '-40px', left: '15%' }}
                                animate={{
                                    y: [0, -25, 0],
                                    x: [0, 10, 0],
                                    opacity: [0.4, 1, 0.4],
                                    scale: [1, 1.2, 1],
                                }}
                                transition={{
                                    duration: 3,
                                    repeat: Infinity,
                                    repeatType: 'mirror',
                                    ease: "easeInOut",
                                }}
                            />
                            <FloatingParticle
                                size={5}
                                color="rgba(0, 194, 255, 0.9)"
                                glow={15}
                                style={{ top: '15%', right: '-30px' }}
                                animate={{
                                    y: [0, 20, 0],
                                    x: [0, 15, 0],
                                    opacity: [0.3, 1, 0.3],
                                }}
                                transition={{
                                    duration: 4,
                                    repeat: Infinity,
                                    repeatType: 'mirror',
                                    ease: "easeInOut",
                                    delay: 0.5,
                                }}
                            />
                            <FloatingParticle
                                size={6}
                                color="rgba(255, 122, 224, 0.9)"
                                glow={18}
                                style={{ bottom: '35%', left: '-35px' }}
                                animate={{
                                    y: [0, -18, 0],
                                    x: [0, -12, 0],
                                    opacity: [0.4, 1, 0.4],
                                }}
                                transition={{
                                    duration: 3.5,
                                    repeat: Infinity,
                                    repeatType: 'mirror',
                                    ease: "easeInOut",
                                    delay: 1,
                                }}
                            />
                            <FloatingParticle
                                size={4}
                                color="rgba(133, 76, 230, 0.7)"
                                glow={12}
                                style={{ bottom: '5%', right: '15%' }}
                                animate={{
                                    y: [0, 15, 0],
                                    opacity: [0.3, 0.9, 0.3],
                                }}
                                transition={{
                                    duration: 2.5,
                                    repeat: Infinity,
                                    repeatType: 'mirror',
                                    ease: "easeInOut",
                                    delay: 1.5,
                                }}
                            />
                            <FloatingParticle
                                size={3}
                                color="rgba(255, 255, 255, 0.8)"
                                glow={10}
                                style={{ top: '50%', left: '-40px' }}
                                animate={{
                                    y: [0, -10, 0],
                                    opacity: [0.2, 0.7, 0.2],
                                }}
                                transition={{
                                    duration: 3,
                                    repeat: Infinity,
                                    repeatType: 'mirror',
                                    ease: "easeInOut",
                                    delay: 0.8,
                                }}
                            />
                            
                            {/* Sparkle Effects */}
                            <Sparkle
                                size={12}
                                color="#ffffff"
                                style={{ top: '-20px', right: '30%' }}
                                animate={{
                                    opacity: [0, 1, 0],
                                    scale: [0.5, 1, 0.5],
                                    rotate: [0, 180, 360],
                                }}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    repeatType: 'mirror',
                                    ease: "easeInOut",
                                }}
                            />
                            <Sparkle
                                size={8}
                                color="#00c2ff"
                                style={{ bottom: '20%', left: '5%' }}
                                animate={{
                                    opacity: [0, 1, 0],
                                    scale: [0.5, 1.2, 0.5],
                                }}
                                transition={{
                                    duration: 2.5,
                                    repeat: Infinity,
                                    repeatType: 'mirror',
                                    ease: "easeInOut",
                                    delay: 1,
                                }}
                            />
                            <Sparkle
                                size={10}
                                color="#ff7ae0"
                                style={{ top: '30%', right: '5%' }}
                                animate={{
                                    opacity: [0, 1, 0],
                                    scale: [0.5, 1, 0.5],
                                    rotate: [0, -180, -360],
                                }}
                                transition={{
                                    duration: 3,
                                    repeat: Infinity,
                                    repeatType: 'mirror',
                                    ease: "easeInOut",
                                    delay: 0.5,
                                }}
                            />
                            
                            {/* Main Hero Image */}
                            <Img src={bio.image || HeroImg} alt="hero-image" />
                            
                            {/* Web Designer Badge */}
                            <WebDesignerBadge
                                animate={{
                                    y: [0, -10, 0],
                                    rotate: [-1, 2, -1],
                                }}
                                transition={{
                                    duration: 4,
                                    repeat: Infinity,
                                    repeatType: 'mirror',
                                    ease: "easeInOut",
                                }}
                                whileHover={{ scale: 1.05 }}
                            >
                                <WebDesignerText>
                                    WEB
                                    <span>DESIGNER</span>
                                </WebDesignerText>
                            </WebDesignerBadge>
                            
                            {/* Enhanced Floating Tech Badges */}
                            <TechBadgeContainer>
                                <TechBadgeEnhanced
                                    color="#61DAFB"
                                    style={{ top: '-10px', left: '-70px' }}
                                    animate={{ y: [0, -10, 0], rotate: [-2, 3, -2] }}
                                    transition={{ duration: 4, repeat: Infinity, repeatType: 'mirror', ease: "easeInOut" }}
                                    whileHover={{ scale: 1.1 }}
                                >
                                    React
                                </TechBadgeEnhanced>
                                
                                <TechBadgeEnhanced
                                    color="#339933"
                                    style={{ top: '25px', right: '-90px' }}
                                    animate={{ y: [0, 8, 0], rotate: [2, -3, 2] }}
                                    transition={{ duration: 3.5, repeat: Infinity, repeatType: 'mirror', ease: "easeInOut", delay: 0.3 }}
                                    whileHover={{ scale: 1.1 }}
                                >
                                    Node.js
                                </TechBadgeEnhanced>
                                
                                <TechBadgeEnhanced
                                    color="#ffffff"
                                    style={{ top: '50%', left: '-100px' }}
                                    animate={{ y: [0, -8, 0], rotate: [-1, 4, -1] }}
                                    transition={{ duration: 5, repeat: Infinity, repeatType: 'mirror', ease: "easeInOut", delay: 0.6 }}
                                    whileHover={{ scale: 1.1 }}
                                >
                                    Express.js
                                </TechBadgeEnhanced>
                                
                                <TechBadgeEnhanced
                                    color="#47A248"
                                    style={{ top: '45%', right: '-80px' }}
                                    animate={{ y: [0, 10, 0], rotate: [3, -2, 3] }}
                                    transition={{ duration: 4.2, repeat: Infinity, repeatType: 'mirror', ease: "easeInOut", delay: 0.9 }}
                                    whileHover={{ scale: 1.1 }}
                                >
                                    MongoDB
                                </TechBadgeEnhanced>
                                
                                <TechBadgeEnhanced
                                    color="#F24E1E"
                                    style={{ bottom: '20%', left: '-80px' }}
                                    animate={{ y: [0, -8, 0], rotate: [-3, 2, -3] }}
                                    transition={{ duration: 3.8, repeat: Infinity, repeatType: 'mirror', ease: "easeInOut", delay: 1.2 }}
                                    whileHover={{ scale: 1.1 }}
                                >
                                    Figma
                                </TechBadgeEnhanced>
                                
                                <TechBadgeEnhanced
                                    color="#854ce6"
                                    style={{ bottom: '10%', right: '-60px' }}
                                    animate={{ y: [0, 6, 0], rotate: [2, -4, 2] }}
                                    transition={{ duration: 4.5, repeat: Infinity, repeatType: 'mirror', ease: "easeInOut", delay: 1.5 }}
                                    whileHover={{ scale: 1.1 }}
                                >
                                    UI/UX
                                </TechBadgeEnhanced>
                            </TechBadgeContainer>
                            
                            {/* Designer Label */}
                            <DesignerLabel
                                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                transition={{ delay: 1, duration: 0.5 }}
                            >
                                <DesignerLabelText>
                                    UI/UX
                                    <span>DESIGNER</span>
                                </DesignerLabelText>
                            </DesignerLabel>
                        </div>
                    </HeroRightContainer>
                </HeroInnerContainer>

            </HeroContainer>
        </div>
    )
}

export default HeroSection
