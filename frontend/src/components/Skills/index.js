import React, { useState, useEffect } from 'react'
import styled from 'styled-components'
import { motion } from 'framer-motion'
import { skills as defaultSkills } from '../../data/constants'

const Container = styled.div`
display: flex;
flex-direction: column;
justify-content: center;
position: relative;
z-index: 1;
align-items: center;
`

const Wrapper = styled.div`
position: relative;
display: flex;
justify-content: space-between;
align-items: center;
flex-direction: column;
width: 100%;
max-width: 1100px;
gap: 12px;
@media (max-width: 960px) {
    flex-direction: column;
}
`

export const Title = styled.div`
  font-size: 42px;
  text-align: center;
  font-weight: 800;
  margin-top: 20px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 18px;
  letter-spacing: -0.5px;

  /* Gradient text */
  background: linear-gradient(135deg, #ffffff 0%, #c084fc 40%, #60c8ff 80%, #ffffff 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  background-size: 200% 200%;
  animation: titleGradientFlow 5s ease infinite;
  filter: drop-shadow(0 0 18px rgba(133,76,230,0.35));

  /* Decorative side lines */
  &::before,
  &::after {
    content: '';
    flex: 1;
    max-width: 80px;
    height: 2px;
    border-radius: 999px;
    background: linear-gradient(90deg, transparent, rgba(133,76,230,0.7), rgba(0,194,255,0.7));
    flex-shrink: 0;
  }
  &::before {
    background: linear-gradient(270deg, transparent, rgba(133,76,230,0.7), rgba(0,194,255,0.7));
  }

  /* Underline glow bar */
  span.title-underline {
    display: none;
  }

  &:hover {
    animation: titleGradientFlow 2s ease infinite;
    filter: drop-shadow(0 0 28px rgba(133,76,230,0.6));
  }

  @keyframes titleGradientFlow {
    0%   { background-position: 0% 50%; }
    50%  { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  @media (max-width: 768px) {
    margin-top: 12px;
    font-size: 32px;
    gap: 12px;
    &::before, &::after { max-width: 48px; }
  }
`;

export const Desc = styled.div`
    font-size: 16px;
    text-align: center;
    max-width: 720px;
    width: 100%;
    line-height: 1.65;
    color: ${({ theme }) => theme.text_secondary};
    margin-top: 14px;
    padding: 14px 18px;
    border-radius: 16px;
    border: 1px dashed ${({ theme }) => theme.primary + 28};
    border-left: 6px solid ${({ theme }) => theme.primary};
    background:
      linear-gradient(135deg, rgba(255, 255, 255, 0.10), rgba(255, 255, 255, 0.03)),
      radial-gradient(120% 140% at 18% 20%, rgba(133, 76, 230, 0.10), transparent 60%),
      rgba(133, 76, 230, 0.03);
    box-shadow: 0 16px 44px rgba(0, 0, 0, 0.32);
    backdrop-filter: blur(10px);
    position: relative;
    overflow: hidden;

    &::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(120deg, rgba(255, 255, 255, 0.16), rgba(255, 255, 255, 0));
      opacity: 0.22;
      pointer-events: none;
    }

    @media (max-width: 768px) {
        font-size: 14px;
        padding: 12px 14px;
    }
`;

const SkillsContainer = styled.div`
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  margin-top: 30px;
  gap: 30px;
  justify-content: center;
`

