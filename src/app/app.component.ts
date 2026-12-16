import {Component} from '@angular/core';
import {FormsModule, NgForm} from '@angular/forms';
import {jsonData} from './data/dummy.data';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  data = jsonData;
  theme = document.documentElement.dataset['theme'] ?? 'dark';
  menuOpen = false;
  contact = {name: '', subject: '', message: ''};
  email = 'bodrulaminiu@gmail.com';
  copied = false;

  nav = [
    {id: 'expertise', label: 'Expertise'},
    {id: 'work', label: 'Work'},
    {id: 'experience', label: 'Experience'},
    {id: 'skills', label: 'Skills'},
    {id: 'contact', label: 'Contact'},
  ];

  socials = this.data.socials;

  platformName(p: string) {
    return ({linkedin: 'LinkedIn', github: 'GitHub', phone: 'Phone'} as Record<string, string>)[p] ?? p;
  }

  toggleTheme() {
    this.theme = this.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset['theme'] = this.theme;
    try { localStorage.setItem('theme', this.theme); } catch {}
  }

  go(event: Event, id: string) {
    // <base href="/"> would turn a plain #hash link into a navigation
    event.preventDefault();
    this.menuOpen = false;
    document.getElementById(id)?.scrollIntoView();
  }

  send(form: NgForm) {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }
    const body = `${this.contact.message}\n\n${this.contact.name}`;
    location.href = `mailto:${this.email}?subject=${encodeURIComponent(this.contact.subject)}&body=${encodeURIComponent(body)}`;
  }

  async copyEmail() {
    try {
      await navigator.clipboard.writeText(this.email);
      this.copied = true;
      setTimeout(() => (this.copied = false), 2000);
    } catch {}
  }
}
