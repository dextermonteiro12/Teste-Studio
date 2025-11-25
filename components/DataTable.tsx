import React from 'react';
import { ClientRecord } from '../types';
import { formatCurrency } from '../utils/formatters';

interface DataTableProps {
  data: ClientRecord[];
}

export const DataTable: React.FC<DataTableProps> = ({ data }) => {
  if (data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 border-2 border-dashed border-slate-300 rounded-lg text-slate-500">
        <p>Nenhum dado gerado ainda.</p>
        <p className="text-sm">Use os controles acima para gerar registros.</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg bg-white">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-300">
          <thead className="bg-slate-50">
            <tr>
              {['CPF', 'Data Nascimento', 'Endereço', 'ID Cliente', 'Movimentação', 'Nome', 'Profissão', 'Tipo'].map((header) => (
                <th key={header} scope="col" className="px-3 py-3.5 text-left text-xs font-semibold text-slate-900 uppercase tracking-wider whitespace-nowrap">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white">
            {data.map((record, idx) => (
              <tr key={`${record.id}-${idx}`} className="hover:bg-slate-50 transition-colors">
                <td className="whitespace-nowrap px-3 py-4 text-sm text-slate-500 font-mono">{record.cpf}</td>
                <td className="whitespace-nowrap px-3 py-4 text-sm text-slate-500">{record.dataNascimento}</td>
                <td className="px-3 py-4 text-sm text-slate-500 min-w-[200px]">{record.endereco}</td>
                <td className="whitespace-nowrap px-3 py-4 text-sm text-slate-400 font-mono text-xs" title={record.idCliente}>{record.idCliente}</td>
                <td className="whitespace-nowrap px-3 py-4 text-sm font-medium text-slate-900 text-right">
                  {formatCurrency(record.movimentacaoSimulada)}
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-sm font-medium text-slate-900">{record.nome}</td>
                <td className="whitespace-nowrap px-3 py-4 text-sm text-slate-500">{record.profissao}</td>
                <td className="whitespace-nowrap px-3 py-4 text-sm">
                  <span className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 
                    ${record.tipoMovimentacao === 'Saque' ? 'bg-red-100 text-red-800' : 
                      record.tipoMovimentacao === 'Depósito' ? 'bg-green-100 text-green-800' : 
                      'bg-blue-100 text-blue-800'}`}>
                    {record.tipoMovimentacao}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="bg-slate-50 px-4 py-3 border-t border-slate-200 text-xs text-slate-500 flex justify-between items-center">
        <span>Mostrando {data.length} registros</span>
      </div>
    </div>
  );
};
