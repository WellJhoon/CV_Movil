import { Component } from '@angular/core';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss']
})
export class Tab2Page {

  frontendSkills = [
    { name: 'HTML', level: 95, color: 'danger' },
    { name: 'CSS', level: 90, color: 'primary' },
    { name: 'JavaScript', level: 90, color: 'warning' },
    { name: 'AngularJS', level: 85, color: 'danger' },
    { name: 'Angular 18', level: 85, color: 'danger' },
    { name: 'React JS', level: 80, color: 'tertiary' },
    { name: 'Next JS', level: 75, color: 'dark' }
  ];

  backendSkills = [
    { name: 'Node JS', level: 85, color: 'success' },
    { name: 'Express JS', level: 85, color: 'dark' },
    { name: '.NET', level: 70, color: 'secondary' }
  ];

  databaseSkills = [
    { name: 'MongoDB', level: 85, color: 'success' },
    { name: 'SQL Server', level: 80, color: 'primary' },
    { name: 'MySQL', level: 75, color: 'warning' }
  ];

  tools = [
    { name: 'Tailwind CSS', icon: 'color-palette' },
    { name: 'Bootstrap', icon: 'grid' },
    { name: 'Prisma DB', icon: 'server' },
    { name: 'PEGA CRM', icon: 'business' },
    { name: 'Git', icon: 'git-branch' },
    { name: 'GitHub', icon: 'logo-github' },
    { name: 'Bitbucket', icon: 'git-network' }
  ];

  certifications = [
    { name: 'IT Essentials', provider: 'Cisco Networking Academy', year: '2020-2021' },
    { name: 'Angular', provider: 'Udemy', year: '2023' },
    { name: 'JavaScript', provider: 'Udemy', year: '2023' }
  ];

  constructor() {}
}