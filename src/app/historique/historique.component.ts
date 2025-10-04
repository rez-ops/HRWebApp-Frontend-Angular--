import { ChangementHoraire } from './../models/changementHoraire.model';
import { Component, Input, OnInit } from '@angular/core';
import * as bootstrap from 'bootstrap';
import { Service1Service } from '../service1.service';
import { Conge } from '../models/conge.model';
import { data } from 'jquery';
import { badgeManquant } from '../models/badgeManquant.model';
import { timeAdgesment } from '../models/timeAdjusment.model';
import { ActivatedRoute } from '@angular/router';
import { User } from '../models/user.model';

@Component({
  selector: 'app-historique',
  templateUrl: './historique.component.html',
  styleUrls: ['./historique.component.css']
})
export class HistoriqueComponent implements OnInit {
  conges:Conge[]=[];
  badges:badgeManquant[]=[];
  ChangementHoraires:ChangementHoraire[]=[];
  permisions:timeAdgesment[]=[];
  componsations:timeAdgesment[]=[];
  @Input() user: any;
  errorMessage: any;
  constructor(private service1Service: Service1Service,private route: ActivatedRoute) { }
  ouruser: User = this.initializeUser();
  activeTab: string = 'list-Conge';
  years: number[] = [];


filterMonth?:number=0;
filterYear?:number=2024;

ngOnInit(): void {
  if (!this.user) {
    this.user = JSON.parse(localStorage.getItem('user') || '{}');
  }

  this.getAllconges();
  this.getAllBadges();
  this.getAllChangeHoraire();
  this.getAllComponsation();
  this.getAllPermitions();

  this.route.queryParams.subscribe(params => {
    const tabType = params['type'];
    if (tabType) {
      console.log('Tab type from query params:', tabType);
      this.setActiveTab(tabType);
    }
  });

  this.activateTablist();
  this.generateYears();
}

  generateYears() {
    const currentYear = new Date().getFullYear();
    for (let year = currentYear + 2; year >= currentYear - 10; year--) {
      this.years.push(year);
    }
  }
  initializeUser(): User {
    return {
      id: 0,
      nom: '',
      prenom: '',
      matricule: 0,
      shift: '0',
      direction: '0',
      zone: '0',
      role: '0',
      totalLeaveDaysTaken: 0,
      maxLeaveDaysPerYear: 0,
      password: ''
    };
  }



  toggleDetail(user: User) {
    if (this.ouruser === user) {
      // If the same user is clicked, toggle the visibility
      this.ouruser.showDetailHist = !this.ouruser.showDetailHist;
      this.ouruser= this.initializeUser();
    } else {
      // If a different user is clicked, show the details for the new user
      this.ouruser = user;
      this.ouruser.showDetailHist = true;
      
    }
  }









  

  activateTablist(): void {
    const tabSelector = `#${this.activeTab}`;
    const tabElement = document.querySelector(`[href="${tabSelector}"]`) as HTMLElement;
    if (tabElement) {
      const tab = new bootstrap.Tab(tabElement);
      tab.show();
    }
  }
  

  getAllconges():void{
    this.service1Service.getAllconges(this.user.id).subscribe(
      (data:Conge[])=>{
        this.conges=data
      },
      (error) => {
        this.errorMessage = error?.error?.Message || 'An error occurred while fetching conges.';
      }
    );
  }



  searchConges(): void {
    console.log('Searching with', this.filterMonth, this.filterYear);
    this.service1Service.filterConge(this.user.id, this.filterMonth, this.filterYear)
      .subscribe(
        data => this.conges = data,
        error => this.errorMessage = 'An error occurred while fetching the data.'
      );
  }
  

  getAllBadges():void{
    this.service1Service.getAllbadges(this.user.id).subscribe(
      (data:badgeManquant[])=>{
        this.badges=data
      },
      (error) => {
        this.errorMessage = error?.error?.Message || 'An error occurred while fetching conges.';
      }
    );
  }
  getAllChangeHoraire(){
    this.service1Service.getAllChangeHoraire(this.user.id).subscribe(
      (data:ChangementHoraire[])=>{
        this.ChangementHoraires=data
      },
      (error) => {
        this.errorMessage = error?.error?.Message || 'An error occurred while fetching conges.';
      }
    );
  }
  getAllPermitions(){
    this.service1Service.getAllPermisions(this.user.id).subscribe(
      (data:timeAdgesment[])=>{
        this.permisions = data;
      },
      (error) => {
        this.errorMessage = error?.error?.Message || 'An error occurred while fetching permisions.';
      }
    );
}

getAllComponsation(){
    this.service1Service.getAllCompensations(this.user.id).subscribe(
      (data:timeAdgesment[])=>{
        this.componsations = data;
      },
      (error) => {
        this.errorMessage = error?.error?.Message || 'An error occurred while fetching compensations.';
      }
    );
}









setActiveTab(tabType: string): void {
  switch (tabType) {
    case 'conge':
      this.activeTab = 'list-Conge';
      break;
    case 'badge':
      this.activeTab = 'list-BadgeManquant';
      break;
    case 'changementHoraire':
      this.activeTab = 'list-ChangementHoraire';
      break;
    case 'permision':
      this.activeTab = 'list-Permision';
      break;
    case 'componsation':
      this.activeTab = 'list-Componsation';
      break;
    default:
      this.activeTab = 'list-Conge'; // Onglet par défaut
  }
}


}