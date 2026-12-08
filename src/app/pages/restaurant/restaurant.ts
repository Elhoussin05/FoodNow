import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonBackButton, IonButtons, IonImg, IonIcon, IonList, IonItem, IonLabel, IonButton } from '@ionic/angular';
import { MenuService } from '../../services/menu.service';
import { Restaurant } from '../../models/restaurant.model';
import { addIcons } from 'ionicons';
import { addOutline, starOutline, timeOutline } from 'ionicons/icons';
import { Dish } from '../../models/dish.model';
import { DecimalPipe } from '@angular/common';

@Component({
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonBackButton, IonButtons, IonImg, IonIcon, IonList, IonItem,IonLabel,IonButton,DecimalPipe],
  selector: 'app-restaurant',
  styleUrl: './restaurant.scss',
  templateUrl: './restaurant.html',
})
export class RestaurantPage {

  selectedId:number = 0;

  menuService = inject(MenuService)
  restaurant:Restaurant={} as Restaurant
  dishes:Dish[]=[]

  constructor(private route: ActivatedRoute,private router: Router) {
    addIcons({starOutline,timeOutline,addOutline})
  }

  ngOnInit() {
    this.selectedId = parseInt(this.route.snapshot.paramMap.get('id')!);
    this.loadRestaurant()
    this.loadDishes()
  }

  loadRestaurant(){
    this.restaurant = this.menuService.getRestaurant(this.selectedId) as Restaurant;
  }

  loadDishes(){
    this.dishes = this.menuService.getDishes(this.selectedId);
  }
  
  viewDishDetail(id: number): void {
    // Navegació dinàmica passant l'ID a la ruta i el títol per queryParams
    this.router.navigate(['/dish', id]);
  }
}
