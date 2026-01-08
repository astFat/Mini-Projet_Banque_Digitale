import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { CompteBancaire, CompteDTO, CreateCompteRequest } from '../models/compte.model';
import { Operation } from '../models/operation.model';

@Injectable({
  providedIn: 'root'
})
export class CompteService {
  private apiUrl = `${environment.apiUrl}/comptes`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<CompteBancaire[]> {
    return this.http.get<CompteBancaire[]>(this.apiUrl);
  }

  getAllDTOs(): Observable<CompteDTO[]> {
    return this.http.get<CompteDTO[]>(`${this.apiUrl}/dto`);
  }

  getById(id: number): Observable<CompteBancaire> {
    return this.http.get<CompteBancaire>(`${this.apiUrl}/${id}`);
  }

  getDTO(id: number): Observable<CompteDTO> {
    return this.http.get<CompteDTO>(`${this.apiUrl}/${id}/dto`);
  }

  getByClient(clientId: number): Observable<CompteBancaire[]> {
    return this.http.get<CompteBancaire[]>(`${this.apiUrl}/client/${clientId}`);
  }

  getOperations(compteId: number): Observable<Operation[]> {
    return this.http.get<Operation[]>(`${this.apiUrl}/${compteId}/operations`);
  }

  create(request: CreateCompteRequest): Observable<CompteBancaire> {
    return this.http.post<CompteBancaire>(this.apiUrl, request);
  }

  changeStatut(id: number, statut: string): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}/statut`, null, {
      params: { statut }
    });
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
