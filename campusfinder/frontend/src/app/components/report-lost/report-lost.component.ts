import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ItemService } from '../../services/item.service';
import { CATEGORIES, LOCATIONS } from '../../models/item.model';

@Component({
  selector: 'app-report-lost',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="page-header">
      <div class="container">
        <h1><i class="fas fa-exclamation-circle"></i> Report Lost Item</h1>
        <p>Fill in the details to report your lost item on campus</p>
      </div>
    </div>

    <div class="container pg">
      <div class="layout">
        <div class="form-card">
          <div class="fc-head lost-head">
            <i class="fas fa-search"></i>
            <div><h2>Lost Item Report</h2><p>Provide as much detail as possible</p></div>
          </div>
          <form [formGroup]="form" (ngSubmit)="submit()" class="fc-body">
            <div class="row2">
              <div class="form-group">
                <label>Item Name <span>*</span></label>
                <input formControlName="title" class="form-control" placeholder="e.g. Blue HAU ID Card">
                <div class="error-msg" *ngIf="f['title'].invalid && f['title'].touched">Required.</div>
              </div>
              <div class="form-group">
                <label>Category <span>*</span></label>
                <select formControlName="category" class="form-control">
                  <option value="">Select...</option>
                  <option *ngFor="let c of cats" [value]="c">{{ c }}</option>
                </select>
                <div class="error-msg" *ngIf="f['category'].invalid && f['category'].touched">Required.</div>
              </div>
            </div>
            <div class="form-group">
              <label>Description <span>*</span></label>
              <textarea formControlName="description" class="form-control" rows="4"
                placeholder="Color, brand, contents, any unique markings..."></textarea>
              <div class="error-msg" *ngIf="f['description'].invalid && f['description'].touched">Required (min 10 chars).</div>
            </div>
            <div class="row2">
              <div class="form-group">
                <label>Last Seen Location <span>*</span></label>
                <select formControlName="location" class="form-control">
                  <option value="">Select...</option>
                  <option *ngFor="let l of locs" [value]="l">{{ l }}</option>
                </select>
                <div class="error-msg" *ngIf="f['location'].invalid && f['location'].touched">Required.</div>
              </div>
              <div class="form-group">
                <label>Date Lost <span>*</span></label>
                <input type="date" formControlName="date" class="form-control" [max]="today">
                <div class="error-msg" *ngIf="f['date'].invalid && f['date'].touched">Required.</div>
              </div>
            </div>
            <div class="form-group">
              <label>Upload Photo (optional)</label>
              <div class="file-drop" (click)="fileInput.click()">
                <i class="fas fa-camera"></i>
                <span>{{ fileName || 'Click to upload image (max 5MB)' }}</span>
                <input #fileInput type="file" accept="image/*" (change)="onFile($event)" hidden>
              </div>
            </div>
            <div class="divider"><span>Contact Information</span></div>
            <div class="row2">
              <div class="form-group">
                <label>Your Name <span>*</span></label>
                <input formControlName="contactName" class="form-control" placeholder="Full name">
                <div class="error-msg" *ngIf="f['contactName'].invalid && f['contactName'].touched">Required.</div>
              </div>
              <div class="form-group">
                <label>Email <span>*</span></label>
                <input type="email" formControlName="contactEmail" class="form-control" placeholder="yourname@hau.edu.ph">
                <div class="error-msg" *ngIf="f['contactEmail'].invalid && f['contactEmail'].touched">Valid email required.</div>
              </div>
            </div>
            <div class="fc-actions">
              <a routerLink="/" class="btn btn-ghost">Cancel</a>
              <button type="submit" class="btn btn-lost" [disabled]="form.invalid || loading">
                <i class="fas fa-paper-plane"></i>
                {{ loading ? 'Submitting...' : 'Submit Lost Report' }}
              </button>
            </div>
          </form>
        </div>

        <div class="tips">
          <h3><i class="fas fa-lightbulb"></i> Tips</h3>
          <ul>
            <li><i class="fas fa-check"></i> Include brand, color, and unique markings</li>
            <li><i class="fas fa-check"></i> State the exact place you last had it</li>
            <li><i class="fas fa-check"></i> Use your HAU email for contact</li>
            <li><i class="fas fa-check"></i> Add a photo to help identification</li>
          </ul>
          <a routerLink="/browse" class="tip-link"><i class="fas fa-search"></i> Check Found Items First</a>
        </div>
      </div>
    </div>

    <!-- Success Modal -->
    <div class="modal-bg" *ngIf="success" (click)="closeModal()">
      <div class="modal" (click)="$event.stopPropagation()">
        <div class="modal-icon">✅</div>
        <h3>Report Submitted!</h3>
        <p>Your lost item has been posted. Others can now search for it.</p>
        <div class="modal-btns">
          <a routerLink="/browse" class="btn btn-primary">Browse Items</a>
          <button class="btn btn-ghost" (click)="closeModal()">Submit Another</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .pg{padding:36px 0 60px}
    .layout{display:grid;grid-template-columns:1fr 280px;gap:24px;align-items:start}
    .form-card{background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 1px 4px rgba(0,0,0,.08)}
    .fc-head{display:flex;align-items:center;gap:16px;padding:24px;color:#fff}
    .lost-head{background:linear-gradient(135deg,#7B0D1E,#9b1d2e)}
    .fc-head i{font-size:28px;opacity:.9}
    .fc-head h2{font-size:20px;font-weight:700;margin-bottom:4px}
    .fc-head p{font-size:13px;opacity:.85}
    .fc-body{padding:28px}
    .row2{display:grid;grid-template-columns:1fr 1fr;gap:16px}
    .form-group{margin-bottom:18px}
    .form-group label{display:block;font-size:13px;font-weight:500;color:#374151;margin-bottom:6px}
    .form-group label span{color:#dc2626}
    .form-control{width:100%;padding:10px 13px;border:1.5px solid #e5e7eb;border-radius:8px;font-size:14px;color:#1f2937;outline:none;transition:border-color .2s;background:#fff;font-family:inherit}
    .form-control:focus{border-color:#7B0D1E;box-shadow:0 0 0 3px rgba(123,13,30,.08)}
    .form-control.ng-invalid.ng-touched{border-color:#dc2626}
    textarea.form-control{resize:vertical;min-height:100px}
    .error-msg{color:#dc2626;font-size:12px;margin-top:4px}
    .file-drop{border:2px dashed #e5e7eb;border-radius:8px;padding:20px;text-align:center;cursor:pointer;transition:border-color .2s;display:flex;flex-direction:column;align-items:center;gap:8px;color:#9ca3af;font-size:13px}
    .file-drop:hover{border-color:#7B0D1E;color:#7B0D1E}
    .file-drop i{font-size:24px}
    .divider{text-align:center;position:relative;margin:22px 0 16px}
    .divider::before{content:'';position:absolute;top:50%;left:0;right:0;height:1px;background:#e5e7eb}
    .divider span{background:#fff;padding:0 12px;font-size:13px;font-weight:600;color:#6b7280;position:relative}
    .fc-actions{display:flex;gap:12px;justify-content:flex-end;padding-top:8px}
    .btn{display:inline-flex;align-items:center;gap:8px;padding:10px 20px;border-radius:8px;font-size:14px;font-weight:500;border:none;cursor:pointer;transition:all .2s;text-decoration:none}
    .btn-lost{background:#7B0D1E;color:#fff}
    .btn-lost:hover:not(:disabled){background:#5a0916;transform:translateY(-1px)}
    .btn-lost:disabled{opacity:.6;cursor:not-allowed}
    .btn-ghost{background:transparent;color:#6b7280;border:1.5px solid #e5e7eb}
    .btn-ghost:hover{background:#f3f4f6}
    .btn-primary{background:#7B0D1E;color:#fff}
    .tips{background:#fff;border-radius:12px;padding:24px;box-shadow:0 1px 4px rgba(0,0,0,.08)}
    .tips h3{font-size:15px;font-weight:600;color:#1f2937;margin-bottom:16px;display:flex;align-items:center;gap:8px}
    .tips h3 i{color:#f59e0b}
    .tips ul{list-style:none;display:flex;flex-direction:column;gap:10px;margin-bottom:20px}
    .tips li{display:flex;align-items:flex-start;gap:8px;font-size:13px;color:#6b7280}
    .tips li i{color:#16a34a;margin-top:2px;flex-shrink:0}
    .tip-link{display:flex;align-items:center;gap:8px;background:#fff5f5;color:#7B0D1E;padding:10px 14px;border-radius:8px;font-size:13px;font-weight:500;text-decoration:none;transition:background .2s}
    .tip-link:hover{background:#fee2e2}
    .modal-bg{position:fixed;inset:0;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;z-index:999}
    .modal{background:#fff;border-radius:16px;padding:40px;text-align:center;max-width:360px;width:90%;animation:popIn .3s ease}
    @keyframes popIn{from{transform:scale(.8);opacity:0}to{transform:scale(1);opacity:1}}
    .modal-icon{font-size:52px;margin-bottom:14px}
    .modal h3{font-size:20px;font-weight:700;margin-bottom:10px}
    .modal p{font-size:14px;color:#6b7280;margin-bottom:24px}
    .modal-btns{display:flex;gap:10px;justify-content:center}
    @media(max-width:768px){.layout{grid-template-columns:1fr}.row2{grid-template-columns:1fr}}
  `]
})
export class ReportLostComponent {
  form: FormGroup;
  loading = false;
  success = false;
  today = new Date().toISOString().split('T')[0];
  cats = CATEGORIES; locs = LOCATIONS;
  selectedFile: File | null = null;
  fileName = '';

  constructor(private fb: FormBuilder, private svc: ItemService) {
    this.form = this.fb.group({
      title: ['', Validators.required],
      category: ['', Validators.required],
      description: ['', [Validators.required, Validators.minLength(10)]],
      location: ['', Validators.required],
      date: ['', Validators.required],
      contactName: ['', Validators.required],
      contactEmail: ['', [Validators.required, Validators.email]],
    });
  }

  get f() { return this.form.controls; }

  onFile(e: Event) {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (file) { this.selectedFile = file; this.fileName = file.name; }
  }

  submit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.loading = true;
    const fd = new FormData();
    fd.append('type', 'lost');
    Object.entries(this.form.value).forEach(([k, v]) => fd.append(k, v as string));
    if (this.selectedFile) fd.append('image', this.selectedFile);
    this.svc.create(fd).subscribe({
      next: () => { this.success = true; this.loading = false; },
      error: () => { alert('Error submitting. Please try again.'); this.loading = false; }
    });
  }

  closeModal() { this.success = false; this.form.reset(); this.fileName = ''; this.selectedFile = null; }
}
