import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AsyncPipe, NgFor, NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';

import { MockDataService } from '../../data/mock-data.service';

@Component({
  selector: 'app-tutor',
  standalone: true,
  imports: [AsyncPipe, NgFor, NgIf, RouterLink],
  template: `
    <section class="page-header">
      <div class="demo-container">
        <h1>I nostri tutor</h1>
        <p>12 professionisti abilitati, specializzati per materia e livello scolastico</p>
      </div>
    </section>

    <article class="demo-container" *ngIf="team$ | async as data">
      <div class="dsa-notice">
        <span class="dsa-notice__icon" aria-hidden="true">🧩</span>
        <div>
          <strong>Specializzazione DSA/ADHD</strong>
          <span>
            La nostra pedagogista (Prof.ssa Villa) coordina tutti i percorsi con studenti con diagnosi.
            Ogni tutor riceve formazione specifica sull'uso di strumenti compensativi.
          </span>
        </div>
      </div>

      <ul class="tutor-grid">
        <li *ngFor="let tutor of data.team" class="tutor-card">
          <div class="tutor-card__avatar" aria-hidden="true">
            {{ tutor.nome.charAt(0) }}
          </div>
          <div class="tutor-card__body">
            <h2>{{ tutor.nome }}</h2>
            <p class="tutor-card__ruolo">{{ tutor.ruolo }}</p>
            <p class="tutor-card__bio">{{ tutor.bio }}</p>
            <div class="tutor-card__meta">
              <span class="tutor-card__exp">{{ tutor.anniEsperienza }} anni di esperienza</span>
            </div>
            <div class="tags-row">
              <span *ngFor="let m of tutor.materie" class="tag tag--materia">{{ m }}</span>
            </div>
            <div class="tags-row">
              <span *ngFor="let s of tutor.specializzazioni" class="tag tag--spec">{{ s }}</span>
            </div>
          </div>
        </li>
      </ul>

      <div class="cta-inline">
        <p>Vuoi conoscere il tutor prima di iniziare?</p>
        <a routerLink="/iscriviti" class="btn btn-primary">Lezione di prova gratuita</a>
      </div>
    </article>
  `,
  styles: [
    `
      .page-header {
        padding: 4rem 1rem 3rem;
        background: var(--color-bg-subtle);
        text-align: center;
        border-bottom: 1px solid var(--color-border);
      }
      .page-header h1 { margin: 0 0 0.5rem; }
      .page-header p { color: var(--color-fg-muted); margin: 0; }
      .dsa-notice {
        display: flex;
        align-items: flex-start;
        gap: 1rem;
        padding: 1.25rem 1.5rem;
        background: #ecfdf5;
        border: 1px solid #a7f3d0;
        border-radius: var(--radius-md);
        margin: 2rem 0;
      }
      .dsa-notice__icon { font-size: 1.5rem; flex-shrink: 0; }
      .dsa-notice div {
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
      }
      .dsa-notice strong { font-size: 0.95rem; }
      .dsa-notice span { font-size: 0.9rem; color: var(--color-fg-muted); }
      .tutor-grid {
        list-style: none;
        padding: 0;
        margin: 0;
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
        gap: 1.5rem;
      }
      .tutor-card {
        border: 1px solid var(--color-border);
        border-radius: var(--radius-md);
        padding: 1.5rem;
        background: #ffffff;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1rem;
        text-align: center;
      }
      .tutor-card__avatar {
        width: 72px;
        height: 72px;
        border-radius: 50%;
        background: var(--color-accent);
        color: #ffffff;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.75rem;
        font-weight: 700;
        flex-shrink: 0;
      }
      .tutor-card__body { width: 100%; }
      .tutor-card h2 { margin: 0 0 0.25rem; font-size: 1.1rem; }
      .tutor-card__ruolo {
        color: var(--color-accent);
        font-weight: 600;
        font-size: 0.9rem;
        margin: 0 0 0.75rem;
      }
      .tutor-card__bio {
        font-size: 0.875rem;
        color: var(--color-fg-muted);
        line-height: 1.6;
        text-align: left;
        margin: 0 0 0.75rem;
      }
      .tutor-card__meta { margin-bottom: 0.75rem; }
      .tutor-card__exp {
        font-size: 0.8rem;
        font-weight: 600;
        color: var(--color-fg-default);
      }
      .tags-row {
        display: flex;
        gap: 0.35rem;
        flex-wrap: wrap;
        justify-content: center;
        margin-bottom: 0.5rem;
      }
      .tag {
        font-size: 0.7rem;
        padding: 0.2rem 0.6rem;
        border-radius: 9999px;
        font-weight: 600;
      }
      .tag--materia {
        background: #cffafe;
        color: #0891b2;
      }
      .tag--spec {
        background: var(--color-bg-subtle);
        color: var(--color-fg-muted);
        border: 1px solid var(--color-border);
      }
      .cta-inline {
        margin: 3rem 0 2rem;
        text-align: center;
        padding: 2rem;
        background: var(--color-bg-subtle);
        border-radius: var(--radius-lg);
      }
      .cta-inline p { margin: 0 0 1rem; color: var(--color-fg-muted); }
      .btn {
        display: inline-block;
        padding: 0.7rem 1.5rem;
        border-radius: var(--radius-md);
        text-decoration: none;
        font-weight: 600;
        transition: all 0.15s ease;
      }
      .btn-primary { background: var(--color-accent); color: #ffffff; }
      .btn-primary:hover { background: #0e7490; }
    `
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TutorComponent {
  private readonly mockData = inject(MockDataService);

  readonly team$ = this.mockData.team$;
}
