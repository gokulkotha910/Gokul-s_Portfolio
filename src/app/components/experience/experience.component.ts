import { Component } from '@angular/core';

@Component({
  selector: 'app-experience',
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.scss']
})
export class ExperienceComponent {
  experience = [
    {
      role: 'Software Developer',
      company: 'Trayambhu Tech Solutions (TRST01)',
      duration: 'Dec 2024 – Present',
      color: 'blue',
      description: 'Working on TRST01Chain, a sustainability technology platform for end-to-end supply-chain traceability and EUDR compliance, including supplier data, farm-plot mapping, deforestation risk, shipment traceability, and EU TRACES NT due-diligence workflows.',
      responsibilities: [
        'Engineer reusable and responsive Angular, TypeScript, HTML5, and CSS3 components.',
        'Integrate REST and FastAPI services for real-time data and UI-backend communication.',
        'Build interactive dashboards and GIS visualization widgets for monitoring and analytics.',
        'Structure Angular modules and services to render data sourced from MongoDB and SQL Server in coordination with backend teams.',
        'Manage frontend source code, branches, and pull requests through GitHub.',
        'Optimize load speed, WCAG-aligned accessibility, and cross-browser rendering.'
      ],
      skills: ['Angular', 'TypeScript', 'REST / FastAPI', 'GIS Dashboards', 'GitHub']
    },
    {
      role: 'System Engineer',
      company: 'Infosys Limited',
      duration: 'Nov 2021 – Nov 2024',
      color: 'purple',
      description: 'Built and enhanced dynamic, single-page Angular applications, including enterprise banking and mortgage platforms.',
      responsibilities: [
        'Translate UI/UX mockups into pixel-perfect, responsive interfaces across devices and browsers.',
        'Develop maintainable TypeScript solutions using reusable components, shared modules, services, and REST API integration.',
        'Collaborate with UI/UX designers, backend engineers, and QA teams.',
        'Optimize application performance with lazy loading, change-detection improvements, and modular routing.',
        'Debug frontend rendering and state-related issues.',
        'Manage source control, participate in code reviews and releases, and follow frontend coding and security guidelines.'
      ],
      skills: ['Angular', 'Responsive UI', 'REST APIs', 'Lazy Loading', 'Git']
    }
  ];
}
