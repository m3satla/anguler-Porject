import { Component, computed, input, OnInit } from '@angular/core';

@Component({
  selector: 'app-about-card',
  imports: [],
  templateUrl: './about-card.component.html',
  styleUrl: './about-card.component.css'
})
export class AboutCardComponent implements OnInit {
  ngOnInit(): void {
    console.log('card rendered')
  }
  name = input.required<string>();
  tz = input.required<number>() 
  imgPath = input.required<string>();
  description = input.required<string>();
  mail = input.required<string>();
}
