import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../../shared/components/navbar/navbar.component';
import { AnimateOnScrollDirective } from '../../shared/directives/animate-on-scroll.directive';
import { PublicDataService } from '../../core/services/public-data.service';
import { Profile } from '../../core/models/profile.model';
import { Education } from '../../core/models/education.model';
import { Experience } from '../../core/models/experience.model';
import { Certification } from '../../core/models/certification.model';
import { Skill } from '../../core/models/skill.model';
import { SocialLink } from '../../core/models/social-link.model';
import { ContactMessage } from '../../core/models/contact-message.model';

@Component({
  selector: 'app-public-home',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, NavbarComponent, AnimateOnScrollDirective],
  templateUrl: './public-home.component.html',
  styleUrl: './public-home.component.css'
})
export class PublicHomeComponent implements OnInit {
  profile = signal<Profile | null>(null);
  education = signal<Education[]>([]);
  experience = signal<Experience[]>([]);
  certifications = signal<Certification[]>([]);
  skills = signal<Skill[]>([]);
  socialLinks = signal<SocialLink[]>([]);

  contactForm: ContactMessage = { senderName: '', senderEmail: '', message: '' };
  contactStatus = signal<'idle' | 'sending' | 'sent' | 'error'>('idle');

  groupedSkills = signal<{ category: string; skills: Skill[] }[]>([]);

  constructor(private dataService: PublicDataService) {}

  ngOnInit(): void {
    this.dataService.getProfile().subscribe({
      next: (p) => this.profile.set(p),
      error: () => this.profile.set(null)
    });

    this.dataService.getExperience().subscribe((data) => {
      this.experience.set(
        [...data].sort((a, b) => {
          if (a.currentlyWorking && !b.currentlyWorking) return -1;
          if (!a.currentlyWorking && b.currentlyWorking) return 1;
          return (b.startDate || '').localeCompare(a.startDate || '');
        })
      );
    });

    this.dataService.getEducation().subscribe((data) => {
      this.education.set([...data].sort((a, b) => (b.endDate || '').localeCompare(a.endDate || '')));
    });

    this.dataService.getCertifications().subscribe((data) => {
      this.certifications.set(
        [...data].sort((a, b) => (b.issueDate || '').localeCompare(a.issueDate || ''))
      );
    });

    this.dataService.getSkills().subscribe((data) => {
      this.skills.set(data);
      const groups = new Map<string, Skill[]>();
      for (const skill of data) {
        const cat = skill.category || 'Other';
        if (!groups.has(cat)) groups.set(cat, []);
        groups.get(cat)!.push(skill);
      }
      this.groupedSkills.set(
        Array.from(groups.entries()).map(([category, skills]) => ({ category, skills }))
      );
    });

    this.dataService.getSocialLinks().subscribe((data) => this.socialLinks.set(data));
  }

  submitContact(): void {
    if (!this.contactForm.senderName || !this.contactForm.senderEmail || !this.contactForm.message) return;

    this.contactStatus.set('sending');
    this.dataService.submitContactMessage(this.contactForm).subscribe({
      next: () => {
        this.contactStatus.set('sent');
        this.contactForm = { senderName: '', senderEmail: '', message: '' };
      },
      error: () => this.contactStatus.set('error')
    });
  }

  formatDateRange(start?: string, end?: string, current?: boolean): string {
    const fmt = (d?: string) => d ? new Date(d).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : '';
    if (current) return `${fmt(start)} — Present`;
    return end ? `${fmt(start)} — ${fmt(end)}` : fmt(start);
  }
}
