import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { AsyncPipe, CurrencyPipe, NgFor, NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';
import { map } from 'rxjs';

import { MockDataService } from '../../data/mock-data.service';
import type { LivelloScolastico } from '../../data/types';

type FiltroLivello = LivelloScolastico | 'Tutti';

@Component({
  selector: 'app-materie',
  standalone: true,
  imports: [AsyncPipe, CurrencyPipe, NgFor, NgIf, RouterLink],
  template: `
    <section class="page-header">
      <div class="demo-container">
        <h1>Le nostre materie</h1>
        <p>10 materie per primaria, medie e superiori — lezioni individuali o in piccoli gruppi</p>
      </div>
    </section>

    <article class="demo-container">
      <div class="filter-bar">
        <span class="filter-label">Filtra per livello:</span>
        <div class="filter-pills" role="group" aria-label="Filtra per livello scolastico">
          <button
            *ngFor="let livello of livelli"
            type="button"
            class="pill"
            [class.pill--active]="filtroAttivo() === livello"
            (click)="setFiltro(livello)"
          >
            {{ livello }}
          </button>
        </div>
      </div>

      <div class="prezzi-info">
        <div class="prezzo-card">
          <span class="prezzo-card__icon" aria-hidden="true">👤</span>
          <div>
            <strong>Lezione individuale</strong>
            <span>€15 – €25/ora</span>
          </div>
        </div>
        <div class="prezzo-card">
          <span class="prezzo-card__icon" aria-hidden="true">👥</span>
          <div>
            <strong>Lezione di gruppo</strong>
            <span>€10/ora (max 4-5 studenti)</span>
          </div>
        </div>
      </div>

      <ul class="materie-grid" *ngIf="materieFiltered$ | async as materie">
        <li *ngFor="let m of materie" class="materia-item">
          <div class="materia-item__head">
            <span class="materia-item__icon" aria-hidden="true">{{ m.icona }}</span>
            <div>
              <h2>{{ m.nome }}</h2>
              <div class="livelli-badges">
                <span *ngFor="let lv of m.livelli" class="badge badge--livello">{{ lv }}</span>
              </div>
            </div>
          </div>
          <p class="materia-item__desc">{{ m.descrizione }}</p>
          <div class="materia-item__footer">
            <div class="prezzi-row">
              <span class="prezzo">
                Individuale: <strong>{{ m.prezzoIndividuale | currency: 'EUR' }}/h</strong>
              </span>
              <span class="prezzo">
                Gruppo: <strong>{{ m.prezzoGruppo | currency: 'EUR' }}/h</strong>
              </span>
            </div>
            <span *ngIf="m.dsaFriendly" class="badge badge--dsa">DSA/ADHD ok</span>
          </div>
        </li>
      </ul>

      <div class="cta-inline">
        <p>Non trovi la materia che cerchi? Contattaci — valutiamo ogni richiesta.</p>
        <a routerLink="/iscriviti" class="btn btn-primary">Richiedi informazioni</a>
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
      .filter-bar {
        display: flex;
        align-items: center;
        gap: 1rem;
        flex-wrap: wrap;
        margin: 2rem 0 1.5rem;
      }
      .filter-label { font-size: 0.9rem; color: var(--color-fg-muted); font-weight: 600; }
      .filter-pills {
        display: flex;
        gap: 0.5rem;
        flex-wrap: wrap;
      }
      .pill {
        padding: 0.35rem 1rem;
        border-radius: 9999px;
        border: 1px solid var(--color-border);
        background: #ffffff;
        font-size: 0.85rem;
        cursor: pointer;
        color: var(--color-fg-muted);
        transition: all 0.15s ease;
      }
      .pill:hover { border-color: var(--color-accent); color: var(--color-accent); }
      .pill--active {
        background: var(--color-accent);
        color: #ffffff;
        border-color: var(--color-accent);
      }
      .prezzi-info {
        display: flex;
        gap: 1rem;
        margin-bottom: 2rem;
        flex-wrap: wrap;
      }
      .prezzo-card {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        padding: 1rem 1.5rem;
        background: var(--color-bg-subtle);
        border-radius: var(--radius-md);
        border: 1px solid var(--color-border);
        flex: 1;
        min-width: 220px;
      }
      .prezzo-card__icon { font-size: 1.5rem; }
      .prezzo-card div {
        display: flex;
        flex-direction: column;
        gap: 0.1rem;
      }
      .prezzo-card strong { font-size: 0.95rem; }
      .prezzo-card span { font-size: 0.85rem; color: var(--color-accent); font-weight: 600; }
      .materie-grid {
        list-style: none;
        padding: 0;
        margin: 0;
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
        gap: 1.25rem;
      }
      .materia-item {
        padding: 1.5rem;
        border: 1px solid var(--color-border);
        border-radius: var(--radius-md);
        background: #ffffff;
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
      }
      .materia-item__head {
        display: flex;
        align-items: flex-start;
        gap: 1rem;
      }
      .materia-item__icon { font-size: 2rem; flex-shrink: 0; }
      .materia-item__head h2 { margin: 0 0 0.35rem; font-size: 1.2rem; }
      .livelli-badges {
        display: flex;
        gap: 0.35rem;
        flex-wrap: wrap;
      }
      .materia-item__desc {
        color: var(--color-fg-muted);
        font-size: 0.9rem;
        margin: 0;
        flex: 1;
        line-height: 1.6;
      }
      .materia-item__footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 0.5rem;
        padding-top: 0.75rem;
        border-top: 1px solid var(--color-border);
      }
      .prezzi-row {
        display: flex;
        flex-direction: column;
        gap: 0.15rem;
      }
      .prezzo { font-size: 0.85rem; color: var(--color-fg-muted); }
      .prezzo strong { color: var(--color-accent); }
      .badge {
        font-size: 0.7rem;
        padding: 0.15rem 0.5rem;
        border-radius: 9999px;
        font-weight: 600;
      }
      .badge--livello {
        background: #e0f2fe;
        color: #0369a1;
      }
      .badge--dsa { background: #cffafe; color: #0891b2; }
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
export class MaterieComponent {
  private readonly mockData = inject(MockDataService);

  readonly livelli: FiltroLivello[] = ['Tutti', 'Primaria', 'Medie', 'Superiori'];
  readonly filtroAttivo = signal<FiltroLivello>('Tutti');

  readonly materieFiltered$ = this.mockData.materie$.pipe(
    map((data) => {
      const filtro = this.filtroAttivo();
      if (filtro === 'Tutti') {
        return data.materie;
      }
      return data.materie.filter((m) => m.livelli.includes(filtro));
    })
  );

  setFiltro(livello: FiltroLivello): void {
    this.filtroAttivo.set(livello);
  }
}
