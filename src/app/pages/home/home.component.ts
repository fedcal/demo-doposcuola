import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AsyncPipe, CurrencyPipe, NgFor, NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';
import { map } from 'rxjs';

import { MockDataService } from '../../data/mock-data.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [AsyncPipe, CurrencyPipe, NgFor, NgIf, RouterLink],
  template: `
    <section class="hero">
      <div class="demo-container">
        <h1>Ripetizioni e doposcuola a Brescia</h1>
        <p class="hero-tagline">
          Primaria, medie e superiori — tutor specializzati DSA/ADHD, lezioni individuali e in piccoli gruppi.
        </p>
        <div class="hero-actions">
          <a routerLink="/materie" class="btn btn-primary">Scopri le materie</a>
          <a routerLink="/iscriviti" class="btn btn-secondary">Lezione di prova gratuita</a>
        </div>
        <div class="hero-badges">
          <span class="badge-item">📋 DSA/ADHD friendly</span>
          <span class="badge-item">👥 Max 4-5 studenti per gruppo</span>
          <span class="badge-item">💻 Lezioni anche online</span>
        </div>
      </div>
    </section>

    <section class="features demo-container">
      <h2>Perché scegliere Centro Studi Logos</h2>
      <ul class="feature-grid">
        <li>
          <span class="feature-icon" aria-hidden="true">🎯</span>
          <h3>Programma personalizzato</h3>
          <p>Ogni studente riceve un piano di studio su misura basato sulle sue lacune e obiettivi specifici.</p>
        </li>
        <li>
          <span class="feature-icon" aria-hidden="true">🧩</span>
          <h3>Specializzazione DSA/ADHD</h3>
          <p>Pedagogista dedicata, strumenti compensativi e collaborazione con scuole e famiglie.</p>
        </li>
        <li>
          <span class="feature-icon" aria-hidden="true">👥</span>
          <h3>Piccoli gruppi max 5</h3>
          <p>Gruppi ristretti per mantenere l'attenzione individuale al costo accessibile di €10/h.</p>
        </li>
        <li>
          <span class="feature-icon" aria-hidden="true">🏆</span>
          <h3>Tutor certificati</h3>
          <p>12 tutor abilitati con laurea magistrale, specializzazioni e anni di esperienza su ogni materia.</p>
        </li>
      </ul>
    </section>

    <section class="featured demo-container" *ngIf="featuredMaterie$ | async as materie">
      <div class="section-header">
        <h2>Materie più richieste</h2>
        <a routerLink="/materie" class="link-more">Tutte le materie →</a>
      </div>
      <ul class="materia-grid">
        <li *ngFor="let m of materie" class="materia-card">
          <div class="materia-card__header">
            <span class="materia-card__icon" aria-hidden="true">{{ m.icona }}</span>
            <h3>{{ m.nome }}</h3>
          </div>
          <p class="materia-card__desc">{{ m.descrizione }}</p>
          <div class="materia-card__footer">
            <div class="materia-card__prezzi">
              <span>Individuale: <strong>{{ m.prezzoIndividuale | currency: 'EUR' }}/h</strong></span>
              <span>Gruppo: <strong>{{ m.prezzoGruppo | currency: 'EUR' }}/h</strong></span>
            </div>
            <span *ngIf="m.dsaFriendly" class="badge badge--dsa">DSA ok</span>
          </div>
        </li>
      </ul>
    </section>

    <section class="cta-band">
      <div class="demo-container">
        <h2>Prima lezione di prova gratuita</h2>
        <p>45 minuti per valutare il livello, conoscere il tutor e definire insieme gli obiettivi.</p>
        <div class="hero-actions">
          <a routerLink="/iscriviti" class="btn btn-primary">Prenota ora</a>
          <a routerLink="/tutor" class="btn btn-secondary">Conosci i tutor</a>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .hero {
        padding: 5rem 1rem;
        text-align: center;
        background: linear-gradient(180deg, #ecfeff 0%, #ffffff 100%);
        border-bottom: 1px solid var(--color-border);
      }
      .hero h1 {
        font-size: clamp(2rem, 5vw, 3.2rem);
        margin: 0 0 1rem;
        color: var(--color-fg-default);
      }
      .hero-tagline {
        font-size: 1.15rem;
        color: var(--color-fg-muted);
        margin: 0 auto 2rem;
        max-width: 640px;
      }
      .hero-actions {
        display: flex;
        gap: 0.75rem;
        justify-content: center;
        flex-wrap: wrap;
        margin-bottom: 1.5rem;
      }
      .hero-badges {
        display: flex;
        gap: 1rem;
        justify-content: center;
        flex-wrap: wrap;
      }
      .badge-item {
        font-size: 0.85rem;
        color: var(--color-fg-muted);
        background: var(--color-bg-subtle);
        padding: 0.3rem 0.75rem;
        border-radius: 9999px;
        border: 1px solid var(--color-border);
      }
      .btn {
        display: inline-block;
        padding: 0.7rem 1.5rem;
        border-radius: var(--radius-md);
        text-decoration: none;
        font-weight: 600;
        transition: all 0.15s ease;
      }
      .btn-primary {
        background: var(--color-accent);
        color: #ffffff;
      }
      .btn-primary:hover {
        background: #0e7490;
      }
      .btn-secondary {
        background: #ffffff;
        color: var(--color-fg-default);
        border: 1px solid var(--color-border);
      }
      .btn-secondary:hover {
        background: var(--color-bg-subtle);
      }
      .features {
        padding: 4rem 1rem;
      }
      .features h2 {
        text-align: center;
        margin-bottom: 2rem;
      }
      .feature-grid {
        list-style: none;
        margin: 0;
        padding: 0;
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
        gap: 1.5rem;
      }
      .feature-grid li {
        text-align: center;
        padding: 1.5rem;
        background: var(--color-bg-subtle);
        border-radius: var(--radius-md);
      }
      .feature-icon {
        font-size: 2.5rem;
        display: block;
        margin-bottom: 0.5rem;
      }
      .feature-grid h3 {
        margin: 0 0 0.5rem;
        font-size: 1.05rem;
        color: var(--color-accent);
      }
      .feature-grid p {
        margin: 0;
        color: var(--color-fg-muted);
        font-size: 0.9rem;
      }
      .featured {
        padding: 4rem 1rem;
        background: var(--color-bg-subtle);
        border-radius: var(--radius-lg);
        margin: 0 1rem 4rem;
      }
      .section-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 1.5rem;
        flex-wrap: wrap;
        gap: 0.5rem;
      }
      .section-header h2 { margin: 0; }
      .link-more {
        color: var(--color-accent);
        text-decoration: none;
        font-weight: 600;
      }
      .materia-grid {
        list-style: none;
        margin: 0;
        padding: 0;
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: 1rem;
      }
      .materia-card {
        background: #ffffff;
        border: 1px solid var(--color-border);
        border-radius: var(--radius-md);
        padding: 1.25rem;
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
      }
      .materia-card__header {
        display: flex;
        align-items: center;
        gap: 0.75rem;
      }
      .materia-card__icon { font-size: 1.75rem; }
      .materia-card__header h3 { margin: 0; font-size: 1.1rem; }
      .materia-card__desc {
        color: var(--color-fg-muted);
        font-size: 0.9rem;
        margin: 0;
        flex: 1;
      }
      .materia-card__footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 0.5rem;
      }
      .materia-card__prezzi {
        display: flex;
        flex-direction: column;
        gap: 0.15rem;
        font-size: 0.85rem;
        color: var(--color-fg-muted);
      }
      .materia-card__prezzi strong { color: var(--color-accent); }
      .badge {
        font-size: 0.7rem;
        padding: 0.15rem 0.5rem;
        border-radius: 9999px;
        font-weight: 600;
      }
      .badge--dsa { background: #cffafe; color: #0891b2; }
      .cta-band {
        padding: 4rem 1rem;
        background: var(--color-fg-default);
        color: #ffffff;
        text-align: center;
      }
      .cta-band h2 { margin: 0 0 0.75rem; color: #ffffff; }
      .cta-band p { color: rgba(255,255,255,0.85); margin: 0 0 2rem; }
      .cta-band .btn-secondary {
        background: transparent;
        color: #ffffff;
        border-color: rgba(255,255,255,0.3);
      }
      .cta-band .btn-secondary:hover { background: rgba(255,255,255,0.1); }
    `
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HomeComponent {
  private readonly mockData = inject(MockDataService);

  readonly featuredMaterie$ = this.mockData.materie$.pipe(
    map((data) => data.materie.slice(0, 3))
  );
}
