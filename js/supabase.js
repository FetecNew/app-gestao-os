// ⚙️ CONFIGURAÇÃO SUPABASE - VERSÃO MINIMALISTA

const SUPABASE_URL = 'https://gtnbmhibdahcihoiuxwf.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd0bmJtaGliZGFoY2lob2l1eHdmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODc0NDY2NTUsImV4cCI6MjEwMzAyMjY1NX0.d-OMXpYDs5s2ozpWqgcXMbQGhUp9fmD6rWT993d2etU';

// Criar cliente Supabase
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

console.log('✅ Supabase conectado');

// Em localhost, usa as tabelas de teste (teste_ordens_servico / teste_tecnico_padrao)
// no mesmo projeto Supabase, para não misturar dados de teste com produção.
const AMBIENTE_LOCAL = ['localhost', '127.0.0.1'].includes(window.location.hostname);
const PREFIXO_TABELA = AMBIENTE_LOCAL ? 'teste_' : '';

export const TABELA_ORDENS_SERVICO = `${PREFIXO_TABELA}ordens_servico`;
export const TABELA_TECNICO_PADRAO = `${PREFIXO_TABELA}tecnico_padrao`;

if (AMBIENTE_LOCAL) {
  console.log(`🧪 Ambiente local — usando tabelas de teste: ${TABELA_ORDENS_SERVICO}, ${TABELA_TECNICO_PADRAO}`);
}

// Inicializar autenticação anônima ao carregar
async function inicializarAuth() {
  try {
    const { data: { session } } = await supabase.auth.getSession();
    
    if (!session) {
      console.log('📝 Iniciando login anônimo...');
      const { data, error } = await supabase.auth.signInAnonymously();
      
      if (error) {
        console.error('❌ Erro login anônimo:', error.message);
        return;
      }
      
      console.log('✅ Login anônimo OK:', data.user.id);
    } else {
      console.log('✅ Sessão existe:', session.user.id);
    }
  } catch (error) {
    console.error('⚠️ Erro auth:', error);
  }
}

// Chamar ao carregar. A promessa é exportada para o app.js esperar o login
// terminar antes de consultar o banco — sem isso, numa sessão nova a consulta
// sai antes do login, o RLS devolve 0 linhas e a lista de OS aparece vazia.
export const authPronta = inicializarAuth();

// IMPORTANTE: EXPORTAR PARA APP.JS
export default supabase;