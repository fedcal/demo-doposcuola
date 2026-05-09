// Tipi TypeScript per i dati mock del doposcuola

export interface Indirizzo {
  via: string;
  citta: string;
  provincia: string;
  cap: string;
  regione: string;
  paese: string;
  lat: number;
  lng: number;
}

export interface Contatti {
  telefono: string;
  whatsapp: string;
  email: string;
  social: {
    instagram?: string;
    facebook?: string;
  };
}

export interface OrariApertura {
  lunedi: string;
  martedi: string;
  mercoledi: string;
  giovedi: string;
  venerdi: string;
  sabato: string;
  domenica: string;
}

export interface ServiziCentro {
  lezioniIndividuali: boolean;
  lezioniGruppo: boolean;
  doposcuola: boolean;
  supportoDSA: boolean;
  supportoADHD: boolean;
  preparazioneEsami: boolean;
  tessinaMatricolare: boolean;
  onlineDisponibile: boolean;
}

export interface MetaSeo {
  title: string;
  description: string;
  keywords: string[];
}

export interface InfoAttivita {
  ragioneSociale: string;
  nomeCommerciale: string;
  tagline: string;
  indirizzo: Indirizzo;
  contatti: Contatti;
  orari: OrariApertura;
  servizi: ServiziCentro;
  metaSeo: MetaSeo;
}

export type LivelloScolastico = 'Primaria' | 'Medie' | 'Superiori';

export interface Materia {
  id: string;
  nome: string;
  descrizione: string;
  icona: string;
  livelli: LivelloScolastico[];
  prezzoIndividuale: number;
  prezzoGruppo: number;
  dsaFriendly: boolean;
}

export interface MaterieData {
  materie: Materia[];
}

export interface Tutor {
  id: number;
  nome: string;
  ruolo: string;
  bio: string;
  anniEsperienza: number;
  materie: string[];
  specializzazioni: string[];
  certificazioni: string[];
}

export interface Team {
  team: Tutor[];
}

export interface FaqItem {
  domanda: string;
  risposta: string;
}

export interface Faq {
  faq: FaqItem[];
}
