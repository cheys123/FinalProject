import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ItemService } from '../../services/item.service';
import { Item, StatsResponse } from '../../models/item.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CommonModule],
  template: `
    <!-- HERO -->
    <section class="hero">
      <div class="container hero-inner">
        <div class="hero-text">
          <div class="hero-badge"><i class="fas fa-university"></i> Holy Angel University</div>
          <h1>Lost Something on<br><span>Campus?</span> We Can Help.</h1>
          <p>CampusFinder is HAU's centralized Lost & Found platform. Report lost items, post found belongings, and search our live database — all in one place.</p>
          <div class="hero-btns">
            <a routerLink="/report-lost" class="btn btn-white btn-lg"><i class="fas fa-exclamation-circle"></i> Report Lost Item</a>
            <a routerLink="/browse" class="btn btn-outline-white btn-lg"><i class="fas fa-search"></i> Browse Items</a>
          </div>
        </div>
        <div class="stats-cards">
          <div class="stat-card">
            <div class="stat-icon lost"><i class="fas fa-search"></i></div>
            <div class="stat-num">{{ stats.lost }}</div>
            <div class="stat-label">Lost Reports</div>
          </div>
          <div class="stat-card">
            <div class="stat-icon found"><i class="fas fa-hand-holding"></i></div>
            <div class="stat-num">{{ stats.found }}</div>
            <div class="stat-label">Found Items</div>
          </div>
          <div class="stat-card">
            <div class="stat-icon claimed"><i class="fas fa-check-circle"></i></div>
            <div class="stat-num">{{ stats.claimed }}</div>
            <div class="stat-label">Items Returned</div>
          </div>
        </div>
      </div>
    </section>

    <!-- HOW IT WORKS -->
    <section class="section bg-white">
      <div class="container">
        <div class="sec-title">
          <h2>How It Works</h2>
          <p>Simple 3-step process to report or find your belongings</p>
        </div>
        <div class="steps">
          <div class="step" *ngFor="let s of steps; let i = index">
            <div class="step-num">{{ i + 1 }}</div>
            <div class="step-icon"><i class="fas {{ s.icon }}"></i></div>
            <h3>{{ s.title }}</h3>
            <p>{{ s.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- RECENT ITEMS -->
    <section class="section">
      <div class="container">
        <div class="sec-header">
          <h2>Recent Reports</h2>
          <a routerLink="/browse" class="see-all">See All <i class="fas fa-arrow-right"></i></a>
        </div>
        <div class="spinner-wrap" *ngIf="loading"><div class="spinner"></div></div>
        <div class="items-grid" *ngIf="!loading">
          <div class="item-card" *ngFor="let item of recent" [routerLink]="['/item', item._id]">
            <div class="card-header" [class.lost]="item.type==='lost'" [class.found]="item.type==='found'">
              <span class="badge" [class.badge-lost]="item.type==='lost'" [class.badge-found]="item.type==='found'">{{ item.type }}</span>
              <span class="card-date">{{ item.date | date:'MMM d' }}</span>
            </div>
            <div class="card-body">
              <div class="card-cat"><i class="fas fa-tag"></i> {{ item.category }}</div>
              <h3>{{ item.title }}</h3>
              <p>{{ item.description.length > 90 ? (item.description | slice:0:90) + '...' : item.description }}</p>
              <div class="card-loc"><i class="fas fa-map-marker-alt"></i> {{ item.location }}</div>
            </div>
          </div>
        </div>
        <div class="empty" *ngIf="!loading && recent.length === 0">
          <i class="fas fa-box-open"></i><p>No items yet. Be the first to report!</p>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="cta">
      <div class="container cta-inner">
        <h2>Found something on campus?</h2>
        <p>Help a fellow HAU student — post it here, it only takes a minute.</p>
        <a routerLink="/report-found" class="btn btn-white btn-lg"><i class="fas fa-hand-holding"></i> Post Found Item</a>
      </div>
    </section>
  `,
  styles: [`
    /* HERO */
    .hero{background:linear-gradient(135deg,#7B0D1E 0%,#9b1d2e 60%,#c0392b 100%);color:#fff;padding:72px 0 60px}
    .hero-inner{display:flex;align-items:center;gap:48px}
    .hero-text{flex:1}
    .hero-badge{display:inline-flex;align-items:center;gap:6px;background:rgba(255,255,255,.15);border-radius:20px;padding:6px 14px;font-size:13px;margin-bottom:20px}
    .hero-text h1{font-size:42px;font-weight:800;line-height:1.2;margin-bottom:16px}
    .hero-text h1 span{color:#fca5a5}
    .hero-text p{font-size:16px;opacity:.9;margin-bottom:28px;max-width:480px;line-height:1.7}
    .hero-btns{display:flex;gap:12px;flex-wrap:wrap}
    .btn-white{background:#fff;color:#7B0D1E;border:2px solid #fff;display:inline-flex;align-items:center;gap:8px;padding:13px 24px;border-radius:8px;font-size:15px;font-weight:600;transition:all .2s}
    .btn-white:hover{background:#fef2f2}
    .btn-outline-white{background:transparent;color:#fff;border:2px solid rgba(255,255,255,.6);display:inline-flex;align-items:center;gap:8px;padding:13px 24px;border-radius:8px;font-size:15px;font-weight:600;transition:all .2s}
    .btn-outline-white:hover{background:rgba(255,255,255,.15);border-color:#fff}
    .stats-cards{display:flex;flex-direction:column;gap:12px;min-width:220px}
    .stat-card{background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.2);border-radius:12px;padding:16px 20px;display:flex;align-items:center;gap:16px}
    .stat-icon{width:44px;height:44px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0}
    .stat-icon.lost{background:#fee2e2;color:#dc2626}
    .stat-icon.found{background:#dcfce7;color:#16a34a}
    .stat-icon.claimed{background:#e0e7ff;color:#4338ca}
    .stat-num{font-size:30px;font-weight:800;line-height:1;color:#fff}
    .stat-label{font-size:12px;opacity:.75;color:#fff}
    /* SECTIONS */
    .section{padding:64px 0}
    .bg-white{background:#fff}
    .sec-title{text-align:center;margin-bottom:40px}
    .sec-title h2{font-size:28px;font-weight:700;color:#1f2937}
    .sec-title p{color:#6b7280;margin-top:8px}
    .sec-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:28px}
    .sec-header h2{font-size:24px;font-weight:700;color:#1f2937}
    .see-all{font-size:14px;color:#7B0D1E;font-weight:500;display:flex;align-items:center;gap:6px}
    .see-all:hover{text-decoration:underline}
    /* STEPS */
    .steps{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
    .step{text-align:center;padding:32px 20px;background:#f9fafb;border-radius:12px;position:relative}
    .step-num{position:absolute;top:-12px;left:50%;transform:translateX(-50%);background:#7B0D1E;color:#fff;width:28px;height:28px;border-radius:50%;font-size:13px;font-weight:700;display:flex;align-items:center;justify-content:center}
    .step-icon{width:60px;height:60px;border-radius:14px;background:#fee2e2;display:flex;align-items:center;justify-content:center;font-size:22px;color:#7B0D1E;margin:0 auto 14px}
    .step h3{font-size:16px;font-weight:600;margin-bottom:8px;color:#1f2937}
    .step p{font-size:13px;color:#6b7280;line-height:1.6}
    /* ITEMS GRID */
    .items-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
    .item-card{background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 1px 4px rgba(0,0,0,.08);cursor:pointer;transition:all .2s}
    .item-card:hover{transform:translateY(-4px);box-shadow:0 8px 24px rgba(0,0,0,.12)}
    .card-header{padding:10px 14px;display:flex;justify-content:space-between;align-items:center}
    .card-header.lost{background:#fff5f5}
    .card-header.found{background:#f0fdf4}
    .card-date{font-size:12px;color:#9ca3af}
    .card-body{padding:14px}
    .card-cat{font-size:11px;color:#9ca3af;margin-bottom:6px;display:flex;align-items:center;gap:4px;text-transform:uppercase;letter-spacing:.5px}
    .card-body h3{font-size:15px;font-weight:600;margin-bottom:8px;color:#1f2937}
    .card-body p{font-size:13px;color:#6b7280;line-height:1.5;margin-bottom:10px}
    .card-loc{font-size:12px;color:#7B0D1E;display:flex;align-items:center;gap:4px;font-weight:500}
    .empty{text-align:center;padding:60px;color:#9ca3af}
    .empty i{font-size:48px;display:block;margin-bottom:12px}
    /* CTA */
    .cta{background:linear-gradient(135deg,#7B0D1E,#c0392b);padding:60px 0;margin-top:40px}
    .cta-inner{text-align:center;color:#fff}
    .cta-inner h2{font-size:28px;font-weight:700;margin-bottom:12px}
    .cta-inner p{font-size:16px;opacity:.85;margin-bottom:28px}
    @media(max-width:900px){.hero-inner{flex-direction:column}.stats-cards{flex-direction:row;flex-wrap:wrap;justify-content:center}.stat-card{min-width:150px}.steps{grid-template-columns:1fr}.items-grid{grid-template-columns:1fr 1fr}}
    @media(max-width:600px){.hero-text h1{font-size:28px}.items-grid{grid-template-columns:1fr}.hero-btns{flex-direction:column}}
  `]
})
export class HomeComponent implements OnInit {
  stats: StatsResponse = { total: 0, lost: 0, found: 0, claimed: 0 };
  recent: Item[] = [];
  loading = true;

  steps = [
    { icon: 'fa-pen', title: 'Report or Post', desc: 'Submit a lost item report or post a found item with full details and an optional photo.' },
    { icon: 'fa-search', title: 'Search & Browse', desc: 'Search the live database by keyword, category, or location to find matching items.' },
    { icon: 'fa-handshake', title: 'Get Reunited', desc: 'Contact the finder or owner directly through the contact info on the item listing.' },
  ];

  constructor(private svc: ItemService) {}

  ngOnInit() {
    this.svc.getStats().subscribe(s => this.stats = s);
    this.svc.getAll({ status: 'active', limit: 6 }).subscribe(r => {
      this.recent = r.items;
      this.loading = false;
    });
  }
}
