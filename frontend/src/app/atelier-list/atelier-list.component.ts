import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AtelierService } from '../atelier.service';
import { Atelier } from '../atelier.model';

@Component({
    selector: 'app-atelier-list',
    standalone: false,
    templateUrl: './atelier-list.component.html',
    styleUrl: './atelier-list.component.css',
})
export class AtelierListComponent implements OnInit {
    ateliers: Atelier[] = [];
    loading = false;
    error = '';
    successMessage = '';

    constructor(private atelierService: AtelierService, private router: Router) { }

    ngOnInit(): void {
        this.loadAteliers();
    }

    loadAteliers(): void {
        this.loading = true;
        this.error = '';
        console.log('Starting to load ateliers...');
        this.atelierService.getAll().subscribe({
            next: (data) => {
                console.log('Ateliers loaded:', data);
                this.ateliers = data;
                this.loading = false;
            },
            error: (err) => {
                console.error('Error loading ateliers:', err);
                this.error = 'Erreur lors du chargement des ateliers.';
                this.loading = false;
            },
        });
    }

    goToCreate(): void {
        this.router.navigate(['/ateliers/nouveau']);
    }

    goToEdit(id: number): void {
        this.router.navigate(['/ateliers/modifier', id]);
    }

    deleteAtelier(id: number): void {
        if (!confirm('Êtes-vous sûr de vouloir supprimer cet atelier ?')) return;
        this.atelierService.delete(id).subscribe({
            next: () => {
                this.successMessage = 'Atelier supprimé avec succès !';
                this.loadAteliers();
                setTimeout(() => (this.successMessage = ''), 3000);
            },
            error: () => {
                this.error = 'Erreur lors de la suppression.';
            },
        });
    }
}
