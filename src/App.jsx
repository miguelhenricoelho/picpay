import { useState } from 'react';
import './index.css';
import heroImage from './assets/image.png'; 

function App() {
  const [activeTab, setActiveTab] = useState('voce');
  const [theme, setTheme] = useState('dark');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const getLinkStyle = (tabName) => ({
    ...styles.link,
    color: activeTab === tabName ? 'var(--primary-color)' : 'var(--text-main)',
    borderBottom: activeTab === tabName ? '2px solid var(--primary-color)' : '2px solid transparent',
  });

  const openLink = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className={`app-wrapper theme-${theme}`}>
      <header style={{...styles.header, backgroundColor: 'var(--header-bg)'}}>
        <div className="container" style={styles.nav}>
          <div style={styles.logo} onClick={() => setActiveTab('voce')}>
            <span style={{ color: 'var(--primary-color)', fontWeight: '800', fontSize: '24px' }}>PicPay</span>
            <span style={{ fontSize: '24px', fontWeight: '800', color: 'var(--text-main)' }}>.</span>
          </div>
          
          <nav style={styles.menu}>
            <a href="#" onClick={(e) => { e.preventDefault(); setActiveTab('voce'); }} style={getLinkStyle('voce')}>Para você</a>
            <a href="#" onClick={(e) => { e.preventDefault(); setActiveTab('empresas'); }} style={getLinkStyle('empresas')}>Para empresas</a>
            <a href="#" onClick={(e) => { e.preventDefault(); setActiveTab('beneficios'); }} style={getLinkStyle('beneficios')}>Benefícios</a>
            <a href="#" onClick={(e) => { e.preventDefault(); setActiveTab('blog'); }} style={getLinkStyle('blog')}>Blog</a>
          </nav>

          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <button onClick={toggleTheme} style={styles.themeBtn} title="Alternar Tema">
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>
            <button style={styles.btn} onClick={() => setIsModalOpen(true)}>Abrir conta</button>
          </div>
        </div>
      </header>

      <div style={{ paddingTop: '140px' }}>
        {activeTab === 'voce' && <PaginaParaVoce />}
        {activeTab === 'empresas' && <PaginaEmpresas />}
        {activeTab === 'beneficios' && <PaginaBeneficios openLink={openLink} />}
        {activeTab === 'blog' && <PaginaBlog />}
      </div>

      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setIsModalOpen(false)}>✕</button>
            <h2 className="modal-title">Crie sua conta</h2>
            <p className="modal-subtitle">Preencha seus dados para começar a usar o PicPay.</p>
            
            <form onSubmit={(e) => {
              e.preventDefault();
              alert('Conta criada com sucesso! Verifique seu e-mail.');
              setIsModalOpen(false);
            }}>
              <div className="form-group">
                <label>CPF</label>
                <input type="text" placeholder="000.000.000-00" required />
              </div>
              <div className="form-group">
                <label>Senha</label>
                <input type="password" placeholder="Crie uma senha forte" required />
              </div>
              <button type="submit" style={{...styles.btn, width: '100%', marginTop: '16px', padding: '16px'}}>
                Cadastrar agora
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

