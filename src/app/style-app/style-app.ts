import { Component } from '@angular/core';
import { UserData } from '../user-data/user-data';
import { AdminData } from '../admin-data/admin-data';

@Component({
  selector: 'app-style-app',
  imports: [UserData, AdminData],
  templateUrl: './style-app.html',
  styleUrl: './style-app.css',
})
export class StyleApp { }
