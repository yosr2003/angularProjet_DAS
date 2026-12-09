import { Component, inject, input, numberAttribute, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Conference } from '../../models/conference';
import { ConfServices } from '../../services/conf-services';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-conf-details',
  imports: [CommonModule],
  templateUrl: './conf-details.html',
  styleUrl: './conf-details.css',
})
export class ConfDetails {

  idAct!: number;
  //mm key (id) 
  id=input.required({transform:numberAttribute} )
  confD=signal<Conference | undefined>(undefined);
  confService=inject(ConfServices);
// inject service with inject()
  activeRoute=inject(ActivatedRoute)
  // just connaissance , pas à utiliser , inject service with constructor
  constructor(private activatedRoute: ActivatedRoute) {
 console.log(activatedRoute);
    // this.idAct = Number(
    //   this.activatedRoute.snapshot.paramMap.get('id')
    
    // );
    //this.id = Number(this.activatedRoute.snapshot.params['id']);

    // console.log(this.idAct);
    //console.log(this.id())
       
  }
  ngOnInit(){
    console.log(this.id())
    this.confD.set(this.confService.getById(this.id()))
  }

}