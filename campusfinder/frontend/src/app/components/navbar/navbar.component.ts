import { Component, HostListener } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  template: `
    <nav class="navbar" [class.scrolled]="scrolled">
      <div class="container nav-inner">
        <a routerLink="/" class="brand">
          <i class="fas fa-search-location"></i>
          <span>Campus<strong>Finder</strong></span>
        </a>
        <button class="hamburger" (click)="toggle()" [class.open]="open">
          <span></span><span></span><span></span>
        </button>
        <ul class="nav-links" [class.open]="open">
          <li><a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}" (click)="close()">Home</a></li>
          <li><a routerLink="/browse" routerLinkActive="active" (click)="close()">Browse Items</a></li>
          <li>
            <a routerLink="/report-lost" class="nav-btn outline" (click)="close()">
              <i class="fas fa-exclamation-circle"></i> Report Lost
            </a>
          </li>
          <li>
            <a routerLink="/report-found" class="nav-btn filled" (click)="close()">
              <i class="fas fa-hand-holding"></i> Post Found
            </a>
          </li>
        </ul>
      </div>
    </nav>
  `,
  styles: [`
    .navbar{position:sticky;top:0;z-index:100;background:#fff;border-bottom:1px solid #e5e7eb;transition:box-shadow .2s}
    .navbar.scrolled{box-shadow:0 2px 12px rgba(0,0,0,.1)}
    .nav-inner{display:flex;align-items:center;justify-content:space-between;height:64px}
    .brand{display:flex;align-items:center;gap:10px;font-size:20px;color:#7B0D1E;font-weight:600}
    .brand strong{font-weight:800}
    .nav-links{display:flex;align-items:center;gap:6px;list-style:none}
    .nav-links a{padding:7px 14px;border-radius:7px;font-size:14px;font-weight:500;color:#374151;transition:all .2s}
    .nav-links a:hover{background:#f3f4f6;color:#7B0D1E}
    .nav-links a.active{color:#7B0D1E;font-weight:600}
    .nav-btn{display:inline-flex;align-items:center;gap:6px;font-size:13px!important;padding:8px 14px!important;border-radius:7px;transition:all .2s}
    .nav-btn.outline{border:1.5px solid #7B0D1E;color:#7B0D1E!important;background:transparent!important}
    .nav-btn.outline:hover{background:#7B0D1E!important;color:#fff!important}
    .nav-btn.filled{background:#7B0D1E!important;color:#fff!important;border:1.5px solid #7B0D1E}
    .nav-btn.filled:hover{background:#5a0916!important}
    .hamburger{display:none;flex-direction:column;gap:5px;background:none;border:none;padding:4px;cursor:pointer}
    .hamburger span{display:block;width:24px;height:2px;background:#374151;border-radius:2px;transition:all .3s}
    @media(max-width:768px){
      .hamburger{display:flex}
      .nav-links{display:none;position:absolute;top:64px;left:0;right:0;background:#fff;flex-direction:column;padding:12px 16px;border-top:1px solid #e5e7eb;box-shadow:0 8px 20px rgba(0,0,0,.1);gap:4px}
      .nav-links.open{display:flex}
      .nav-links li{width:100%}
      .nav-links a{display:block;text-align:center;width:100%}
    }
  `]
})
export class NavbarComponent {
  scrolled = false;
  open = false;
  @HostListener('window:scroll') onScroll() { this.scrolled = window.scrollY > 10; }
  toggle() { this.open = !this.open; }
  close() { this.open = false; }
}
