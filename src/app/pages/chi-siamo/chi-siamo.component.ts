import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AsyncPipe, NgFor, NgIf } from '@angular/common';

import { MockDataService } from '../../data/mock-data.service';

@Component({
  selector: 'app-chi-siamo',
  standalone: true,
  imports: [AsyncPipe, NgFor, NgIf],
  template: `
    <section class="page-header">
      <div class="demo-container">
        <h1>Chi siamo</h1>
        <p>Centro Studi Logos — Brescia. Supporto scolastico serio, umano e personalizzato dal 2009.</p>
      </div>
    </section>

    <article class="demo-container content">
      <section class="story">
        <h2>La nostra storia</h2>
        <p>
          Il Centro Studi Logos nasce a Brescia nel 2009 dall'idea di un gruppo di docenti abilitati che condividevano
          una convinzione: ogni studente ha il suo ritmo di apprendimento, e il compito di un buon tutor è trovarlo,
          rispettarlo e valorizzarlo.
        </p>
        <p>
          Oggi siamo 12 tutor specializzati, con competenze che spaziano dalla primaria alle superiori, dalle materie
          umanistiche a quelle scientifiche. Collaboriamo con famiglie, scuole e neuropsichiatri per costruire percorsi
          didattici efficaci, soprattutto per studenti con DSA (dislessia, disgrafia, discalculia) e ADHD.
        </p>
        <p>
          La nostra pedagogista specializzata coordina tutti i casi con diagnosi, garantendo l'adozione di strumenti
          compensativi adeguati e una comunicazione costante con le famiglie. Il nostro tasso di superamento debiti
          formativi è storicamente superiore al 90%.
        </p>
      </section>

      <section class="values">
        <h2>I nostri valori</h2>
        <ul class="values-grid">
          <li>
            <h3>Personalizzazione</h3>
            <p>Nessuno studente è uguale a un altro. Ogni percorso parte da un'analisi delle competenze reali.</p>
          </li>
          <li>
            <h3>Inclusione</h3>
            <p>DSA, ADHD, BES: lavoriamo con tutti gli studenti con gli strumenti più adeguati alle loro esigenze.</p>
          </li>
          <li>
            <h3>Trasparenza</h3>
            <p>Rendiconto mensile del percorso, obiettivi condivisi con la famiglia, nessuna sorpresa in bolletta.</p>
          </li>
          <li>
            <h3>Competenza</h3>
            <p>Solo tutor con laurea magistrale, abilitazione all'insegnamento e esperienza verificata.</p>
          </li>
        </ul>
      </section>

      <section class="faq-section" *ngIf="faq$ | async as data">
        <h2>Domande frequenti</h2>
        <dl class="faq-list">
          <div *ngFor="let item of data.faq" class="faq-item">
            <dt>{{ item.domanda }}</dt>
            <dd>{{ item.risposta }}</dd>
          </div>
        </dl>
      </section>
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
      .content { padding: 3rem 1rem; }
      .story {
        max-width: 720px;
        margin: 0 auto 4rem;
      }
      .story h2 { margin-bottom: 1rem; }
      .story p { line-height: 1.75; margin-bottom: 1rem; color: var(--color-fg-default); }
      .values { margin-bottom: 4rem; }
      .values h2 { text-align: center; margin-bottom: 2rem; }
      .values-grid {
        list-style: none;
        padding: 0;
        margin: 0;
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
        gap: 1.5rem;
      }
      .values-grid li {
        padding: 1.5rem;
        background: var(--color-bg-subtle);
        border-radius: var(--radius-md);
      }
      .values-grid h3 { margin: 0 0 0.5rem; color: var(--color-accent); }
      .values-grid p { margin: 0; color: var(--color-fg-muted); font-size: 0.95rem; }
      .faq-section h2 { text-align: center; margin-bottom: 2rem; }
      .faq-list {
        display: flex;
        flex-direction: column;
        gap: 1rem;
        max-width: 800px;
        margin: 0 auto;
      }
      .faq-item {
        padding: 1.5rem;
        border: 1px solid var(--color-border);
        border-radius: var(--radius-md);
        background: #ffffff;
      }
      .faq-item dt {
        font-weight: 700;
        margin-bottom: 0.5rem;
        color: var(--color-fg-default);
      }
      .faq-item dd {
        margin: 0;
        color: var(--color-fg-muted);
        font-size: 0.95rem;
        line-height: 1.65;
      }
    `
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ChiSiamoComponent {
  private readonly mockData = inject(MockDataService);

  readonly faq$ = this.mockData.faq$;
}
