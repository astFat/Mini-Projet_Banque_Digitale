export interface Client {
  id?: number;
  nom: string;
  email: string;
}

export interface ClientDTO {
  id: number;
  nom: string;
  email: string;
  nombreComptes: number;
}
