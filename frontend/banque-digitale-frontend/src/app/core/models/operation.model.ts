export enum TypeOperation {
  CREDIT = 'CREDIT',
  DEBIT = 'DEBIT'
}

export interface Operation {
  id: number;
  dateOp: Date;
  montant: number;
  type: TypeOperation | string;
  description: string;
  compteId: number;
}

export interface OperationDTO {
  id: number;
  dateOp: Date;
  montant: number;
  type: string;
  description: string;
  compteId: number;
}

export interface OperationRequest {
  compteId: number;
  montant: number;
  description: string;
}

export interface VirementRequest {
  compteSource: number;
  compteDestination: number;
  montant: number;
  description: string;
}
