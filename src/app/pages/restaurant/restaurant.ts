import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonBackButton, IonButtons, IonImg, IonIcon, IonList, IonItem } from '@ionic/angular';
import { MenuService } from '../../services/menu.service';
import { Restaurant } from '../../models/restaurant.model';
import { addIcons } from 'ionicons';
import { starOutline, timeOutline } from 'ionicons/icons';
import { Dish } from '../../models/dish.model';

@Component({
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonBackButton, IonButtons, IonImg, IonIcon, IonList, IonItem],
  selector: 'app-restaurant',
  styleUrl: './restaurant.scss',
  templateUrl: './restaurant.html',
})
export class RestaurantPage {

  selectedId:number = 0;

  menuService = inject(MenuService)
  restaurant:Restaurant={} as Restaurant
  dishes:Dish[]=[]

  constructor(private route: ActivatedRoute) {
    addIcons({starOutline,timeOutline})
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
  
}
