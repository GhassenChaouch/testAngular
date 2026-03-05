import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { Atelier } from './atelier.model';

@Injectable({
    providedIn: 'root',
})
export class AtelierService {
    private apiUrl = 'http://localhost:3000/ateliers';

    constructor(private http: HttpClient) { }

    getAll(): Observable<Atelier[]> {
        return this.http.get<any[]>(this.apiUrl).pipe(
            map(data => 
                data.map(item => ({
                    ...item,
                    statut: Boolean(item.statut)
                }))
            ),
            catchError(error => {
                console.error('Error fetching ateliers:', error);
                return of([]);
            })
        );
    }

    getById(id: number): Observable<{ success: boolean; atelier: Atelier }> {
        return this.http.get<{ success: boolean; atelier: Atelier }>(`${this.apiUrl}/${id}`);
    }

    create(atelier: Atelier): Observable<any> {
        return this.http.post(this.apiUrl, atelier);
    }

    update(id: number, atelier: Atelier): Observable<any> {
        return this.http.put(`${this.apiUrl}/${id}`, atelier);
    }

    delete(id: number): Observable<any> {
        return this.http.delete(`${this.apiUrl}/${id}`);
    }
}
