import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ProjectModalComponent } from '../project-modal/project-modal.component';
import { PORTFOLIO_PROJECTS, PortfolioProject } from './project-data';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss']
})
export class ProjectsComponent {
  projects = PORTFOLIO_PROJECTS;

  constructor(private dialog: MatDialog) { }

  openProjectModal(project: PortfolioProject) {
    this.dialog.open(ProjectModalComponent, {
      data: project,
      width: '90%',
      maxWidth: '800px',
      panelClass: 'glass-modal-panel',
      backdropClass: 'blur-backdrop',
      ariaLabel: project.name
    });
  }
}
