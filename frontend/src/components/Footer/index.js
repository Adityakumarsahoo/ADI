import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import InstagramIcon from '@mui/icons-material/Instagram';
import { Bio } from '../../data/constants';

const FooterContainer = styled.div`
  width: 100%;
  padding: 3rem 0 2rem;
  display: flex;
  justify-content: center;
  background: linear-gradient(180deg, transparent 0%, rgba(133, 76, 230, 0.03) 50%, rgba(0, 0, 0, 0.2) 100%);
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(133, 76, 230, 0.5), rgba(0, 194, 255, 0.5), transparent);
  }
`;


const FooterWrapper = styled.footer`
  width: 100%;
  max-width: 1200px;
  display: flex;
  flex-direction: column;
  gap: 24px;
  align-items: center;
  padding: 2rem 1rem;
  color: ${({ theme }) => theme.text_primary};
  position: relative;
  
  /* Subtle glow effect */
  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 60%;
    height: 200px;
    background: radial-gradient(ellipse, rgba(133, 76, 230, 0.08) 0%, transparent 70%);
    pointer-events: none;
  }
`;

const Logo = styled.h1`
  font-weight: 800;
  font-size: 28px;
  background: linear-gradient(135deg, ${({ theme }) => theme.primary} 0%, #00c2ff 50%, #ff7ae0 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  background-size: 200% 200%;
  animation: logoGradient 4s ease infinite;
  filter: drop-shadow(0 0 12px rgba(133, 76, 230, 0.4));
  
  @keyframes logoGradient {
    0%, 100% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
  }
  
  &:hover {
    animation: logoGradient 1.5s ease infinite;
    filter: drop-shadow(0 0 20px rgba(133, 76, 230, 0.7));
  }
`;

const Nav = styled.nav`
  width: 100%;
  max-width: 800px;
  margin-top: 0.5rem;
  display: flex;
  flex-direction: row;
  gap: 2rem;
  justify-content: center;
  @media (max-width: 768px) {
    flex-wrap: wrap;
    gap: 1rem;
    justify-content: center;
    text-align: center;
    font-size: 12px;
  }
`;

const NavLink = styled.a`
color: ${({ theme }) => theme.text_primary};
  text-decoration: none;
  font-size: 1.2rem;
  transition: color 0.2s ease-in-out;
  &:hover {
    color: ${({ theme }) => theme.primary};
  }
  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

const SocialMediaIcons = styled.div`
  display: flex;
  margin-top: 1rem;
  gap: 16px;
  flex-wrap: wrap;
  justify-content: center;
`;

const SocialMediaIcon = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(133, 76, 230, 0.1), rgba(0, 194, 255, 0.08));
  border: 1px solid rgba(133, 76, 230, 0.3);
  font-size: 1.5rem;
  color: ${({ theme }) => theme.text_primary};
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  backdrop-filter: blur(8px);
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background: linear-gradient(135deg, rgba(133, 76, 230, 0.3), rgba(0, 194, 255, 0.3));
    opacity: 0;
    transition: opacity 0.3s ease;
  }
  
  svg {
    position: relative;
    z-index: 1;
    transition: transform 0.3s ease;
  }
  
  &:hover {
    transform: translateY(-4px) scale(1.1);
    border-color: ${({ theme }) => theme.primary};
    box-shadow: 0 8px 24px rgba(133, 76, 230, 0.4),
                0 0 20px rgba(0, 194, 255, 0.3);
    
    &::before {
      opacity: 1;
    }
    
    svg {
      transform: scale(1.2) rotate(-5deg);
      color: ${({ theme }) => theme.white};
    }
  }
`;

const Copyright = styled.p`
  margin-top: 1.5rem;
  font-size: 0.9rem;
  color: ${({ theme }) => theme.soft2};
  text-align: center;
  padding: 1rem;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  width: 100%;
  max-width: 800px;
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    top: -1px;
    left: 50%;
    transform: translateX(-50%);
    width: 100px;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(133, 76, 230, 0.6), transparent);
  }
`;

function Footer() {
  const [bioData, setBioData] = useState(Bio);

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
                setBioData(mergeBio(Bio, res.data));
            }
        } catch (err) {
            console.error(err);
        }
    }
    loadBio();
  }, []);

  return (
    <FooterContainer>
      <FooterWrapper>
        <Logo>{bioData.name}</Logo>
        <Nav>
          <NavLink href="#about">About</NavLink>
          <NavLink href="#skills">Skills</NavLink>
          <NavLink href="#experience">Experience</NavLink>
          <NavLink href="#projects">Projects</NavLink>
          <NavLink href="#education">Education</NavLink>
          <NavLink href="/blogs">Blog</NavLink>
        </Nav>
        <SocialMediaIcons>
          {bioData.facebook && <SocialMediaIcon href={bioData.facebook} target="display"><FacebookIcon /></SocialMediaIcon>}
          {bioData.twitter && <SocialMediaIcon href={bioData.twitter} target="display"><TwitterIcon /></SocialMediaIcon>}
          {bioData.linkedin && <SocialMediaIcon href={bioData.linkedin} target="display"><LinkedInIcon /></SocialMediaIcon>}
          {bioData.insta && <SocialMediaIcon href={bioData.insta} target="display"><InstagramIcon /></SocialMediaIcon>}
        </SocialMediaIcons>
        <Copyright>
          &copy; 2025 {bioData.name}. All rights reserved.
        </Copyright>

      </FooterWrapper>
    </FooterContainer>
  );
}

export default Footer;