/* =========================================================
   PÁGINA: PARA VOCÊ
========================================================= */
/* =========================================================
   PÁGINA: PARA VOCÊ
========================================================= */
function PaginaParaVoce() {
  return (
    <main className="container">
      
      {/* HERO SECTION COM TEXTO EM CIMA DA IMAGEM */}
      <section className="hero-section" style={{ backgroundImage: `url('/image.png')` }}>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1>PicPay. Seu próximo banco.</h1>
          <p>Tudo o que você precisa para resolver a sua vida financeira em um só lugar.</p>
          <button className="hero-btn" onClick={() => alert('Abrindo formulário de conta...')}>Abrir conta</button>
        </div>
      </section>

      {/* TÍTULO */}
      <section style={{ textAlign: 'center', marginBottom: '32px' }}>
        <h2 style={{ fontSize: '40px', marginBottom: '20px', letterSpacing: '-1.5px', fontWeight: '800' }}>
          O que você quer fazer <span style={{ color: 'var(--primary-color)' }}>hoje?</span>
        </h2>
      </section>

      {/* AÇÕES RÁPIDAS COM OS NOVOS ÍCONES DA SUA FOTO */}
      <div className="quick-actions">
        <div className="action-btn" onClick={() => alert('Abrindo área PIX...')}>
          <span className="action-icon">💠</span>
          <span className="action-text">Fazer Pix</span>
        </div>
        <div className="action-btn" onClick={() => alert('Abrindo leitor de código de barras...')}>
          <span className="action-icon">📄</span>
          <span className="action-text">Pagar Boleto</span>
        </div>
        <div className="action-btn" onClick={() => alert('Abrindo área de empréstimos...')}>
          <span className="action-icon">💸</span>
          <span className="action-text">Pedir Empréstimo</span>
        </div>
        <div className="action-btn" onClick={() => alert('Abrindo recarga de celular...')}>
          <span className="action-icon">📱</span>
          <span className="action-text">Recarregar Celular</span>
        </div>
      </div>

      <section className="bento-grid">
        <div className="bento-item span-2-col">
          <div className="bento-icon">📈</div>
          <div>
            <h3>Seu dinheiro rendendo</h3>
            <p>102% do CDI todos os dias úteis. Escolha onde investir.</p>
            <div className="bento-links">
              <button className="bento-link-btn" onClick={() => alert('Ver saldo dos Cofrinhos')}>Meus Cofrinhos</button>
              <button className="bento-link-btn" onClick={() => alert('Acessar CDB e Tesouro')}>Renda Fixa</button>
            </div>
          </div>
          <div className="glow"></div>
        </div>

        <div className="bento-item span-2-row">
          <div className="bento-icon">💳</div>
          <div>
            <h3>PicPay Card</h3>
            <p>Construa o limite que é do seu número com benefícios Mastercard.</p>
            <div className="bento-links" style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
              <button className="bento-link-btn" onClick={() => alert('Visualizar fatura atual')}>Ver Fatura</button>
              <button className="bento-link-btn" onClick={() => alert('Gerar cartão virtual')}>Cartão Virtual</button>
            </div>
          </div>
          <div className="glow" style={{ background: '#9d4edd' }}></div> 
        </div>

        <div className="bento-item">
          <div className="bento-icon">🛡️</div>
          <div>
            <h3>Modo Seguro</h3>
            <p>Proteção com múltiplas camadas.</p>
          </div>
          <div className="glow"></div>
        </div>

        <div className="bento-item">
          <div className="bento-icon">💬</div>
          <div>
            <h3>Pix no WhatsApp</h3>
            <p>Transfira por áudio ou mensagem.</p>
          </div>
          <div className="glow"></div>
        </div>
      </section>
    </main>
  );
}
/* =========================================================
   PÁGINA: PARA EMPRESAS
========================================================= */
function PaginaEmpresas() {
  return (
    <main className="container">
      <section style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ fontSize: '56px', marginBottom: '20px', letterSpacing: '-1.5px' }}>
          Gestão do seu <span style={{ color: 'var(--primary-color)' }}>negócio.</span>
        </h1>
      </section>

      <div className="quick-actions">
        <div className="action-btn" onClick={() => alert('Criando novo link de pagamento...')}>
          <span className="action-icon">🔗</span>
          <span className="action-text">Gerar Link</span>
        </div>
        <div className="action-btn" onClick={() => alert('Gerando boleto de cobrança...')}>
          <span className="action-icon">🧾</span>
          <span className="action-text">Emitir Boleto</span>
        </div>
        <div className="action-btn" onClick={() => alert('Mostrando QR Code na tela...')}>
          <span className="action-icon">📷</span>
          <span className="action-text">Cobrar com QR</span>
        </div>
      </div>
    </main>
  );
}

