import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Operation, OperationDTO, OperationRequest, VirementRequest } from '../models/operation.model';

@Injectable({
  providedIn: 'root'
})
export class OperationService {
  private apiUrl = `${environment.apiUrl}/operations`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Operation[]> {
    return this.http.get<Operation[]>(this.apiUrl);
  }

  getAllDTOs(): Observable<OperationDTO[]> {
    return this.http.get<OperationDTO[]>(`${this.apiUrl}/dto`);
  }

  getByCompte(compteId: number): Observable<Operation[]> {
    return this.http.get<Operation[]>(`${this.apiUrl}/compte/${compteId}`);
  }

  versement(request: OperationRequest): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/versement`, request);
  }

  retrait(request: OperationRequest): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/retrait`, request);
  }

  virement(request: VirementRequest): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/virement`, request);
  }
}
