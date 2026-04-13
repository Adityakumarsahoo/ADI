import React from 'react'
import { Nav, NavLink, NavbarContainer, NavLogo, NavItems, GitHubButton, RegistrationButton, ButtonContainer, MobileIcon, MobileMenu, MobileLink, LogoContainer, LogoImg } from './NavbarStyledComponent'
// import { DiCssdeck } from 'react-icons/di';
import { FaBars, FaGithub, FaUser, FaTools, FaBriefcase, FaProjectDiagram, FaGraduationCap, FaRegNewspaper, FaUserLock, FaUserPlus } from 'react-icons/fa';
import LogoDark from '../../images/logo_dark.png';
import { Bio as DefaultBio } from '../../data/constants';
import { useTheme } from 'styled-components';

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [bio, setBio] = React.useState(DefaultBio);
  const theme = useTheme()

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

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll);
    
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

    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <Nav scrolled={scrolled}>
      <NavbarContainer>
        <NavLogo to='/'>
          <LogoContainer>
            <LogoImg src={LogoDark} alt="logo" />
          </LogoContainer>
        </NavLogo>
        <MobileIcon>
          <FaBars onClick={() => {
            setIsOpen(!isOpen)
          }} />
        </MobileIcon>
        <NavItems>
          <NavLink href="#about"><FaUser /> About</NavLink>
          <NavLink href='#skills'><FaTools /> Skills</NavLink>
          <NavLink href='#experience'><FaBriefcase /> Experience</NavLink>
          <NavLink href='#projects'><FaProjectDiagram /> Projects</NavLink>
          <NavLink href='#education'><FaGraduationCap /> Education</NavLink>
          <NavLink href='/blogs'><FaRegNewspaper /> Blog</NavLink>
        </NavItems>
        <ButtonContainer>
          <GitHubButton href={bio.admin}><FaUserLock style={{ fontSize: '16px' }} /> Admin</GitHubButton>
          <RegistrationButton href={bio.registration}><FaUserPlus style={{ fontSize: '16px' }} /> Sign Up</RegistrationButton>
          <GitHubButton href={bio.github} target="_blank" style={{ padding: '0', width: '42px' }}>
            <FaGithub style={{ fontSize: '22px' }} />
          </GitHubButton>
        </ButtonContainer>
        {
          isOpen &&
          <MobileMenu isOpen={isOpen}>
            <MobileLink href="#about" onClick={() => {
              setIsOpen(!isOpen)
            }}><FaUser /> About</MobileLink>
            <MobileLink href='#skills' onClick={() => {
              setIsOpen(!isOpen)
            }}><FaTools /> Skills</MobileLink>
            <MobileLink href='#experience' onClick={() => {
              setIsOpen(!isOpen)
            }}><FaBriefcase /> Experience</MobileLink>
            <MobileLink href='#projects' onClick={() => {
              setIsOpen(!isOpen)
            }}><FaProjectDiagram /> Projects</MobileLink>
            <MobileLink href='#education' onClick={() => {
              setIsOpen(!isOpen)
            }}><FaGraduationCap /> Education</MobileLink>
            <MobileLink href='/blogs' onClick={() => {
              setIsOpen(!isOpen)
            }}><FaRegNewspaper /> Blog</MobileLink>
            <GitHubButton style={{padding: '10px 16px',background: `${theme.primary}`, color: 'white',width: 'max-content', gap: '8px'}} href={bio.admin}><FaUserLock /> Admin</GitHubButton>
            <RegistrationButton style={{padding: '10px 16px', width: 'max-content', gap: '8px'}} href={bio.registration}><FaUserPlus /> Sign Up</RegistrationButton>
            <GitHubButton style={{padding: '0', background: `${theme.primary}`, color: 'white', width: '42px', height: '42px'}} href={bio.github} target="_blank">
              <FaGithub style={{ fontSize: '22px' }} />
            </GitHubButton>
          </MobileMenu>
        }
      </NavbarContainer>
    </Nav>
  )
}

export default Navbar
