import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { AsyncPipe, NgFor, NgIf } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { MockDataService } from '../../data/mock-data.service';

@Component({
  selector: 'app-iscriviti',
  standalone: true,
  imports: [AsyncPipe, NgFor, NgIf, ReactiveFormsModule],
  template: `
    <section class="page-header">
      <div class="demo-container">
        <h1>Iscriviti al Centro Studi Logos</h1>
        <p>Compila il modulo per richiedere la lezione di prova gratuita o informazioni sull'iscrizione.</p>
      </div>
    </section>

    <article class="demo-container content" *ngIf="info$ | async as info">
      <div class="layout-grid">
        <section class="info-block">
          <h2>Contatti diretti</h2>
          <ul class="contact-list">
            <li>
              <strong>Telefono:</strong>
              <a [href]="'tel:' + info.contatti.telefono">{{ info.contatti.telefono }}</a>
            </li>
            <li>
              <strong>WhatsApp:</strong>
              <a [href]="whatsAppLink(info.contatti.whatsapp)" target="_blank" rel="noopener">
                {{ info.contatti.whatsapp }}
              </a>
            </li>
            <li>
              <strong>Email:</strong>
              <a [href]="'mailto:' + info.contatti.email">{{ info.contatti.email }}</a>
            </li>
          </ul>

          <h2>Sede</h2>
          <address class="sede-address">
            {{ info.indirizzo.via }}<br />
            {{ info.indirizzo.cap }} {{ info.indirizzo.citta }} ({{ info.indirizzo.provincia }})<br />
            {{ info.indirizzo.regione }}
          </address>

          <h2>Orari</h2>
          <ul class="hours-list">
            <li><span>Lunedì</span><span>{{ info.orari.lunedi }}</span></li>
            <li><span>Martedì</span><span>{{ info.orari.martedi }}</span></li>
            <li><span>Mercoledì</span><span>{{ info.orari.mercoledi }}</span></li>
            <li><span>Giovedì</span><span>{{ info.orari.giovedi }}</span></li>
            <li><span>Venerdì</span><span>{{ info.orari.venerdi }}</span></li>
            <li><span>Sabato</span><span>{{ info.orari.sabato }}</span></li>
            <li><span>Domenica</span><span>{{ info.orari.domenica }}</span></li>
          </ul>
        </section>

        <section class="form-block">
          <form [formGroup]="form" (ngSubmit)="onSubmit()" *ngIf="!submitted(); else thankyou">
            <h2>Modulo di iscrizione</h2>

            <fieldset class="fieldset">
              <legend>Dati studente</legend>
              <div class="field">
                <label for="nomeStudente">Nome e cognome studente *</label>
                <input id="nomeStudente" type="text" formControlName="nomeStudente" required />
              </div>
              <div class="row-2">
                <div class="field">
                  <label for="livello">Livello scolastico *</label>
                  <select id="livello" formControlName="livello" required>
                    <option value="">-- Seleziona --</option>
                    <option value="primaria">Primaria (1ª-5ª)</option>
                    <option value="medie">Medie (1ª-3ª)</option>
                    <option value="superiori">Superiori (1ª-5ª)</option>
                  </select>
                </div>
                <div class="field">
                  <label for="classe">Classe / Anno *</label>
                  <input id="classe" type="text" formControlName="classe" placeholder="es. 3ª media" required />
                </div>
              </div>
              <div class="field">
                <label for="materie">Materie di interesse *</label>
                <input id="materie" type="text" formControlName="materie"
                  placeholder="es. Matematica, Italiano, Inglese" required />
              </div>
              <div class="field field--checkbox">
                <input id="dsa" type="checkbox" formControlName="hasDsa" />
                <label for="dsa">Lo studente ha una diagnosi DSA o ADHD (allegare documentazione se disponibile)</label>
              </div>
            </fieldset>

            <fieldset class="fieldset">
              <legend>Dati genitore / tutore legale</legend>
              <div class="field">
                <label for="nomeGenitore">Nome e cognome genitore/tutore *</label>
                <input id="nomeGenitore" type="text" formControlName="nomeGenitore" required />
              </div>
              <div class="row-2">
                <div class="field">
                  <label for="email">Email *</label>
                  <input id="email" type="email" formControlName="email" required />
                </div>
                <div class="field">
                  <label for="telefono">Telefono *</label>
                  <input id="telefono" type="tel" formControlName="telefono" required />
                </div>
              </div>
              <div class="field">
                <label for="modalita">Modalità preferita</label>
                <select id="modalita" formControlName="modalita">
                  <option value="presenza">In presenza (sede Brescia)</option>
                  <option value="online">Online (Zoom / Meet)</option>
                  <option value="entrambe">Entrambe</option>
                </select>
              </div>
              <div class="field">
                <label for="note">Note aggiuntive</label>
                <textarea id="note" formControlName="note" rows="3"
                  placeholder="Obiettivi, urgenze, disponibilità orarie..."></textarea>
              </div>
            </fieldset>

            <fieldset class="fieldset privacy-fieldset">
              <legend>Privacy e consensi (obbligatori)</legend>
              <div class="privacy-notice">
                <p>
                  I dati raccolti sono trattati da Centro Studi Logos S.r.l. ai sensi del
                  <strong>GDPR 2016/679 — art. 8</strong> (trattamento dati di minori).
                  Il consenso al trattamento dei dati del minore richiede la firma di entrambi i genitori
                  se in esercizio della responsabilità genitoriale congiunta.
                </p>
              </div>
              <div class="field field--checkbox">
                <input id="privacy1" type="checkbox" formControlName="privacy1" required />
                <label for="privacy1">
                  <strong>Consenso 1 — Genitore/tutore:</strong>
                  Acconsento al trattamento dei dati personali miei e del minore per la gestione
                  del rapporto didattico e la comunicazione con il centro (art. 6 lett. b GDPR). *
                </label>
              </div>
              <div class="field field--checkbox">
                <input id="privacy2" type="checkbox" formControlName="privacy2" required />
                <label for="privacy2">
                  <strong>Consenso 2 — Trattamento dati minore:</strong>
                  Dichiaro di avere la responsabilità genitoriale sul minore e autorizzo il trattamento
                  dei suoi dati personali e, se presenti, dei dati relativi alla diagnosi DSA/ADHD
                  (dati sensibili ex art. 9 GDPR) ai soli fini dell'adattamento del percorso didattico. *
                </label>
              </div>
            </fieldset>

            <button type="submit" class="btn btn-primary btn-full" [disabled]="form.invalid">
              Invia richiesta di iscrizione
            </button>
            <p class="form-disclaimer">
              Demo non funzionale: nessun dato è realmente inviato. In un sistema reale i dati sarebbero
              trasmessi via HTTPS e conservati in conformità al GDPR.
            </p>
          </form>

          <ng-template #thankyou>
            <div class="thankyou">
              <span class="thankyou__icon" aria-hidden="true">✅</span>
              <h3>Richiesta inviata!</h3>
              <p>
                Grazie <strong>{{ form.value['nomeGenitore'] }}</strong>.<br />
                Ti contatteremo entro 24h per concordare la lezione di prova gratuita
                per {{ form.value['nomeStudente'] }}.
              </p>
              <p class="thankyou__note">
                In un sito reale riceveresti un'email di conferma all'indirizzo indicato.
              </p>
              <button type="button" class="btn btn-secondary" (click)="reset()">
                Nuova richiesta
              </button>
            </div>
          </ng-template>
        </section>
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
      .content { padding: 3rem 1rem; }
      .layout-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
        gap: 3rem;
      }
      .info-block h2 {
        margin: 1.5rem 0 0.75rem;
        font-size: 1.1rem;
      }
      .info-block h2:first-child { margin-top: 0; }
      .contact-list {
        list-style: none;
        padding: 0;
        margin: 0;
      }
      .contact-list li { margin-bottom: 0.5rem; font-size: 0.95rem; }
      .sede-address {
        font-style: normal;
        font-size: 0.95rem;
        color: var(--color-fg-muted);
        line-height: 1.7;
      }
      .hours-list {
        list-style: none;
        padding: 0;
        margin: 0;
      }
      .hours-list li {
        display: flex;
        justify-content: space-between;
        padding: 0.4rem 0;
        border-bottom: 1px dashed var(--color-border);
        font-size: 0.9rem;
      }
      .form-block {
        background: var(--color-bg-subtle);
        padding: 2rem;
        border-radius: var(--radius-lg);
      }
      .form-block h2 { margin: 0 0 1.5rem; }
      .fieldset {
        border: 1px solid var(--color-border);
        border-radius: var(--radius-md);
        padding: 1.25rem;
        margin-bottom: 1.5rem;
        background: #ffffff;
      }
      .fieldset legend {
        font-weight: 700;
        font-size: 0.9rem;
        padding: 0 0.5rem;
        color: var(--color-accent);
      }
      .privacy-fieldset { background: #fefce8; border-color: #fde68a; }
      .privacy-notice {
        font-size: 0.82rem;
        color: var(--color-fg-muted);
        background: #fffbeb;
        border: 1px solid #fde68a;
        border-radius: var(--radius-sm);
        padding: 0.75rem;
        margin-bottom: 1rem;
        line-height: 1.6;
      }
      .privacy-notice p { margin: 0; }
      .field {
        margin-bottom: 1rem;
        display: flex;
        flex-direction: column;
      }
      .field:last-child { margin-bottom: 0; }
      .field label {
        font-size: 0.85rem;
        font-weight: 600;
        margin-bottom: 0.25rem;
      }
      .field input,
      .field select,
      .field textarea {
        padding: 0.5rem 0.75rem;
        border: 1px solid var(--color-border);
        border-radius: var(--radius-sm);
        font-family: inherit;
        font-size: 0.95rem;
        background: #ffffff;
      }
      .field input:focus,
      .field select:focus,
      .field textarea:focus {
        outline: 2px solid var(--color-accent);
        outline-offset: 1px;
        border-color: var(--color-accent);
      }
      .field--checkbox {
        flex-direction: row;
        align-items: flex-start;
        gap: 0.5rem;
      }
      .field--checkbox input { margin-top: 0.2rem; flex-shrink: 0; }
      .field--checkbox label {
        font-weight: 400;
        font-size: 0.83rem;
        color: var(--color-fg-muted);
        line-height: 1.5;
      }
      .row-2 {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 0.75rem;
      }
      .btn {
        display: inline-block;
        padding: 0.7rem 1.5rem;
        border-radius: var(--radius-md);
        text-decoration: none;
        font-weight: 600;
        border: none;
        cursor: pointer;
        font-size: 0.95rem;
        transition: all 0.15s ease;
      }
      .btn-primary { background: var(--color-accent); color: #ffffff; }
      .btn-primary:hover { background: #0e7490; }
      .btn-primary:disabled { opacity: 0.5; cursor: not-allowed; }
      .btn-secondary {
        background: #ffffff;
        color: var(--color-fg-default);
        border: 1px solid var(--color-border);
      }
      .btn-full { width: 100%; text-align: center; }
      .form-disclaimer {
        font-size: 0.78rem;
        color: var(--color-fg-muted);
        font-style: italic;
        margin-top: 0.75rem;
        text-align: center;
      }
      .thankyou {
        text-align: center;
        padding: 2rem 1rem;
      }
      .thankyou__icon { font-size: 2.5rem; display: block; margin-bottom: 1rem; }
      .thankyou h3 { color: var(--color-success); margin: 0 0 1rem; }
      .thankyou p { color: var(--color-fg-muted); margin-bottom: 0.75rem; }
      .thankyou__note { font-size: 0.82rem; font-style: italic; }
    `
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class IscrivitiComponent {
  private readonly mockData = inject(MockDataService);
  private readonly fb = inject(FormBuilder);

  readonly info$ = this.mockData.info$;
  readonly submitted = signal(false);

  readonly form: FormGroup = this.fb.nonNullable.group({
    nomeStudente: ['', [Validators.required, Validators.minLength(2)]],
    livello: ['', Validators.required],
    classe: ['', Validators.required],
    materie: ['', Validators.required],
    hasDsa: [false],
    nomeGenitore: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    telefono: ['', [Validators.required, Validators.pattern(/^[+0-9 ]{6,}$/)]],
    modalita: ['presenza'],
    note: [''],
    privacy1: [false, Validators.requiredTrue],
    privacy2: [false, Validators.requiredTrue]
  });

  whatsAppLink(num: string): string {
    const clean = num.replace(/[^0-9]/g, '');
    return `https://wa.me/${clean}`;
  }

  onSubmit(): void {
    if (this.form.valid) {
      this.submitted.set(true);
    }
  }

  reset(): void {
    this.form.reset({ hasDsa: false, modalita: 'presenza', privacy1: false, privacy2: false });
    this.submitted.set(false);
  }
}
