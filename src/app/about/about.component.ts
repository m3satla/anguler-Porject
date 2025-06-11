import { Component } from '@angular/core';
import { AboutCardComponent } from "../about-card/about-card.component";
import { NgFor, NgForOf } from '@angular/common';

@Component({
  selector: 'app-about',
  imports: [AboutCardComponent],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {
  members = [
    {
      name: 'Liran Ben-simon',
      tz: 214039943,
      imgPath: '/assets/img1.jpeg',
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
      mail: "liranbensimon18@gmail.com"
    },
    {
      name: 'test',
      tz: 123123,
      imgPath: '/assets/img1.jpeg',
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
      mail: "test@noLink.com"
    }
  ]
  
}
