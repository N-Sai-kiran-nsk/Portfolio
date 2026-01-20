import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.html',
  styleUrls: ['./skills.css']
})
export class SkillsComponent {
  skills = ['Angular', 'TypeScript', 'Basics of Java', 'Basics of C', 'HTML5', 'CSS3', 'MySQL' , 'Basics of Python'];
}
