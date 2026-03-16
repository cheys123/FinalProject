import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent],
  template: `
    <app-navbar></app-navbar>
    <main><router-outlet></router-outlet></main>
    <footer class="footer">
      <div class="container">
        <div class="footer-brand"><i class="fas fa-search-location"></i> Campus<strong>Finder</strong></div>
        <p>Web-Based Lost & Found System — Holy Angel University</p>
        <p class="footer-sub">6AWEB Project · School of Computing · March 2026</p>
        <p class="footer-sub">San Pedro · Macabali · Guiao · Yamzon</p>
      </div>
    </footer>
  `,
  styles: [`
    .footer{background:#1f2937;color:#9ca3af;padding:32px 0;text-align:center;margin-top:64px}
    .footer-brand{font-size:20px;font-weight:700;color:#fff;margin-bottom:8px;display:flex;align-items:center;justify-content:center;gap:8px}
    .footer-brand i{color:#f87171}
    .footer p{font-size:14px;margin-bottom:4px}
    .footer-sub{font-size:12px;color:#6b7280}
  `]
})
export class AppComponent {}
