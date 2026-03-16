import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ItemService } from '../../services/item.service';
import { Item } from '../../models/item.model';

@Component({
  selector: 'app-item-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="spinner-wrap" *ngIf="loading"><div class="spinner"></div></div>

    <div *ngIf="!loading && item">
      <!-- Header -->
      <div class="det-header" [class.lost-hdr]="item.type==='lost'" [class.found-hdr]="item.type==='found'">
        <div class="container">
          <div class="back"><a routerLink="/browse"><i class="fas fa-arrow-left"></i> Back to Browse</a></div>
          <div class="det-meta">
            <span class="badge" [class.badge-lost]="item.type==='lost'" [class.badge-found]="item.type==='found'">{{ item.type }}</span>
            <span class="badge badge-claimed" *ngIf="item.status==='claimed'">Claimed</span>
          </div>
          <h1>{{ item.title }}</h1>
          <div class="det-info">
            <span><i class="fas fa-tag"></i> {{ item.category }}</span>
            <span><i class="fas fa-map-marker-alt"></i> {{ item.location }}</span>
            <span><i class="fas fa-calendar"></i> {{ item.date | date:'MMMM d, yyyy' }}</span>
          </div>
        </div>
      </div>

      <div class="container det-body">
        <div class="det-grid">
          <!-- Main -->
          <div class="det-main">
            <!-- Image -->
            <div class="det-img-wrap" *ngIf="item.imageUrl">
              <img [src]="item.imageUrl" [alt]="item.title" class="det-img">
            </div>
            <div class="det-section">
              <h2>Description</h2>
              <p>{{ item.description }}</p>
            </div>
            <div class="det-section details-row">
              <div class="detail-item">
                <div class="detail-label">Item Type</div>
                <div class="detail-val">
                  <span class="badge" [class.badge-lost]="item.type==='lost'" [class.badge-found]="item.type==='found'">{{ item.type }}</span>
                </div>
              </div>
              <div class="detail-item">
                <div class="detail-label">Category</div>
                <div class="detail-val">{{ item.category }}</div>
              </div>
              <div class="detail-item">
                <div class="detail-label">Location</div>
                <div class="detail-val">{{ item.location }}</div>
              </div>
              <div class="detail-item">
                <div class="detail-label">Date {{ item.type === 'lost' ? 'Lost' : 'Found' }}</div>
                <div class="detail-val">{{ item.date | date:'MMMM d, yyyy' }}</div>
              </div>
              <div class="detail-item">
                <div class="detail-label">Status</div>
                <div class="detail-val">
                  <span class="badge" [class.badge-claimed]="item.status==='claimed'" [class.badge-found]="item.status==='active'">
                    {{ item.status === 'active' ? 'Active' : 'Claimed / Returned' }}
                  </span>
                </div>
              </div>
              <div class="detail-item">
                <div class="detail-label">Posted On</div>
                <div class="detail-val">{{ item.createdAt | date:'MMMM d, yyyy, h:mm a' }}</div>
              </div>
            </div>
          </div>

          <!-- Sidebar -->
          <div class="det-side">
            <div class="contact-card">
              <div class="cc-head" [class.lost-cc]="item.type==='lost'" [class.found-cc]="item.type==='found'">
                <i class="fas fa-user-circle"></i>
                <div>
                  <div class="cc-title">{{ item.type === 'lost' ? 'Item Owner' : 'Item Finder' }}</div>
                  <div class="cc-name">{{ item.contactName }}</div>
                </div>
              </div>
              <div class="cc-body">
                <p class="cc-desc">
                  {{ item.type === 'lost'
                    ? 'This person lost this item. If you found it, please contact them.'
                    : 'This person found this item. If it\'s yours, please reach out.' }}
                </p>
                <a [href]="'mailto:' + item.contactEmail" class="btn btn-contact">
                  <i class="fas fa-envelope"></i> Send Email
                </a>
                <div class="cc-email">{{ item.contactEmail }}</div>
              </div>
            </div>

            <!-- Mark as Claimed -->
            <div class="claim-card" *ngIf="item.status === 'active'">
              <h3><i class="fas fa-check-circle"></i> Was this item returned?</h3>
              <p>If this item has been claimed or returned, mark it as resolved.</p>
              <button class="btn btn-claim" (click)="markClaimed()" [disabled]="claiming">
                <i class="fas fa-check"></i>
                {{ claiming ? 'Marking...' : 'Mark as Claimed' }}
              </button>
            </div>

            <div class="claimed-banner" *ngIf="item.status === 'claimed'">
              <i class="fas fa-check-circle"></i>
              <div>
                <strong>Item Returned!</strong>
                <p>This item has been successfully claimed and returned to its owner.</p>
              </div>
            </div>

            <a routerLink="/browse" class="btn btn-back-full">
              <i class="fas fa-arrow-left"></i> Back to All Items
            </a>
          </div>
        </div>
      </div>
    </div>

    <div class="not-found" *ngIf="!loading && !item">
      <div class="container">
        <i class="fas fa-search"></i>
        <h2>Item not found</h2>
        <p>This item may have been removed.</p>
        <a routerLink="/browse" class="btn btn-primary">Browse Items</a>
      </div>
    </div>
  `,
  styles: [`
    .det-header{padding:40px 0 32px;color:#fff}
    .lost-hdr{background:linear-gradient(135deg,#7B0D1E,#9b1d2e)}
    .found-hdr{background:linear-gradient(135deg,#166534,#16a34a)}
    .back a{color:rgba(255,255,255,.8);font-size:14px;display:inline-flex;align-items:center;gap:6px;margin-bottom:16px;text-decoration:none;transition:color .2s}
    .back a:hover{color:#fff}
    .det-meta{display:flex;gap:8px;margin-bottom:12px}
    .det-header h1{font-size:32px;font-weight:800;margin-bottom:14px}
    .det-info{display:flex;gap:20px;flex-wrap:wrap}
    .det-info span{display:flex;align-items:center;gap:6px;font-size:14px;opacity:.9}
    .badge{display:inline-block;padding:4px 12px;border-radius:20px;font-size:12px;font-weight:600;text-transform:uppercase}
    .badge-lost{background:#fee2e2;color:#dc2626}
    .badge-found{background:#dcfce7;color:#16a34a}
    .badge-claimed{background:#e0e7ff;color:#4338ca}
    .det-body{padding:32px 0 60px}
    .det-grid{display:grid;grid-template-columns:1fr 320px;gap:24px;align-items:start}
    .det-main{display:flex;flex-direction:column;gap:20px}
    .det-img-wrap{border-radius:12px;overflow:hidden;box-shadow:0 4px 12px rgba(0,0,0,.1)}
    .det-img{width:100%;max-height:360px;object-fit:cover;display:block}
    .det-section{background:#fff;border-radius:12px;padding:24px;box-shadow:0 1px 4px rgba(0,0,0,.08)}
    .det-section h2{font-size:18px;font-weight:700;color:#1f2937;margin-bottom:14px}
    .det-section p{font-size:15px;color:#4b5563;line-height:1.8}
    .details-row{display:grid;grid-template-columns:1fr 1fr;gap:16px}
    .detail-item{padding:12px;background:#f9fafb;border-radius:8px}
    .detail-label{font-size:11px;text-transform:uppercase;letter-spacing:.5px;color:#9ca3af;font-weight:600;margin-bottom:6px}
    .detail-val{font-size:14px;color:#1f2937;font-weight:500}
    .det-side{display:flex;flex-direction:column;gap:16px}
    .contact-card{background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 1px 4px rgba(0,0,0,.08)}
    .cc-head{padding:20px;display:flex;align-items:center;gap:14px;color:#fff}
    .lost-cc{background:linear-gradient(135deg,#7B0D1E,#9b1d2e)}
    .found-cc{background:linear-gradient(135deg,#166534,#16a34a)}
    .cc-head i{font-size:36px;opacity:.9}
    .cc-title{font-size:11px;text-transform:uppercase;letter-spacing:.5px;opacity:.8;margin-bottom:4px}
    .cc-name{font-size:18px;font-weight:700}
    .cc-body{padding:20px}
    .cc-desc{font-size:13px;color:#6b7280;margin-bottom:16px;line-height:1.6}
    .btn{display:inline-flex;align-items:center;gap:8px;padding:10px 20px;border-radius:8px;font-size:14px;font-weight:500;border:none;cursor:pointer;transition:all .2s;text-decoration:none}
    .btn-contact{background:#7B0D1E;color:#fff;width:100%;justify-content:center;margin-bottom:10px}
    .btn-contact:hover{background:#5a0916}
    .cc-email{font-size:12px;color:#9ca3af;text-align:center}
    .claim-card{background:#fff;border-radius:12px;padding:20px;box-shadow:0 1px 4px rgba(0,0,0,.08)}
    .claim-card h3{font-size:15px;font-weight:600;color:#1f2937;margin-bottom:8px;display:flex;align-items:center;gap:8px}
    .claim-card h3 i{color:#16a34a}
    .claim-card p{font-size:13px;color:#6b7280;margin-bottom:14px;line-height:1.6}
    .btn-claim{background:#16a34a;color:#fff;width:100%;justify-content:center}
    .btn-claim:hover:not(:disabled){background:#15803d}
    .btn-claim:disabled{opacity:.6;cursor:not-allowed}
    .claimed-banner{background:#f0fdf4;border:1px solid #bbf7d0;border-radius:12px;padding:20px;display:flex;align-items:flex-start;gap:12px;color:#166534}
    .claimed-banner i{font-size:22px;flex-shrink:0;margin-top:2px}
    .claimed-banner strong{display:block;font-size:15px;margin-bottom:4px}
    .claimed-banner p{font-size:13px;opacity:.85;margin:0}
    .btn-back-full{background:#f3f4f6;color:#374151;width:100%;justify-content:center;border:1px solid #e5e7eb}
    .btn-back-full:hover{background:#e5e7eb}
    .btn-primary{background:#7B0D1E;color:#fff}
    .not-found{text-align:center;padding:80px 20px;color:#9ca3af}
    .not-found i{font-size:52px;display:block;margin-bottom:16px}
    .not-found h2{font-size:24px;color:#374151;margin-bottom:8px}
    .not-found p{margin-bottom:20px}
    @media(max-width:900px){.det-grid{grid-template-columns:1fr}.details-row{grid-template-columns:1fr 1fr}}
    @media(max-width:500px){.details-row{grid-template-columns:1fr}.det-header h1{font-size:24px}}
  `]
})
export class ItemDetailComponent implements OnInit {
  item: Item | null = null;
  loading = true;
  claiming = false;

  constructor(private route: ActivatedRoute, private svc: ItemService) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.svc.getById(id).subscribe({
      next: (item) => { this.item = item; this.loading = false; },
      error: () => { this.item = null; this.loading = false; }
    });
  }

  markClaimed() {
    if (!this.item) return;
    this.claiming = true;
    this.svc.markClaimed(this.item._id).subscribe({
      next: (updated) => { this.item = updated; this.claiming = false; },
      error: () => { alert('Error. Please try again.'); this.claiming = false; }
    });
  }
}
