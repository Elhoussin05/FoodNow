import { Component, inject } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonText, IonList, IonSearchbar, IonIcon, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonChip, IonToggle, IonGrid, IonRow, IonCol } from '@ionic/angular';
import { MenuService } from '../../services/menu.service';
import { Restaurant } from '../../models/restaurant.model';
import { FormsModule } from '@angular/forms';
import { addIcons } from 'ionicons';
import { bicycleOutline, locationOutline, starOutline, timeOutline } from 'ionicons/icons';
import { Router } from '@angular/router';
import { DecimalPipe } from '@angular/common';

// KATA · Dimecres 25/11 (consulta la fitxa de la sessió)
//
// 1. Injecta el MenuService i guarda els restaurants en una propietat (restaurants).
// 2. Mostra'ls a la plantilla amb @for dins d'una ion-list
//    (name, cuisine, rating, deliveryTime i deliveryFee).
// 3. Mostra quants restaurants hi ha: «6 restaurants».
// 4. Afig una ion-searchbar amb [(ngModel)]="searchTerm" que filtre per nom o per cuina.
//    Recorda: [(ngModel)] necessita FormsModule als imports del component.
// 5. Si cap restaurant coincideix, mostra un missatge amb @if / @else.
//
// No toques el MenuService: la pàgina només el fa servir.

@Component({
  selector: 'app-home',
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonText, IonList, IonSearchbar, FormsModule, IonIcon, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonChip, IonToggle, IonGrid, IonRow, IonCol,DecimalPipe],
  templateUrl: './home.page.html',
  styleUrl: './home.page.scss',
})
export class HomePage {

  constructor(private router: Router) {
    addIcons({locationOutline,bicycleOutline,starOutline,timeOutline})
  }

  restaurants:Restaurant[]=[]
  searchText: string = '';

  menuService = inject(MenuService)

  ngOnInit(): void {
    this.loadRestaurants();
  }

  loadRestaurants(): void {
    this.restaurants = this.menuService.getRestaurants();
  }

  filteredRestaurants(): Restaurant[] {
  return this.restaurants.filter(restaurant =>
    restaurant.name.toLowerCase().includes(this.searchText.toLowerCase()) ||
    restaurant.cuisine.toLowerCase().includes(this.searchText.toLowerCase())
  );
}


viewRestaurantDetail(id: number): void {
    // Navegació dinàmica passant l'ID a la ruta i el títol per queryParams
    this.router.navigate(['/restaurant', id]);
  }


}
