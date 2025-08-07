import { Component } from '@angular/core';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss']
})
export class Tab2Page {

  programmingSkills = [
    { name: 'JavaScript', level: 90, color: 'warning' },
    { name: 'TypeScript', level: 85, color: 'primary' },
    { name: 'Python', level: 80, color: 'success' },
    { name: 'Java', level: 75, color: 'danger' },
    { name: 'C#', level: 70, color: 'secondary' }
  ];

  frameworkSkills = [
    { name: 'Angular', level: 85, color: 'danger' },
    { name: 'Ionic', level: 80, color: 'primary' },
    { name: 'React', level: 75, color: 'tertiary' },
    { name: 'Node.js', level: 80, color: 'success' },
    { name: 'Express', level: 75, color: 'dark' }
  ];

  tools = [
    { name: 'Git', icon: 'git-branch' },
    { name: 'VS Code', icon: 'code-slash' },
    { name: 'Docker', icon: 'cube' },
    { name: 'AWS', icon: 'cloud' },
    { name: 'Firebase', icon: 'flame' },
    { name: 'MongoDB', icon: 'leaf' }
  ];

  constructor() {}
}