const Skill = styled(motion.div)`
  width: 100%;
  max-width: 500px;
  background: ${({ theme }) => theme.card};
  border: 1px solid rgba(255,255,255,0.08);
  box-shadow: 0 8px 24px rgba(0,0,0,0.18);
  border-radius: 20px;
  padding: 24px 36px;
  position: relative;
  overflow: hidden;
  z-index: 0;
  will-change: transform, opacity;
  
  /* Glassmorphic background effect */
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
  }
  
  &:hover {
    box-shadow: 0 18px 42px rgba(0,0,0,0.35),
                0 0 18px rgba(133,76,230,0.45),
                0 0 32px rgba(0,194,255,0.35),
                0 0 44px rgba(255,122,224,0.35),
                inset 0 0 24px rgba(255,255,255,0.06);
    border: 1px solid transparent;
    background: ${({ theme }) => `linear-gradient(${theme.card}, ${theme.card}) padding-box, conic-gradient(from 0deg, #854ce6, #00c2ff, #ff7ae0, #854ce6) border-box`};
  }
  
  /* Shine effect on hover */
  &::after {
    content: '';
    position: absolute;
    inset: -2px;
    border-radius: 22px;
    pointer-events: none;
    opacity: 0;
    background: linear-gradient(120deg, rgba(255,255,255,0) 20%, rgba(255,255,255,0.16) 45%, rgba(255,255,255,0) 70%);
    transform: translateX(-60%);
  }
  &:hover::after {
    opacity: 0.6;
    animation: sheen 900ms ease forwards;
  }
  
  /* Animated gradient border on hover */
  .glow-border {
    position: absolute;
    inset: 0;
    border-radius: 20px;
    padding: 2px;
    background: conic-gradient(from 0deg, #854ce6, #00c2ff, #ff7ae0, #854ce6);
    -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    opacity: 0;
    transition: opacity 0.3s ease;
    animation: rotateBorder 4s linear infinite;
  }
  
  &:hover .glow-border {
    opacity: 1;
  }
  
  @keyframes sheen {
    0% { transform: translateX(-60%); }
    100% { transform: translateX(60%); }
  }
  @keyframes neonDrift {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
  @keyframes rotateBorder {
    0% { filter: hue-rotate(0deg); }
    100% { filter: hue-rotate(360deg); }
  }
  
  @media (max-width: 768px) {
    max-width: 400px;
    padding: 16px 28px;
  }
  @media (max-width: 500px) {
    max-width: 330px;
    padding: 14px 24px;
  }
`

const SkillTitle = styled.h2`
  font-size: 28px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_secondary};
  margin-bottom: 20px;
  text-align: center;
`

const SkillList = styled(motion.div)`
  display: flex;
  justify-content: center; 
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 20px;
`

const SkillItem = styled(motion.div)`
  font-size: 16px;
  font-weight: 400;
  color: ${({ theme }) => theme.text_primary + 80};
  border: 1px solid rgba(255,255,255,0.12);
  border-radius: 14px;
  padding: 14px 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  position: relative;
  background: rgba(255,255,255,0.04);
  box-shadow: 0 2px 8px rgba(0,0,0,0.12);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  backdrop-filter: blur(8px);
  
  /* Top highlight */
  &::before {
    content: '';
    position: absolute;
    left: 10px;
    right: 10px;
    top: 0;
    height: 1px;
    border-radius: 2px;
    background: linear-gradient(90deg, rgba(255,255,255,0.15), rgba(255,255,255,0));
    opacity: 0.6;
  }
  
  &:hover {
    transform: translateY(-4px) scale(1.02);
    background: linear-gradient(135deg, rgba(133,76,230,0.15), rgba(0,194,255,0.1));
    border-color: ${({ theme }) => theme.primary};
    box-shadow: 0 12px 28px rgba(0,0,0,0.3),
                0 0 20px rgba(133,76,230,0.4),
                inset 0 1px 0 rgba(255,255,255,0.1);
    color: ${({ theme }) => theme.text_primary};
    
    img {
      transform: scale(1.15) rotate(-5deg);
      filter: drop-shadow(0 0 8px rgba(133,76,230,0.6));
    }
  }
  
  img {
    transition: transform 0.3s ease, filter 0.3s ease;
  }
  
  @media (max-width: 768px) {
    font-size: 14px;
    padding: 10px 14px;
  }
  @media (max-width: 500px) {
    font-size: 14px;
    padding: 8px 12px;
  }
`

const SkillImage = styled.img.attrs({
  referrerPolicy: 'no-referrer',
  onError: (e) => {
    e.currentTarget.src = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw=='
  }
})`
  width: 24px;
  height: 24px;
`


const Skills = () => {
  const [skills, setSkills] = useState(defaultSkills);
  const cardVariants = {
    hidden: (i) => ({ opacity: 0, y: 30, x: i % 2 === 0 ? -20 : 20 }),
    show: {
      opacity: 1, y: 0, x: 0,
      transition: { type: 'spring', stiffness: 100, damping: 20 }
    },
  };

  const listVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.045, delayChildren: 0.08 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10, scale: 0.98 },
    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.22, ease: 'easeOut' } },
  };

  useEffect(() => {
    // API Imports
    const { fetchSkills } = require('../../utils/api');
    
    const loadSkills = async () => {
        try {
            const res = await fetchSkills();
            if (Array.isArray(res.data) && res.data.length > 0) {
                setSkills(res.data);
            }
        } catch (err) {
            console.error(err);
        }
    }
    loadSkills();
  }, []);

  return (
    <Container id="skills">
      <Wrapper>
        <Title as={motion.div} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.6 }} transition={{ duration: 0.35, ease: 'easeOut' }}>Skills</Title>
        <Desc as={motion.div} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.6 }} transition={{ duration: 0.35, ease: 'easeOut', delay: 0.05 }}>Here are some of the skills I’ve been working with over the past two years.</Desc>
        <SkillsContainer>
          {skills.map((skill, index) => (
            <Skill
              key={skill.title}
              variants={cardVariants}
              custom={index}
              initial="hidden"
              whileInView="show"
              viewport={{ once: false, amount: 0.3 }}
              whileHover={{ y: -6, transition: { duration: 0.25, ease: 'easeOut' } }}
            >
              <SkillTitle>{skill.title}</SkillTitle>
              <SkillList variants={listVariants}>
                {skill.skills.map((item) => (
                  <SkillItem key={item.name} variants={itemVariants}>
                    <SkillImage src={item.image}/>
                    {item.name}
                  </SkillItem>
                ))}
              </SkillList>
            </Skill>
          ))}

        </SkillsContainer>
      </Wrapper>
    </Container>
  )
}

export default Skills
