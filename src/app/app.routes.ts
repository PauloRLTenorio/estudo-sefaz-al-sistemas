import { Routes } from '@angular/router';
import { InicioPage } from './pages/inicio';
import { AulaPage } from './pages/aula';

export const routes: Routes = [
  { path: '', component: InicioPage, title: 'Sistemas e Infra · SEFAZ AL' },
  { path: 'aula/:id', component: AulaPage, title: 'Aula · Sistemas e Infra · SEFAZ AL' },
  { path: 'labs', loadComponent: () => import('./pages/labs').then((m) => m.LabsPage), title: 'Simulações · Sistemas e Infra · SEFAZ AL' },
  { path: 'labs/:id', loadComponent: () => import('./pages/labs').then((m) => m.LabsPage), title: 'Simulação · Sistemas e Infra · SEFAZ AL' },
  { path: 'questoes', loadComponent: () => import('./pages/questoes').then((m) => m.QuestoesPage), title: 'Questões · Sistemas e Infra · SEFAZ AL' },
  { path: 'simulado', loadComponent: () => import('./pages/simulado').then((m) => m.SimuladoPage), title: 'Simulado · Sistemas e Infra · SEFAZ AL' },
  { path: 'revisao', loadComponent: () => import('./pages/revisao').then((m) => m.RevisaoPage), title: 'Revisão · Sistemas e Infra · SEFAZ AL' },
  { path: 'gatilhos', loadComponent: () => import('./pages/gatilhos').then((m) => m.GatilhosPage), title: 'Gatilhos · Sistemas e Infra · SEFAZ AL' },
  { path: 'edital', loadComponent: () => import('./pages/edital').then((m) => m.EditalPage), title: 'Edital · Sistemas e Infra · SEFAZ AL' },
  { path: '**', redirectTo: '' },
];
