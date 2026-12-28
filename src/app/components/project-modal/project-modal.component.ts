import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { PortfolioProject } from '../projects/project-data';

@Component({
  selector: 'app-project-modal',
  templateUrl: './project-modal.component.html',
  styleUrls: ['./project-modal.component.scss']
})
export class ProjectModalComponent {
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: PortfolioProject,
    public dialogRef: MatDialogRef<ProjectModalComponent>
  ) {}

  close(): void {
    this.dialogRef.close();
  }
}
