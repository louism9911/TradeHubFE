import 'zone.js';
import { bootstrapApplication } from '@angular/platform-browser';
import { Chart, registerables } from 'chart.js';
import { App } from './app/app';
import { appConfig } from './app/app.config';

Chart.register(...registerables);

bootstrapApplication(App, appConfig).catch((err) => console.error(err));
