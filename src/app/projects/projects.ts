import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrls: ['./projects.css']
})
export class ProjectsComponent {

  projects = [
    {
      title: 'Weather App',
      desc: 'Angular + OpenWeather API for real-time data',
      tech: ['Angular', 'TypeScript', 'REST API'],
      link: '#'
    },
    {
      title: 'Portfolio Website',
      desc: 'Single page portfolio built using Angular standalone components',
      tech: ['Angular', 'SCSS'],
      link: '#'
    },
    {
      title: 'Simple Calculator',
      desc: 'A simple Calculator Webpage with functionality and responsiveness',
      tech: ['HTML5', 'CSS3', 'Javascript'],
      link: '#'
    }
  ];
}
