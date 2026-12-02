import fs from 'node:fs';
import path from 'node:path';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import {
  codingProfile,
  navigationLinks,
  personalInfo,
  projects,
  socialLinks,
  technicalSkillCategories,
} from './data/portfolioData';

describe('Vansh Bhardwaj Portfolio', () => {
  it('renders semantic landmarks, single h1, and all required sections', () => {
    const { container } = render(<App />);

    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();

    const h1Elements = container.querySelectorAll('h1');
    expect(h1Elements).toHaveLength(1);
    expect(h1Elements[0]).toHaveTextContent(personalInfo.name);

    for (const nav of navigationLinks) {
      expect(document.getElementById(nav.id)).toBeInTheDocument();
    }
  });

  it('displays the actual profile photograph from public/images/profile.jpg with high fetch priority', () => {
    render(<App />);

    const profileImg = screen.getByRole('img', {
      name: personalInfo.profileImageAlt,
    });
    expect(profileImg).toHaveAttribute('src', '/images/profile.jpg');
    expect(profileImg).toHaveAttribute('fetchpriority', 'high');

    const diskPath = path.resolve(process.cwd(), 'public/images/profile.jpg');
    expect(fs.existsSync(diskPath)).toBe(true);
    expect(fs.statSync(diskPath).size).toBeGreaterThan(0);
  });

  it('renders working navigation links and an accessible mobile menu toggle', async () => {
    const user = userEvent.setup();
    render(<App />);

    const primaryNav = screen.getByRole('navigation', { name: 'Primary' });
    for (const link of navigationLinks) {
      const anchor = within(primaryNav).getByRole('link', { name: link.label });
      expect(anchor).toHaveAttribute('href', link.href);
    }

    const menuButton = screen.getByRole('button', {
      name: /open navigation menu/i,
    });
    expect(menuButton).toHaveAttribute('aria-expanded', 'false');

    await user.click(menuButton);
    expect(menuButton).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('navigation', { name: 'Mobile' })).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(menuButton).toHaveAttribute('aria-expanded', 'false');
    expect(
      screen.queryByRole('navigation', { name: 'Mobile' })
    ).not.toBeInTheDocument();
  });

  it('toggles between dark and light themes cleanly', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');

    const themeBtn = screen.getByRole('button', {
      name: /switch to light theme/i,
    });
    await user.click(themeBtn);

    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(window.localStorage.getItem('vb-portfolio-theme')).toBe('light');
  });

  it('includes valid GitHub, LinkedIn, and Codolio links across hero, nav, coding section, contact, and footer', () => {
    render(<App />);

    const expectedUrls = {
      github: 'https://github.com/its-VanshB',
      linkedin: 'https://www.linkedin.com/in/vansh-bhardwaj-36404b278/',
      codolio: 'https://codolio.com/profile/its_Vansh_Bhardwaj',
    };

    for (const social of socialLinks) {
      expect(social.url).toBe(expectedUrls[social.id]);
    }

    const codolioLinks = screen
      .getAllByRole('link')
      .filter((a) => a.getAttribute('href') === expectedUrls.codolio);

    // Appears in Navbar, Hero, Coding Profiles section, Contact section, and Footer
    expect(codolioLinks.length).toBeGreaterThanOrEqual(5);
    codolioLinks.forEach((link) => {
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    });

    const githubProfileLinks = screen
      .getAllByRole('link')
      .filter((a) => a.getAttribute('href') === expectedUrls.github);
    expect(githubProfileLinks.length).toBeGreaterThanOrEqual(4);

    const linkedinLinks = screen
      .getAllByRole('link')
      .filter((a) => a.getAttribute('href') === expectedUrls.linkedin);
    expect(linkedinLinks.length).toBeGreaterThanOrEqual(4);
  });

  it('renders all three verified GitHub projects with working repo links and live project links', () => {
    render(<App />);

    expect(projects).toHaveLength(3);

    const expectedProjects = [
      {
        repoUrl: 'https://github.com/its-VanshB/Youtube_Management_Platform',
        liveUrl: 'https://youtubemanagementplatform-frontend.vercel.app/',
      },
      {
        repoUrl: 'https://github.com/its-VanshB/Project-Management-Platform-Backend',
        liveUrl: 'https://frontend-rho-indol-41.vercel.app/login',
      },
      {
        repoUrl: 'https://github.com/its-VanshB/Project-Dr-Akshay-Bhardwaj',
        liveUrl:
          'https://dr-akshay-bhardwaj-eqvt7fksj-vanshbhardwaj170306-1945s-projects.vercel.app/',
      },
    ];

    projects.forEach((project, idx) => {
      expect(project.repoUrl).toBe(expectedProjects[idx].repoUrl);
      expect(project.liveUrl).toBe(expectedProjects[idx].liveUrl);

      const repoLink = screen.getByRole('link', {
        name: `GitHub Repository for ${project.name}`,
      });
      expect(repoLink).toHaveAttribute('href', project.repoUrl);
      expect(repoLink).toHaveAttribute('target', '_blank');
      expect(repoLink).toHaveAttribute('rel', 'noopener noreferrer');

      const liveLink = screen.getByRole('link', {
        name: `Live Project for ${project.name}`,
      });
      expect(liveLink).toHaveAttribute('href', project.liveUrl);
      expect(liveLink).toHaveAttribute('target', '_blank');
      expect(liveLink).toHaveAttribute('rel', 'noopener noreferrer');
    });
  });

  it('excludes unverified PostgreSQL from skills and renders no fake percentage bars', () => {
    const { container } = render(<App />);

    const dbCategory = technicalSkillCategories.find((c) => c.id === 'database');
    expect(dbCategory.skills).toEqual(['MongoDB', 'Mongoose']);
    expect(screen.queryByText(/postgresql/i)).not.toBeInTheDocument();
    expect(container.querySelectorAll('progress')).toHaveLength(0);
    expect(screen.queryByText(/95%|90%/)).not.toBeInTheDocument();
  });

  it('renders verified Codolio statistics and education details accurately', () => {
    render(<App />);

    const codingSection = document.getElementById('coding');
    expect(within(codingSection).getByText(codingProfile.platformName)).toBeInTheDocument();
    expect(within(codingSection).getByText('313')).toBeInTheDocument();
    expect(within(codingSection).getByText('31')).toBeInTheDocument();
    expect(within(codingSection).getByText('136')).toBeInTheDocument();

    const educationSection = document.getElementById('education');
    expect(
      within(educationSection).getByText(/B\.Tech in Computer Science and Engineering/i)
    ).toBeInTheDocument();
    expect(within(educationSection).getByText(/Quantum University/i)).toBeInTheDocument();
    expect(within(educationSection).getByText(/3rd Year/i)).toBeInTheDocument();
    expect(within(educationSection).getByText(/5th Semester/i)).toBeInTheDocument();
    expect(within(educationSection).queryByText(/cgpa/i)).not.toBeInTheDocument();
  });

  it('does not render a fake contact form and includes a dynamic copyright year in the footer', () => {
    const { container } = render(<App />);

    expect(container.querySelectorAll('form')).toHaveLength(0);

    const footer = screen.getByRole('contentinfo');
    const currentYear = String(new Date().getFullYear());
    expect(footer).toHaveTextContent(currentYear);
    expect(footer).toHaveTextContent(personalInfo.name);
  });
});
