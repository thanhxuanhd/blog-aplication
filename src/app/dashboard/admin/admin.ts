import {Component} from '@angular/core';
import {Header} from '../layout/header/header';
import {Sidebar} from '../layout/sidebar/sidebar';
import {Footer} from '../layout/footer/footer';
import {RouterOutlet} from '@angular/router';

@Component({
  selector: 'app-admin',
  imports: [
    Header,
    Sidebar,
    Footer,
    RouterOutlet
  ],
  templateUrl: './admin.html',
  styleUrl: './admin.scss',
})
export class Admin {

}