/* =========================================================
   PÁGINA: BENEFÍCIOS
========================================================= */
function PaginaBeneficios({ openLink }) {
  return (
    <main className="container">
      <section style={{ textAlign: 'center', marginBottom: '64px' }}>
        <h1 style={{ fontSize: '56px', marginBottom: '20px', letterSpacing: '-1.5px' }}>
          Vantagens <span style={{ color: 'var(--primary-color)' }}>exclusivas.</span>
        </h1>
      </section>

      <section className="bento-grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
        <div className="bento-item" style={{ minHeight: '350px' }}>
          <div className="bento-icon">🛍️</div>
          <div>
            <h3>PicPay Shop</h3>
            <p>Compre nas maiores lojas do Brasil direto pelo nosso app e ganhe muito Cashback.</p>
            <div className="bento-links">
              <button className="bento-link-btn" onClick={() => openLink('https://www.magazineluiza.com.br/')}>Ver promoções Magalu</button>
              <button className="bento-link-btn" onClick={() => openLink('https://www.casasbahia.com.br/')}>Ver Casas Bahia</button>
            </div>
          </div>
          <div className="glow" style={{ background: '#f59e0b' }}></div>
        </div>

        <div className="bento-item" style={{ minHeight: '350px' }}>
          <div className="bento-icon">✈️</div>
          <div>
            <h3>Milhas e Viagens</h3>
            <p>Transforme seus gastos no cartão em milhas aéreas e descontos em hotéis.</p>
            <div className="bento-links">
              <button className="bento-link-btn" onClick={() => openLink('https://www.smiles.com.br/')}>Site da Smiles</button>
            </div>
          </div>
          <div className="glow" style={{ background: '#ec4899' }}></div>
        </div>
      </section>
    </main>
  );
}

