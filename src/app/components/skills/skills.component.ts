import { Component } from '@angular/core';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.scss']
})
export class SkillsComponent {
  skillCategories = [
    {
      title: 'Frontend Development',
      icon: 'code',
      color: 'red',
      skills: ['Angular 16', 'Angular Material', 'TypeScript', 'HTML5', 'CSS3', 'Component-Based Architecture', 'Responsive & Adaptive UI']
    },
    {
      title: 'State Management',
      icon: 'layer-group',
      color: 'blue',
      skills: ['NgRx Store', 'NgRx Effects', 'RxJS', 'Reactive Programming', 'Observables']
    },
    {
      title: 'API Integration',
      icon: 'server',
      color: 'emerald',
      skills: ['REST APIs', 'FastAPI Services', 'JSON Data Binding']
    },
    {
      title: 'Databases',
      icon: 'database',
      color: 'orange',
      skills: ['SQL Server']
    },
    {
      title: 'Development Tools',
      icon: 'tools',
      color: 'slate',
      skills: ['GitHub', 'Postman', 'SSMS', 'Visual Studio', 'VS Code']
    },
    {
      title: 'Reporting & Visualization',
      icon: 'chart-bar',
      color: 'purple',
      skills: ['Power BI', 'Geospatial / GIS Dashboards']
    }
  ];
}
