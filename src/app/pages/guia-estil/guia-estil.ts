import { Component } from '@angular/core';
import { IonBackButton, IonButtons, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular';

@Component({
  imports: [IonHeader,
    IonToolbar,
    IonButtons,
    IonBackButton,
    IonTitle,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,],
  selector: 'app-guia-estil',
  styleUrl: './guia-estil.scss',
  templateUrl: './guia-estil.html',
})
export class GuiaEstil {}
