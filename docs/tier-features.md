# Funzionalità per Tier — Centro Studi Logos Brescia

Tre livelli di template per doposcuola, dal booking ripetizioni base al curriculum adattivo DSA/ADHD con AI.

## Tier Base — €500-800 (consegna 2-3 settimane)

**Per chi**: Centro studi piccolo che vuole gestire ripetizioni online.  
**Sforzo stimato**: ~80h.

### Funzionalità incluse

- **Home Hero** con foto aule + CTA "Prenota Ripetizione"
- **Booking Ripetizioni**
  - Calendario insegnanti realtime
  - Slot 1h selezionabili
  - Materie offerte (italiano, matematica, inglese, etc)
  - Conferma email + SMS
  
- **Profilo Studente**
  - Storico lezioni prenotate
  - Contatti insegnante assegnato
  - Note insegnante precedenti
  
- **Listino Prezzi**
  - €15-25/h individuale
  - €10/h gruppo (3-4 studenti)
  - Pacchetti 5/10/20 ore
  - Sconto abbonamento trimestrale 10%
  
- **Contatti Genitori** form richiesta info
- **Gallery** aule e studenti (con consenso)
- **Schema EducationEvent JSON-LD** per SEO
- **Mobile-first responsive** (LCP <2.5s)
- **HTTPS + SSL certificate** gratis Let's Encrypt

### Cosa NON è incluso

- Fatturazione automatica
- Tracking progresso
- Curriculum DSA
- Prediction abbandoni
- Report genitori
- Admin avanzato

---

## Tier Intermedio — €1.500-2.200 (consegna 4-6 settimane)

**Per chi**: Centro studi consolidato che vuole tracking progresso e fatturazione.  
**Sforzo stimato**: ~250h.

### Funzionalità incluse (oltre al Base)

- **Tracking Progresso**
  - Dashboard assenza/presenza per studente
  - Valutazioni materia (voto 1-10 per lezione)
  - Report mensile famiglia PDF
  - Alert assenze consecutive
  
- **Fatturazione Automatica**
  - Stripe pagamenti post-lezione
  - Crediti prepagati sistema (€50 = 5h)
  - Ricevute automatiche pdf
  - Rollover crediti inutilizzati trimestrale
  
- **Classi Virtuali**
  - Zoom/Meet embed prenotazione
  - Recording lezione (con consenso genitori)
  - Chat studenti per supporto
  
- **Multi-lingua IT/EN** (studenti immigrati)
- **Admin Dashboard** modifica calendario/insegnanti
- **Newsletter opt-in** corsi specializzati

### Integrazioni disponibili

| Stack | Costo/anno | Note |
|-------|-----------|------|
| Stripe | 1.4% + €0.30 per transazione | Payment processor |
| Zoom API | €229/anno pro | Lezioni virtuali |
| SendGrid Email | Free (100/giorno) | Newsletter |
| Twilio SMS | €15-30 | Reminder assenze |

---

## Tier Avanzato — €4.000-6.000 (consegna 10-12 settimane)

**Per chi**: Centro studi catena regionale con specializzazione DSA/ADHD.  
**Sforzo stimato**: ~750h.

### Funzionalità incluse (oltre all'Intermedio)

- **Curriculum Adattivo DSA/ADHD**
  - Ollama Qwen2.5 genera esercizi personalizzati
  - Difficoltà dinamica (facile/media/hard)
  - Sintesi testo e mappe mentali auto-generate
  - Large font + high contrast UI per dislessia
  - Timer esteso + pausa breaks ADHD
  
- **Test Ingresso AI**
  - Ollama placement test per materia
  - Identification gap knowledge
  - Curriculum suggerito per skill level
  
- **Parent Portal Mobile**
  - Visualizza progresso figli in tempo reale
  - Alert assenze + comportamento
  - Comunicazione insegnante diretta
  - Ricevute e pagamenti centralizzati
  
- **Risk Prediction ML**
  - Analisi churn (abbandono imminente)
  - Alert insegnante quando rischio detection
  - Suggerimenti intervento (lezioni extra, genitori call)
  
- **Report Progresso Avanzato**
  - Grafici trend voti per materia
  - Analisi ore studio vs improvement
  - Raccomandazioni personalizzate
  - Export PDF per scuola primaria (coordinamento)
  
- **Multi-Insegnante Admin**
  - Dashboard centrale per centro
  - Assegnazione automatica studenti a insegnante
  - KPI insegnante (retention rate, avg rating)
  - Consolidation revenue cross-insegnante
  
- **Gamification Studenti**
  - Punti per lezione completata
  - Badge (first lesson, 10h, first test pass)
  - Leaderboard classe (no nomi, ranking anonimo)
  - Sconti unlock con punti

### Integrazioni Enterprise

| Stack | Costo/anno | Note |
|-------|-----------|------|
| Ollama AI (on-prem) | €0 | Curriculum adattivo + test AI |
| Zoom API | €229/anno | Lezioni virtuali enterprise |
| SendGrid | Free tier | Email bulk |
| Accessibility APIs | €0 | WCAG 2.1 AA compliance |

---

## Confronto Tier

| Funzionalità | Base | Intermedio | Avanzato |
|---|:---:|:---:|:---:|
| Booking Ripetizioni | ✓ | ✓ | ✓ |
| Profilo Studente | ✓ | ✓ | ✓ |
| Listino Prezzi | ✓ | ✓ | ✓ |
| **Tracking Progresso** | — | ✓ | ✓ |
| **Fatturazione** | — | ✓ | ✓ |
| **Classi Virtuali** | — | ✓ | ✓ |
| **Curriculum DSA** | — | — | ✓ |
| **Test AI Ingresso** | — | — | ✓ |
| **Parent Portal** | — | — | ✓ |
| **Risk Prediction** | — | — | ✓ |
| **Gamification** | — | — | ✓ |

---

## Manutenzione Ricorrente

| Piano | €/mese | Incluso |
|-------|---------|---------|
| **Basic** | €50 | Hosting + SSL + backup + email support |
| **Standard** | €100 | Basic + 4h modifiche/mese + monitoring + phone support |
| **Premium** | €200 | Standard + 12h modifiche/mese + CDN + DSA tuning + AI updates |

---

## Partnership & Supporto

**Hosting** — Hetzner VPS (EU-based, GDPR compliant)  
**SSL/CDN** — Cloudflare free tier  
**Payment** — Stripe + Pagamenti italiani  
**Support** — Federico Calò, email + Telegram

**Specializzazione**: DSA (legge 170/2010), ADHD support, Coordinamento scuola primaria

---

**Scegli il tier adatto. Contatta Federico per quotazione personalizzata.**
