export interface ClientRecord {
  id: string; // UUID or specific ID
  cpf: string;
  dataNascimento: string;
  endereco: string;
  idCliente: string;
  movimentacaoSimulada: number;
  nome: string;
  profissao: string;
  tipoMovimentacao: 'Saque' | 'Depósito' | 'Transferência' | 'Pagamento' | 'Investimento';
}

export enum GenerationMode {
  LOCAL = 'LOCAL',
  AI = 'AI'
}
