import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AtelierService } from '../atelier.service';

@Component({
    selector: 'app-atelier-form',
    standalone: false,
    templateUrl: './atelier-form.component.html',
    styleUrl: './atelier-form.component.css',
})
export class AtelierFormComponent implements OnInit {
    form!: FormGroup;
    isEdit = false;
    atelierId: number | null = null;
    loading = false;
    submitting = false;
    error = '';

    constructor(
        private fb: FormBuilder,
        private atelierService: AtelierService,
        private router: Router,
        private route: ActivatedRoute
    ) { }

    ngOnInit(): void {
        this.form = this.fb.group({
            nom: ['', [Validators.required, Validators.minLength(5)]],
            emailFormateur: ['', [Validators.required, Validators.email]],
            nbrParticipant: [null, [Validators.required, Validators.min(16)]],
            statut: [true],
        });

        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.isEdit = true;
            this.atelierId = +id;
            this.loading = true;
            this.atelierService.getById(this.atelierId).subscribe({
                next: (res) => {
                    const a = res.atelier;
                    this.form.patchValue({
                        nom: a.nom,
                        emailFormateur: a.emailFormateur,
                        nbrParticipant: a.nbrParticipant,
                        statut: !!a.statut,
                    });
                    this.loading = false;
                },
                error: () => {
                    this.error = 'Impossible de charger cet atelier.';
                    this.loading = false;
                },
            });
        }
    }

    get f() {
        return this.form.controls;
    }

    onSubmit(): void {
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            return;
        }
        this.submitting = true;
        this.error = '';

        const data = this.form.value;

        if (this.isEdit && this.atelierId !== null) {
            this.atelierService.update(this.atelierId, data).subscribe({
                next: () => {
                    this.submitting = false;
                    this.router.navigate(['/']);
                },
                error: () => {
                    this.error = 'Erreur lors de la mise à jour.';
                    this.submitting = false;
                },
            });
        } else {
            this.atelierService.create(data).subscribe({
                next: () => {
                    this.submitting = false;
                    this.router.navigate(['/']);
                },
                error: () => {
                    this.error = 'Erreur lors de la création.';
                    this.submitting = false;
                },
            });
        }
    }

    goBack(): void {
        this.router.navigate(['/']);
    }
}