/* =========================================================
   PÁGINA: BLOG (Artigos Internos Fictícios)
========================================================= */
function PaginaBlog() {
  const [activeArticle, setActiveArticle] = useState(null);

  // Banco de dados fictício dos artigos
  const articlesData = [
    {
      id: 1,
      icon: '💰',
      tag: 'Educação Financeira',
      title: 'Como organizar suas finanças neste ano',
      desc: 'Descubra passos simples para sair do vermelho e investir com inteligência.',
      content: (
        <>
          <p>Organizar a vida financeira pode parecer um desafio assustador no começo, mas com as ferramentas certas e um pouco de disciplina, é possível transformar completamente a sua relação com o dinheiro. Neste guia prático, vamos mostrar que você não precisa ser um especialista para ter o controle do seu orçamento.</p>
          <h2>1. Conheça sua realidade financeira</h2>
          <p>O primeiro passo é colocar tudo no papel. Anote todos os seus ganhos líquidos e, em seguida, mapeie todos os seus gastos, desde o aluguel até aquele cafézinho depois do almoço. Muitas vezes, o dinheiro "desaparece" porque não temos visibilidade das pequenas despesas.</p>
          <h2>2. A regra do 50-30-20</h2>
          <p>Uma excelente metodologia para iniciantes é dividir a sua renda da seguinte forma:</p>
          <ul>
            <li><strong>50% para gastos essenciais:</strong> Moradia, alimentação, saúde, transporte.</li>
            <li><strong>30% para estilo de vida:</strong> Lazer, jantares, streaming, compras não essenciais.</li>
            <li><strong>20% para o futuro:</strong> Investimentos, criação de reserva de emergência ou pagamento de dívidas.</li>
          </ul>
          <h2>3. Onde o PicPay entra nisso?</h2>
          <p>Deixar o dinheiro parado na conta corrente de um banco tradicional significa perder poder de compra para a inflação. Aqui, o seu saldo rende 102% do CDI de forma automática e todos os dias úteis. Isso significa que o seu dinheiro já está trabalhando por você enquanto você se organiza!</p>
        </>
      )
    },
    {
      id: 2,
      icon: '🛡️',
      tag: 'Segurança',
      title: 'Conheça o Modo Seguro e blinde suas finanças',
      desc: 'Entenda como a inteligência artificial protege o seu dinheiro dia e noite.',
      content: (
        <>
          <p>A segurança digital nunca foi tão importante. Com o aumento de golpes e fraudes sofisticadas, criamos uma solução definitiva para que você possa transacionar com tranquilidade: o <strong>Modo Seguro</strong>.</p>
          <h2>O que é e como funciona?</h2>
          <p>O Modo Seguro não é apenas uma senha extra. É um conjunto de ferramentas impulsionadas por Inteligência Artificial que monitoram o seu comportamento financeiro. Se você tentar fazer uma transferência atípica para uma conta desconhecida de madrugada, nosso sistema pode bloquear a ação instantaneamente ou solicitar uma verificação por biometria facial.</p>
          <h2>Locais Seguros</h2>
          <p>Uma das funcionalidades favoritas dos nossos usuários é a definição de "Locais Seguros". Você pode configurar o aplicativo para que limites altos de Pix só sejam liberados se você estiver conectado ao Wi-Fi da sua casa ou do seu trabalho. Se o seu celular for furtado na rua, o criminoso não conseguirá esvaziar a sua conta.</p>
          <p>Ativar essa função leva menos de 1 minuto na aba de configurações do seu aplicativo. Proteja-se hoje mesmo!</p>
        </>
      )
    },
    {
      id: 3,
      icon: '✨',
      tag: 'Novidades',
      title: 'Tudo sobre o novo PicPay Card Black',
      desc: 'Acesso a salas VIP, seguros em viagens e o melhor programa de pontos.',
      content: (
        <>
          <p>Estamos elevando a experiência dos nossos clientes ao próximo nível com o lançamento oficial do <strong>PicPay Card Mastercard Black</strong>. Desenhado para quem exige o melhor em viagens, conforto e recompensas.</p>
          <h2>Por que escolher a categoria Black?</h2>
          <p>Mais do que um design elegante de metal, este cartão é uma chave de acesso para experiências exclusivas em todo o mundo. Ao solicitar o seu, você desbloqueia uma série de benefícios imediatos.</p>
          <h2>Principais Vantagens</h2>
          <ul>
            <li><strong>Acesso VIP:</strong> Entrada gratuita nas salas VIP Mastercard Black em Guarulhos e acesso à rede LoungeKey ao redor do globo.</li>
            <li><strong>Programa de Pontos:</strong> Acumule pontos valiosos que nunca expiram em todas as suas compras, sejam elas nacionais ou internacionais.</li>
            <li><strong>Seguro Proteção:</strong> Assistência médica em viagens internacionais, seguro para aluguel de veículos e proteção contra roubo em caixas eletrônicos.</li>
          </ul>
          <p>A solicitação está sujeita a análise de crédito. Acesse a aba "Cartões" no seu app e confira se o convite já está disponível para você!</p>
        </>
      )
    }
  ];

  // Se um artigo estiver selecionado, mostra a tela de leitura
  if (activeArticle) {
    return (
      <main className="container article-view">
        <button className="back-btn" onClick={() => setActiveArticle(null)}>
          ← Voltar para o Blog
        </button>
        
        <div className="article-header">
          <span className="blog-tag" style={{ fontSize: '14px' }}>{activeArticle.tag}</span>
          <h1>{activeArticle.title}</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '20px' }}>{activeArticle.desc}</p>
        </div>

        <div className="article-body">
          {activeArticle.content}
        </div>
      </main>
    );
  }

  // Se nenhum artigo estiver selecionado, mostra a grade padrão
  return (
    <main className="container">
      <section style={{ textAlign: 'center', marginBottom: '64px' }}>
        <h1 style={{ fontSize: '56px', marginBottom: '20px', letterSpacing: '-1.5px' }}>
          Fique por <span style={{ color: 'var(--primary-color)' }}>dentro.</span>
        </h1>
      </section>

      <section className="blog-grid">
        {articlesData.map((article) => (
          <div key={article.id} className="blog-card" onClick={() => setActiveArticle(article)}>
            <div className="blog-img">{article.icon}</div>
            <div className="blog-content">
              <span className="blog-tag">{article.tag}</span>
              <h3 className="blog-title">{article.title}</h3>
              <p className="blog-desc">{article.desc}</p>
              <span className="blog-link">Ler artigo →</span>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}

// Estilos inline do header
const styles = {
  header: {
    borderBottom: '1px solid var(--border-color)',
    padding: '20px 0',
    backdropFilter: 'blur(10px)',
    position: 'fixed',
    top: 0,
    width: '100%',
    zIndex: 100,
    transition: 'background-color 0.3s ease',
  },
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: { cursor: 'pointer' },
  menu: { display: 'flex', gap: '32px' },
  link: {
    textDecoration: 'none',
    fontWeight: '500',
    fontSize: '15px',
    transition: 'all 0.2s',
    paddingBottom: '4px',
  },
  btn: {
    backgroundColor: 'var(--primary-color)',
    color: '#000',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '8px',
    fontWeight: '700',
    cursor: 'pointer',
    fontSize: '15px',
    transition: 'transform 0.2s, opacity 0.2s',
  },
  themeBtn: {
    background: 'transparent',
    border: '1px solid var(--border-color)',
    borderRadius: '50%',
    width: '40px',
    height: '40px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '20px',
    cursor: 'pointer',
    color: 'var(--text-main)',
    transition: 'background-color 0.2s',
  }
};

export default App;