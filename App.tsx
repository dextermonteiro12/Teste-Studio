import React, { useState, useCallback } from 'react';
import { createRoot } from 'react-dom/client';
import { Download, Database, Sparkles, Zap, Trash2 } from 'lucide-react';
import { ClientRecord, GenerationMode } from './types';
import { generateLocalData } from './utils/generator';
import { generateAIData } from './services/geminiService';
import { Button } from './components/Button';
import { DataTable } from './components/DataTable';

const App: React.FC = () => {
  const [data, setData] = useState<ClientRecord[]>([]);
  const [count, setCount] = useState<number>(5);
  const [loading, setLoading] = useState<boolean>(false);
  const [mode, setMode] = useState<GenerationMode>(GenerationMode.LOCAL);
  const [aiContext, setAiContext] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // Input Validation
      const safeCount = Math.max(1, Math.min(100, count)); // Clamp between 1 and 100
      
      let newRecords: ClientRecord[] = [];

      if (mode === GenerationMode.LOCAL) {
        // Artificial delay for UX feel (optional, but nice)
        await new Promise(resolve => setTimeout(resolve, 400));
        newRecords = generateLocalData(safeCount);
      } else {
        if (!process.env.API_KEY) {
           throw new Error("Chave da API não configurada (process.env.API_KEY).");
        }
        newRecords = await generateAIData(safeCount, aiContext || 'Clientes bancários gerais');
      }

      setData(newRecords);
    } catch (err: any) {
      setError(err.message || "Erro ao gerar dados.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [count, mode, aiContext]);

  const handleDownloadJSON = () => {
    if (data.length === 0) return;
    const jsonString = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `dados_ficticios_${Date.now()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadSQL = () => {
    if (data.length === 0) return;
    
    let sql = `CREATE TABLE IF NOT EXISTS clientes (
  id VARCHAR(36) PRIMARY KEY,
  cpf VARCHAR(14),
  data_nascimento VARCHAR(50),
  endereco TEXT,
  id_cliente VARCHAR(50),
  movimentacao_simulada DECIMAL(10,2),
  nome VARCHAR(100),
  profissao VARCHAR(50),
  tipo_movimentacao VARCHAR(20)
);\n\n`;

    sql += "INSERT INTO clientes (id, cpf, data_nascimento, endereco, id_cliente, movimentacao_simulada, nome, profissao, tipo_movimentacao) VALUES\n";
    
    const values = data.map(record => {
      return `('${record.id}', '${record.cpf}', '${record.dataNascimento}', '${record.endereco.replace(/'/g, "''")}', '${record.idCliente}', ${record.movimentacaoSimulada}, '${record.nome.replace(/'/g, "''")}', '${record.profissao.replace(/'/g, "''")}', '${record.tipoMovimentacao}')`;
    }).join(",\n");

    sql += values + ";";

    const blob = new Blob([sql], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `dados_ficticios_${Date.now()}.sql`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary-600 p-2 rounded-lg">
               <Database className="h-5 w-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">Gerador de Dados Pro</h1>
          </div>
          <div className="text-xs text-slate-500 hidden sm:block">
            Versão React 18 + Tailwind
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        
        {/* Control Panel */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Configuration Column */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* Mode Selection Tabs */}
              <div className="flex p-1 bg-slate-100 rounded-lg w-fit">
                <button
                  onClick={() => setMode(GenerationMode.LOCAL)}
                  className={`px-4 py-2 text-sm font-medium rounded-md transition-all flex items-center gap-2 ${mode === GenerationMode.LOCAL ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  <Zap className="h-4 w-4" />
                  Rápido (Local)
                </button>
                <button
                  onClick={() => setMode(GenerationMode.AI)}
                  className={`px-4 py-2 text-sm font-medium rounded-md transition-all flex items-center gap-2 ${mode === GenerationMode.AI ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  <Sparkles className="h-4 w-4" />
                  Inteligente (Gemini AI)
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="count" className="block text-sm font-medium text-slate-700 mb-1">
                    Quantidade de Registros
                  </label>
                  <input
                    type="number"
                    id="count"
                    min="1"
                    max="100"
                    value={count}
                    onChange={(e) => setCount(Number(e.target.value))}
                    className="block w-full rounded-md border-slate-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm p-2.5 border"
                  />
                  <p className="mt-1 text-xs text-slate-500">Máximo: 100 registros</p>
                </div>

                {mode === GenerationMode.AI && (
                  <div className="sm:col-span-2">
                    <label htmlFor="context" className="block text-sm font-medium text-slate-700 mb-1">
                      Contexto da Geração
                    </label>
                    <input
                      type="text"
                      id="context"
                      placeholder="Ex: Clientes insatisfeitos, Funcionários de tecnologia, etc."
                      value={aiContext}
                      onChange={(e) => setAiContext(e.target.value)}
                      className="block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2.5 border"
                    />
                    <p className="mt-1 text-xs text-indigo-500">A IA irá adaptar nomes e profissões ao contexto.</p>
                  </div>
                )}
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded relative" role="alert">
                  <span className="block sm:inline">{error}</span>
                </div>
              )}
            </div>

            {/* Actions Column */}
            <div className="lg:col-span-4 flex flex-col justify-end gap-3 border-t lg:border-t-0 lg:border-l border-slate-100 lg:pl-6 pt-6 lg:pt-0">
               <Button 
                onClick={handleGenerate} 
                isLoading={loading}
                className="w-full py-3 text-lg"
                icon={mode === GenerationMode.AI ? <Sparkles className="h-5 w-5" /> : <Zap className="h-5 w-5" />}
              >
                {loading ? 'Gerando...' : 'Gerar Dados'}
              </Button>
              
              <div className="grid grid-cols-2 gap-2 mt-2">
                <Button variant="outline" onClick={handleDownloadJSON} disabled={data.length === 0} icon={<Download className="h-4 w-4"/>}>
                  JSON
                </Button>
                <Button variant="outline" onClick={handleDownloadSQL} disabled={data.length === 0} icon={<Database className="h-4 w-4"/>}>
                  SQL
                </Button>
              </div>
              
              {data.length > 0 && (
                <Button variant="ghost" onClick={() => setData([])} className="mt-2 text-red-500 hover:bg-red-50 hover:text-red-700" icon={<Trash2 className="h-4 w-4"/>}>
                  Limpar Tabela
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-slate-900">
            Resultados ({data.length})
          </h2>
          <DataTable data={data} />
        </div>

      </main>
    </div>
  );
};

export default App;
