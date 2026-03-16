import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ItemService } from '../../services/item.service';
import { Item, CATEGORIES, LOCATIONS } from '../../models/item.model';

@Component({
  selector: 'app-browse',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="page-header">
      <div class="container">
        <h1><i class="fas fa-list-ul"></i> Browse Items</h1>
        <p>Search all lost and found reports on campus</p>
      </div>
    </div>

    <div class="container browse-wrap">
      <!-- Filters -->
      <div class="filters">
        <div class="search-box">
          <i class="fas fa-search"></i>
          <input type="text" [(ngModel)]="q" (ngModelChange)="onSearch()" placeholder="Search by name, description..." class="search-input">
          <button *ngIf="q" (click)="clearQ()" class="clear-btn"><i class="fas fa-times"></i></button>
        </div>
        <div class="filter-row">
          <select [(ngModel)]="filterCat" (ngModelChange)="load()" class="fsel">
            <option value="">All Categories</option>
            <option *ngFor="let c of cats" [value]="c">{{ c }}</option>
          </select>
          <select [(ngModel)]="filterLoc" (ngModelChange)="load()" class="fsel">
            <option value="">All Locations</option>
            <option *ngFor="let l of locs" [value]="l">{{ l }}</option>
          </select>
          <select [(ngModel)]="filterStatus" (ngModelChange)="load()" class="fsel">
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="claimed">Claimed</option>
          </select>
          <button class="btn btn-ghost reset" (click)="reset()"><i class="fas fa-undo"></i> Reset</button>
        </div>
      </div>

      <!-- Tabs -->
      <div class="tabs">
        <button class="tab" [class.active]="filterType===''" (click)="setType('')">All <span class="cnt">{{ total }}</span></button>
        <button class="tab lost" [class.active]="filterType==='lost'" (click)="setType('lost')"><i class="fas fa-exclamation-circle"></i> Lost <span class="cnt">{{ lostCount }}</span></button>
        <button class="tab found" [class.active]="filterType==='found'" (click)="setType('found')"><i class="fas fa-hand-holding"></i> Found <span class="cnt">{{ foundCount }}</span></button>
      </div>

      <div class="res-info" *ngIf="!loading">Showing <strong>{{ items.length }}</strong> of <strong>{{ total }}</strong> items</div>

      <div class="spinner-wrap" *ngIf="loading"><div class="spinner"></div></div>

      <div class="items-grid" *ngIf="!loading && items.length > 0">
        <div class="item-card" *ngFor="let item of items" [routerLink]="['/item', item._id]">
          <div class="card-top" [class.lost]="item.type==='lost'" [class.found]="item.type==='found'">
            <span class="badge" [class.badge-lost]="item.type==='lost'" [class.badge-found]="item.type==='found'">{{ item.type }}</span>
            <span class="badge badge-claimed" *ngIf="item.status==='claimed'">Claimed</span>
            <span class="cd">{{ item.date | date:'MMM d, y' }}</span>
          </div>
          <div class="card-body">
            <div class="cat"><i class="fas fa-tag"></i> {{ item.category }}</div>
            <h3>{{ item.title }}</h3>
            <p>{{ item.description.length > 95 ? (item.description | slice:0:95) + '...' : item.description }}</p>
            <div class="loc"><i class="fas fa-map-marker-alt"></i> {{ item.location }}</div>
            <div class="by">Posted by: {{ item.contactName }}</div>
          </div>
          <div class="card-foot">View Details <i class="fas fa-arrow-right"></i></div>
        </div>
      </div>

      <div class="empty" *ngIf="!loading && items.length === 0">
        <i class="fas fa-box-open"></i>
        <h3>No items found</h3>
        <p>Try adjusting your filters or search term</p>
        <button class="btn btn-primary" (click)="reset()">Clear Filters</button>
      </div>

      <!-- Pagination -->
      <div class="pagination" *ngIf="pages > 1">
        <button class="pag-btn" [disabled]="page === 1" (click)="goPage(page-1)"><i class="fas fa-chevron-left"></i></button>
        <span class="pag-info">Page {{ page }} of {{ pages }}</span>
        <button class="pag-btn" [disabled]="page === pages" (click)="goPage(page+1)"><i class="fas fa-chevron-right"></i></button>
      </div>
    </div>
  `,
  styles: [`
    .browse-wrap{padding:32px 0 60px}
    .filters{background:#fff;border-radius:12px;padding:20px;box-shadow:0 1px 4px rgba(0,0,0,.08);margin-bottom:20px}
    .search-box{position:relative;display:flex;align-items:center;margin-bottom:14px}
    .search-box i{position:absolute;left:13px;color:#9ca3af;pointer-events:none}
    .search-input{width:100%;padding:10px 38px;border:1.5px solid #e5e7eb;border-radius:8px;font-size:14px;outline:none;transition:border-color .2s}
    .search-input:focus{border-color:#7B0D1E;box-shadow:0 0 0 3px rgba(123,13,30,.08)}
    .clear-btn{position:absolute;right:10px;background:none;border:none;color:#9ca3af;font-size:14px;cursor:pointer;padding:4px}
    .filter-row{display:flex;gap:10px;flex-wrap:wrap}
    .fsel{padding:8px 12px;border:1.5px solid #e5e7eb;border-radius:8px;font-size:13px;color:#374151;outline:none;background:#fff;flex:1;min-width:130px;cursor:pointer}
    .fsel:focus{border-color:#7B0D1E}
    .reset{font-size:13px;padding:8px 14px;white-space:nowrap}
    .tabs{display:flex;gap:8px;margin-bottom:18px}
    .tab{padding:8px 18px;border-radius:20px;border:1.5px solid #e5e7eb;background:#fff;font-size:13px;font-weight:500;color:#6b7280;cursor:pointer;display:flex;align-items:center;gap:6px;transition:all .2s}
    .tab:hover{border-color:#7B0D1E;color:#7B0D1E}
    .tab.active{background:#7B0D1E;color:#fff;border-color:#7B0D1E}
    .tab.lost.active{background:#dc2626;border-color:#dc2626}
    .tab.found.active{background:#16a34a;border-color:#16a34a}
    .cnt{background:rgba(255,255,255,.25);border-radius:10px;padding:1px 7px;font-size:11px}
    .tab:not(.active) .cnt{background:#f3f4f6;color:#374151}
    .res-info{font-size:14px;color:#6b7280;margin-bottom:18px}
    .res-info strong{color:#1f2937}
    .items-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
    .item-card{background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 1px 4px rgba(0,0,0,.08);cursor:pointer;transition:all .2s}
    .item-card:hover{transform:translateY(-3px);box-shadow:0 8px 20px rgba(0,0,0,.12)}
    .card-top{padding:10px 14px;display:flex;align-items:center;gap:8px}
    .card-top.lost{background:#fff5f5}
    .card-top.found{background:#f0fdf4}
    .cd{margin-left:auto;font-size:12px;color:#9ca3af}
    .badge{display:inline-block;padding:3px 10px;border-radius:20px;font-size:11px;font-weight:600;text-transform:uppercase}
    .badge-lost{background:#fee2e2;color:#dc2626}
    .badge-found{background:#dcfce7;color:#16a34a}
    .badge-claimed{background:#e0e7ff;color:#4338ca}
    .card-body{padding:14px}
    .cat{font-size:11px;color:#9ca3af;margin-bottom:6px;display:flex;align-items:center;gap:4px;text-transform:uppercase;letter-spacing:.5px}
    .card-body h3{font-size:15px;font-weight:600;margin-bottom:8px;color:#1f2937}
    .card-body p{font-size:13px;color:#6b7280;line-height:1.5;margin-bottom:10px}
    .loc{font-size:12px;color:#7B0D1E;display:flex;align-items:center;gap:4px;font-weight:500;margin-bottom:4px}
    .by{font-size:12px;color:#9ca3af}
    .card-foot{padding:10px 14px;border-top:1px solid #f3f4f6;font-size:13px;color:#7B0D1E;font-weight:500;display:flex;align-items:center;gap:6px}
    .empty{text-align:center;padding:80px 20px;color:#9ca3af}
    .empty i{font-size:52px;display:block;margin-bottom:14px}
    .empty h3{font-size:20px;color:#374151;margin-bottom:8px}
    .empty p{margin-bottom:20px}
    .btn-primary{background:#7B0D1E;color:#fff;border:none;padding:10px 20px;border-radius:8px;font-size:14px;font-weight:500;cursor:pointer;transition:all .2s}
    .btn-primary:hover{background:#5a0916}
    .pagination{display:flex;align-items:center;justify-content:center;gap:16px;margin-top:36px}
    .pag-btn{width:38px;height:38px;border-radius:8px;border:1.5px solid #e5e7eb;background:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .2s}
    .pag-btn:hover:not(:disabled){border-color:#7B0D1E;color:#7B0D1E}
    .pag-btn:disabled{opacity:.4;cursor:not-allowed}
    .pag-info{font-size:14px;color:#6b7280}
    @media(max-width:900px){.items-grid{grid-template-columns:1fr 1fr}}
    @media(max-width:600px){.items-grid{grid-template-columns:1fr}.tabs{flex-wrap:wrap}}
  `]
})
export class BrowseComponent implements OnInit {
  items: Item[] = [];
  q = ''; filterType = ''; filterCat = ''; filterLoc = ''; filterStatus = '';
  total = 0; lostCount = 0; foundCount = 0;
  page = 1; pages = 1; loading = true;
  cats = CATEGORIES; locs = LOCATIONS;
  private searchTimer: any;

  constructor(private svc: ItemService) {}

  ngOnInit() { this.load(); this.loadCounts(); }

  loadCounts() {
    this.svc.getAll({ type: 'lost' }).subscribe(r => this.lostCount = r.total);
    this.svc.getAll({ type: 'found' }).subscribe(r => this.foundCount = r.total);
  }

  load() {
    this.loading = true;
    this.svc.getAll({
      type: this.filterType, category: this.filterCat,
      location: this.filterLoc, status: this.filterStatus,
      search: this.q, page: this.page, limit: 9
    }).subscribe(r => {
      this.items = r.items; this.total = r.total;
      this.page = r.page; this.pages = r.pages;
      this.loading = false;
    });
  }

  onSearch() {
    clearTimeout(this.searchTimer);
    this.searchTimer = setTimeout(() => { this.page = 1; this.load(); }, 400);
  }

  setType(t: string) { this.filterType = t; this.page = 1; this.load(); }
  clearQ() { this.q = ''; this.page = 1; this.load(); }
  goPage(p: number) { this.page = p; this.load(); window.scrollTo(0, 0); }
  reset() { this.q = ''; this.filterType = ''; this.filterCat = ''; this.filterLoc = ''; this.filterStatus = ''; this.page = 1; this.load(); }
}
