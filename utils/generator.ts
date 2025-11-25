import { ClientRecord } from '../types';

const FIRST_NAMES = ['Miguel', 'Arthur', 'Gael', 'Heitor', 'Helena', 'Alice', 'Laura', 'Maria', 'Ravi', 'Pedro', 'João', 'Lucas', 'Enzo', 'Valentina'];
const LAST_NAMES = ['Silva', 'Santos', 'Oliveira', 'Souza', 'Rodrigues', 'Ferreira', 'Alves', 'Pereira', 'Lima', 'Gomes', 'Costa', 'Ribeiro'];
const PROFESSIONS = ['Desenvolvedor', 'Médico', 'Professor', 'Advogado', 'Engenheiro', 'Designer', 'Enfermeiro', 'Arquiteto', 'Contador', 'Policial', 'Bombeiro', 'Motorista', 'Almirante', 'Empresário'];
const STREETS = ['Rua das Flores', 'Av. Paulista', 'Rua Augusta', 'Av. Copacabana', 'Rua XV de Novembro', 'Alameda Santos', 'Rua da Paz', 'Av. Brasil'];
const CITIES = ['São Paulo - SP', 'Rio de Janeiro - RJ', 'Belo Horizonte - MG', 'Curitiba - PR', 'Porto Alegre - RS', 'Salvador - BA', 'Recife - PE', 'Fonseca Paulista - MT'];
const TYPES = ['Saque', 'Depósito', 'Transferência', 'Pagamento', 'Investimento'] as const;

function randomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomArrayElement<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateCPF(): string {
  const n = () => randomInt(0, 9);
  // Simplified formatting for visual representation, not valid checksum for this demo
  return `${n()}${n()}${n()}.${n()}${n()}${n()}.${n()}${n()}${n()}-${n()}${n()}`;
}

function generateDate(start: Date, end: Date): string {
  const date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
  return date.toUTCString(); // Keeping original format "Fri, 03 Mar..." or similar
}

function generateUUID(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0, v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

export const generateLocalData = (count: number): ClientRecord[] => {
  const records: ClientRecord[] = [];
  
  for (let i = 0; i < count; i++) {
    const nome = `${randomArrayElement(FIRST_NAMES)} ${randomArrayElement(LAST_NAMES)} ${randomArrayElement(LAST_NAMES)}`;
    const endereco = `${randomArrayElement(STREETS)}, ${randomInt(10, 2000)}, ${randomArrayElement(CITIES)}`;
    
    records.push({
      id: generateUUID(),
      cpf: generateCPF(),
      dataNascimento: generateDate(new Date(1950, 0, 1), new Date(2005, 0, 1)),
      endereco: endereco,
      idCliente: generateUUID().substring(0, 8) + '...', // Mimic print
      movimentacaoSimulada: parseFloat((Math.random() * 10000).toFixed(2)),
      nome: nome,
      profissao: randomArrayElement(PROFESSIONS),
      tipoMovimentacao: randomArrayElement(TYPES)
    });
  }

  return records;
};
