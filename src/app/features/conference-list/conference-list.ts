import { Component, inject, signal } from '@angular/core';
import { Conference } from '../../models/conference';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Card } from '../../core/card/card';
import { Favorite } from '../../core/favorite/favorite';
import { ConfServices } from '../../services/conf-services';

@Component({
  selector: 'app-conference-list',
  imports: [CommonModule, FormsModule, Card, Favorite],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {

  x = signal(1);
confService=inject(ConfServices);

  constructor() {
    this.x.set(2);
    console.log(this.x());
  }

  title: string = 'Liste des conférences';

  searchItem: string = '';

  favList = signal<Conference[]>([]);



  addToFavourite(conf: Conference): void {

    if (this.favList().some(f => f.id === conf.id)) {
      alert('Cette conférence est déjà dans vos favoris !');
    } else {
      this.favList.update(favs => [...favs, conf]);
    }

  }

  liker(confId: number): void {

    this.confService.confList.update(
      confs => confs.map(
        conf => conf.id === confId
          ? { ...conf, nbLikes: conf.nbLikes + 1 }
          : conf
      )
    );

  }

search() {
  return this.confService.getList().filter(
    conf =>
      conf.nbPlaces > 0 &&
      conf.titre.toLowerCase()
        .includes(this.searchItem.toLowerCase())
  );
}



}