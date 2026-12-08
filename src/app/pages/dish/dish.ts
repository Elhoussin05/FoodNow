import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Dish } from '../../models/dish.model';
import { MenuService } from '../../services/menu.service';
import { Restaurant } from '../../models/restaurant.model';
import { IonBackButton, IonButton, IonButtons, IonContent, IonFooter, IonHeader, IonIcon, IonTitle, IonToolbar } from '@ionic/angular';

import { addIcons } from 'ionicons';
import { restaurantOutline } from 'ionicons/icons';
import { DecimalPipe } from '@angular/common';

@Component({
   imports: [IonHeader,IonContent,IonTitle,IonToolbar,IonButtons,IonBackButton,IonIcon,IonFooter,IonButton,DecimalPipe,],
  selector: 'app-dish',
  styleUrl: './dish.scss',
  templateUrl: './dish.html',
})
export class DishPage {

  selectedId:number = 0;
  dish:Dish={} as Dish;
  restaurant:Restaurant={} as Restaurant;
  menuService = inject(MenuService)

  constructor(private route: ActivatedRoute){
    addIcons({restaurantOutline})
  }

  ngOnInit() {

    this.selectedId=parseInt(this.route.snapshot.paramMap.get('id')!);
    this.loadDish();
    this.loadRestaurant();
  }

  loadDish(){
    this.dish=this.menuService.getDish(this.selectedId) as Dish;
  }
  
  loadRestaurant(){

    this.restaurant=this.menuService.getRestaurant(this.dish.restaurantId) as Restaurant;

  }

}
