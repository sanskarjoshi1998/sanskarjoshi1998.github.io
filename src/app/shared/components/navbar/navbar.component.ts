import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  standalone: true,
  template: `
    <nav class="navbar">
      <div class="container nav-inner">
        <a href="#home" class="logo">Portfolio</a>
        <div class="nav-links">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#education">Education</a>
          <a href="#skills">Skills</a>
          <a href="#certifications">Certifications</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      position: sticky;
      top: 0;
      z-index: 50;
      backdrop-filter: blur(12px);
      background: rgba(11, 14, 20, 0.75);
      border-bottom: 1px solid var(--color-border);
    }
    .nav-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 64px;
    }
    .logo {
      font-weight: 800;
      letter-spacing: -0.02em;
      font-size: 1.1rem;
    }
    .nav-links {
      display: flex;
      gap: 28px;
    }
    .nav-links a {
      color: var(--color-text-secondary);
      font-size: 0.9rem;
      font-weight: 500;
      transition: color 0.15s ease;
    }
    .nav-links a:hover {
      color: var(--color-text-primary);
    }
    @media (max-width: 720px) {
      .nav-links { display: none; }
    }
  `]
})
export class NavbarComponent {}
