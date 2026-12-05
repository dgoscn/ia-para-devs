/* ============================================================
   IA para Devs - FIAP PosTech (academic simulation)
   Vanilla JS single-page app with a hash-based router.
   No build step and no framework, so it runs on GitHub Pages as-is.

   Routes:
     #/           -> Home
     #/conteudo   -> Course content (5 phases, tools, coordinators)
     #/matricula  -> Enrollment, pricing and FAQ
   ============================================================ */

"use strict";

/* ----------------------------------------------------------------
   DATA
   Factual course info used to keep the simulation realistic.
---------------------------------------------------------------- */
const COURSE = {
  name: "IA para Devs",
  subtitle: "Engenharia de Software com IA",
  duration: "360 horas",
  months: "10 meses",
  format: "100% online e hands-on",
  partner: "FIAP + Alura",
};

const AUDIENCE = [
  { ic: "⚙️", t: "Devs e engenheiros de software", d: "Quem já programa e quer criar, integrar e operar produtos baseados em IA." },
  { ic: "🚀", t: "Profissionais de tech em transição", d: "Quem quer migrar para engenharia de IA aplicada e LLMs em produção." },
  { ic: "🧩", t: "Times de produto e dados", d: "Quem precisa levar modelos do notebook para aplicações reais e escaláveis." },
];

const PREP = [
  { ic: "🤖", t: "Construir aplicações com LLMs", d: "APIs, RAG, agentes e workflows multiagente do protótipo à produção." },
  { ic: "📦", t: "Operar IA em produção", d: "MLOps e LLMOps com observabilidade, governança e segurança." },
  { ic: "🔌", t: "Integrar sistemas inteligentes", d: "MCP, tool calling e document AI com modelos multimodais." },
  { ic: "🛡️", t: "Garantir qualidade e conformidade", d: "LGPD, OWASP Top 10 para LLMs e avaliação de modelos." },
];

const TOOLS = [
  "Python", "scikit-learn", "PyTorch", "FastAPI", "Docker", "MLflow", "DVC",
  "Hugging Face", "Transformers", "Ollama", "vLLM", "LangGraph", "RAG",
  "LoRA", "MCP", "Ragas", "DeepEval", "Langfuse",
];

const PHASES = [
  {
    n: 1, ach: "Achievement 1 · Discover", months: "Meses 1 e 2",
    title: "Fundamentos de IA, Machine Learning e MLOps",
    topics: ["Ambiente Python", "scikit-learn", "APIs de LLM", "Deep learning com PyTorch", "MLflow e DVC", "FastAPI e Docker", "Visão computacional"],
  },
  {
    n: 2, ach: "Achievement 2 · Build", months: "Meses 3 e 4",
    title: "IA Generativa, LLMs e Aplicações",
    topics: ["NLP", "Transformers", "Hugging Face", "IA multimodal", "Ollama e vLLM", "GPUs", "Model serving"],
  },
  {
    n: 3, ach: "Achievement 3 · Deploy", months: "Meses 5 e 6",
    title: "Prompt Engineering, RAG, Agentes e Workflows",
    topics: ["Prompt e context engineering", "RAG", "Fine-tuning com LoRA", "Agentes de IA", "LangGraph", "Sistemas multiagente"],
  },
  {
    n: 4, ach: "Achievement 4 · Scale", months: "Meses 7 e 8",
    title: "Integração e Qualidade de Sistemas de IA",
    topics: ["MCP", "Tool calling", "Document AI com OCR", "Modelos multimodais", "Avaliação com Ragas", "DeepEval"],
  },
  {
    n: 5, ach: "Achievement 5 · Go Live", months: "Meses 9 e 10",
    title: "IA em Produção: LLMOps, Governança e Segurança",
    topics: ["LGPD", "OWASP Top 10 para LLMs", "Frameworks de governança", "Observabilidade com Langfuse", "Detecção de anomalias", "Projeto final de produto de IA"],
  },
];

const PRICING = [
  { plan: "18x", std: "R$ 780,00", ben: "R$ 624,00" },
  { plan: "12x", std: "R$ 1.170,00", ben: "R$ 936,00" },
  { plan: "10x", std: "R$ 1.400,00", ben: "R$ 1.120,00" },
  { plan: "À vista", std: "R$ 13.650,00", ben: "R$ 10.920,00" },
];

const BENEFITS = [
  { ic: "🎓", t: "Certificado FIAP", d: "Diploma de pós lato sensu mais cinco microcertificações por fase." },
  { ic: "🏢", t: "Tech challenges reais", d: "Desafios com empresas parceiras como Oracle, Natura e Itaú." },
  { ic: "✈️", t: "Imersões internacionais", d: "Experiências em Boston, Lisboa, Coimbra e Porto." },
  { ic: "💬", t: "Comunidade tech", d: "Acesso a Discord, ecossistema de alunos e empresas parceiras." },
  { ic: "⏱️", t: "No seu ritmo", d: "Sem aulas ao vivo obrigatórias e sem exigência de TCC." },
  { ic: "🧪", t: "Curadoria Alura", d: "Trilhas da Alura nas duas primeiras fases do curso." },
];

const FAQ = [
  { q: "O curso é reconhecido?", a: "Sim. É uma pós-graduação lato sensu com certificado emitido pela FIAP, feita em parceria com a Alura." },
  { q: "Preciso fazer TCC?", a: "Não há exigência de TCC. A entrega final é um projeto de produto de IA construído ao longo da última fase." },
  { q: "As aulas são ao vivo?", a: "O conteúdo é 100% online e assíncrono na plataforma FIAP On. Encontros ao vivo são opcionais." },
  { q: "Qual é o pré-requisito?", a: "Graduação concluída no Brasil, seja tecnólogo, bacharelado ou licenciatura." },
  { q: "Quais documentos preciso enviar?", a: "RG, CPF, comprovante de residência, histórico e diploma. A entrega pode ser feita antes do início das aulas." },
];

/* ----------------------------------------------------------------
   SHARED COMPONENTS
---------------------------------------------------------------- */
function ribbon() {
  return `<div class="ribbon">Projeto acadêmico de front-end · <b>simulação</b> da landing do curso para estudo, sem vínculo oficial</div>`;
}

function nav(active) {
  const link = (href, label, key) =>
    `<a href="${href}" class="${active === key ? "active" : ""}">${label}</a>`;
  return `
  <header class="nav">
    <div class="container">
      <a href="#/" class="brand"><span class="mark">FIAP</span> <span>PosTech</span></a>
      <nav class="nav-links">
        ${link("#/", "Home", "home")}
        ${link("#/conteudo", "Conteúdo", "conteudo")}
        ${link("#/matricula", "Investimento", "matricula")}
      </nav>
      <div class="nav-actions">
        <a href="#/portal" class="btn btn-ghost nav-login ${active === "aluno" ? "active" : ""}">Entrar</a>
        <a href="#/matricula" class="btn btn-primary nav-cta">Inscreva-se</a>
      </div>
    </div>
  </header>`;
}

function footer() {
  return `
  <footer class="footer">
    <div class="container">
      <div class="top">
        <a href="#/" class="brand"><span class="mark">FIAP</span> <span>PosTech</span></a>
        <div class="links">
          <a href="#/">Home</a>
          <a href="#/conteudo">Conteúdo</a>
          <a href="#/matricula">Investimento</a>
          <a href="#/matricula">Inscreva-se</a>
        </div>
      </div>
      <div class="disclaimer">
        <b>Aviso.</b> Esta página é uma recriação acadêmica feita por um estudante para fins de estudo de desenvolvimento front-end.
        Não é o site oficial, não possui vínculo com a instituição e nenhum dado digitado aqui é enviado, cobrado ou armazenado.
        O curso oficial está em postech.fiap.com.br.
      </div>
    </div>
  </footer>`;
}

function page(active, body) {
  return ribbon() + nav(active) + `<main>${body}</main>` + footer();
}

/* ----------------------------------------------------------------
   VIEWS
---------------------------------------------------------------- */
function homeView() {
  const audience = AUDIENCE.map(a => `
    <div class="card">
      <div class="ic">${a.ic}</div>
      <h3>${a.t}</h3>
      <p>${a.d}</p>
    </div>`).join("");

  const prep = PREP.map(p => `
    <div class="card">
      <div class="ic">${p.ic}</div>
      <h3>${p.t}</h3>
      <p>${p.d}</p>
    </div>`).join("");

  const body = `
  <section class="hero">
    <div class="container">
      <div class="hero-grid">
        <div>
          <div class="eyebrow">Pós Tech · ${COURSE.partner}</div>
          <h1>Crie software com <span class="hl">Inteligência Artificial</span></h1>
          <p class="lead">${COURSE.subtitle}. Aprenda a construir, integrar e operar produtos de IA, do primeiro modelo até LLMs rodando em produção.</p>
          <div class="hero-actions">
            <a href="#/matricula" class="btn btn-primary btn-lg">Quero me inscrever</a>
            <a href="#/conteudo" class="btn btn-ghost btn-lg">Ver o conteúdo</a>
          </div>
          <div class="hero-badges">
            <span class="pill">🕒 <b>${COURSE.duration}</b></span>
            <span class="pill">📅 <b>${COURSE.months}</b></span>
            <span class="pill">💻 <b>${COURSE.format}</b></span>
          </div>
        </div>
        <div class="hero-card">
          <div class="row"><span class="k">Modalidade</span><span class="v">Online</span></div>
          <div class="row"><span class="k">Carga horária</span><span class="v">360h</span></div>
          <div class="row"><span class="k">Duração</span><span class="v">10 meses</span></div>
          <div class="row"><span class="k">Fases + microcerts</span><span class="v">5</span></div>
          <div class="row"><span class="k">A partir de</span><span class="v big">R$ 624/mês</span></div>
        </div>
      </div>
    </div>
  </section>

  <section class="alt">
    <div class="container">
      <div class="stats">
        <div class="stat"><div class="n">360h</div><div class="l">de conteúdo prático</div></div>
        <div class="stat"><div class="n">5</div><div class="l">fases com microcertificação</div></div>
        <div class="stat"><div class="n">18+</div><div class="l">ferramentas e frameworks</div></div>
        <div class="stat"><div class="n">100%</div><div class="l">online e no seu ritmo</div></div>
      </div>
    </div>
  </section>

  <section>
    <div class="container">
      <div class="center">
        <div class="eyebrow">Para quem é</div>
        <h2 class="section-title">Feito para quem já programa</h2>
        <p class="section-lead">Um programa hands-on para devs que querem dominar engenharia de software com IA.</p>
      </div>
      <div class="grid grid-3" style="margin-top:40px">${audience}</div>
    </div>
  </section>

  <section class="alt">
    <div class="container">
      <div class="center">
        <div class="eyebrow">Você vai se preparar para</div>
        <h2 class="section-title">Da ideia ao produto em produção</h2>
      </div>
      <div class="grid grid-4" style="margin-top:40px">${prep}</div>
    </div>
  </section>

  <section>
    <div class="container">
      <div class="cta-band">
        <h2>Você + Tech, seu futuro + intensive</h2>
        <p>Garanta sua vaga na próxima turma e invista na sua evolução como engenheiro de IA.</p>
        <a href="#/matricula" class="btn btn-primary btn-lg">Ver planos e inscrição</a>
      </div>
    </div>
  </section>`;
  return page("home", body);
}

function conteudoView() {
  const phases = PHASES.map(ph => `
    <div class="phase" data-phase="${ph.n}">
      <div class="phase-head">
        <div class="phase-num">${ph.n}</div>
        <div class="meta">
          <div class="months">${ph.months}</div>
          <h3>${ph.title}</h3>
        </div>
        <div class="chev">⌄</div>
      </div>
      <div class="phase-body">
        <div class="inner">
          <span class="ach">${ph.ach}</span>
          <ul>${ph.topics.map(t => `<li>${t}</li>`).join("")}</ul>
        </div>
      </div>
    </div>`).join("");

  const tools = TOOLS.map(t => `<span class="tag">${t}</span>`).join("");

  const body = `
  <section>
    <div class="container">
      <div class="center">
        <div class="eyebrow">Conteúdo do curso</div>
        <h2 class="section-title">5 fases, do fundamento à produção</h2>
        <p class="section-lead">Cada fase termina com uma microcertificação. Clique em cada fase para ver os temas.</p>
      </div>
      <div style="margin-top:44px">${phases}</div>
    </div>
  </section>

  <section class="alt">
    <div class="container">
      <div class="center">
        <div class="eyebrow">Tecnologia e ferramentas</div>
        <h2 class="section-title">Stack que você vai dominar</h2>
      </div>
      <div class="tags" style="margin-top:36px; justify-content:center">${tools}</div>
    </div>
  </section>

  <section>
    <div class="container">
      <div class="cta-band">
        <h2>Pronto para começar?</h2>
        <p>Veja os planos de investimento e garanta sua vaga na próxima turma.</p>
        <a href="#/matricula" class="btn btn-primary btn-lg">Quero me inscrever</a>
      </div>
    </div>
  </section>`;
  return page("conteudo", body);
}

function matriculaView() {
  const rows = PRICING.map(p => `
    <tr>
      <td class="plan">${p.plan}</td>
      <td class="std">${p.std}</td>
      <td class="ben">${p.ben}</td>
    </tr>`).join("");

  const benefits = BENEFITS.map(b => `
    <div class="card">
      <div class="ic">${b.ic}</div>
      <h3>${b.t}</h3>
      <p>${b.d}</p>
    </div>`).join("");

  const faq = FAQ.map(f => `
    <div class="faq-item">
      <div class="faq-q">${f.q} <span class="chev">+</span></div>
      <div class="faq-a"><p>${f.a}</p></div>
    </div>`).join("");

  const body = `
  <section>
    <div class="container">
      <div class="center">
        <div class="eyebrow">Investimento</div>
        <h2 class="section-title">Escolha como investir na sua evolução</h2>
        <p class="section-lead">Valores de referência. Alunos e ex-alunos FIAP e Alura têm benefício de 20%.</p>
      </div>
      <div class="grid grid-2" style="margin-top:44px; align-items:start">
        <div>
          <table class="price-table">
            <thead><tr><th>Plano</th><th>Valor padrão</th><th>Com benefício</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
          <p class="price-note">Descontos não cumulativos. O plano de 18x é reajustado por IPCA a partir da 13ª parcela. Benefício válido para matrículas da turma de março.</p>
        </div>

        <div class="form-card">
          <h3 style="margin-bottom:6px">Faça sua inscrição</h3>
          <p style="color:var(--muted); font-size:.9rem; margin-bottom:22px">Preencha e dê o primeiro passo na sua formação em IA.</p>
          <form id="enroll">
            <div class="field">
              <label for="nome">Nome completo</label>
              <input id="nome" type="text" placeholder="Seu nome" required />
            </div>
            <div class="form-row">
              <div class="field">
                <label for="email">E-mail</label>
                <input id="email" type="email" placeholder="voce@email.com" required />
              </div>
              <div class="field">
                <label for="tel">Telefone</label>
                <input id="tel" type="tel" placeholder="(11) 90000-0000" required />
              </div>
            </div>
            <div class="field">
              <label for="plano">Plano de interesse</label>
              <select id="plano">
                <option>18x de R$ 624,00</option>
                <option>12x de R$ 936,00</option>
                <option>10x de R$ 1.120,00</option>
                <option>À vista</option>
              </select>
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%">Enviar inscrição</button>
            <div class="form-ok" id="enroll-ok">
              Inscrição simulada recebida. Este é um projeto acadêmico, então nenhum dado foi enviado ou armazenado.
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>

  <section class="alt">
    <div class="container">
      <div class="center">
        <div class="eyebrow">Invista na sua evolução</div>
        <h2 class="section-title">O que está incluso</h2>
      </div>
      <div class="grid grid-3" style="margin-top:40px">${benefits}</div>
    </div>
  </section>

  <section>
    <div class="container" style="max-width:780px">
      <div class="center">
        <div class="eyebrow">Perguntas frequentes</div>
        <h2 class="section-title">Ainda com dúvidas?</h2>
      </div>
      <div style="margin-top:36px">${faq}</div>
    </div>
  </section>`;
  return page("matricula", body);
}

/* ----------------------------------------------------------------
   STUDENT AREA (demo)
   Fake login plus the curriculum grid behind it. The login is a
   front-end demo only: credentials are checked in the browser and
   nothing is sent or stored on a server.
---------------------------------------------------------------- */
const DEMO_USER = "diego.amaral@fiap.com.br";
const DEMO_PASS = "fiap2026";
const AUTH_KEY = "fiap_demo_auth";

const STUDENT = {
  nome: "Diego Amaral",
  rm: "RM358921",
  curso: "PosTech IA para Devs",
  periodo: "Dezembro de 2026",
};

const GRADE = {
  "1": {
    label: "1º Semestre",
    disc: [
      { fase: "Fase 1", nome: "Fundamentos de IA, ML e MLOps", ch: "72h", status: "Concluída", nota: "9.2" },
      { fase: "Fase 2", nome: "IA Generativa, LLMs e Aplicações", ch: "72h", status: "Concluída", nota: "8.8" },
      { fase: "Fase 3", nome: "Prompt Engineering, RAG, Agentes e Workflows", ch: "72h", status: "Concluída", nota: "9.5" },
    ],
  },
  "2": {
    label: "2º Semestre",
    disc: [
      { fase: "Fase 4", nome: "Integração e Qualidade de Sistemas de IA", ch: "72h", status: "Em andamento", nota: "-" },
      { fase: "Fase 5", nome: "IA em Produção: LLMOps, Governança e Segurança", ch: "72h", status: "A cursar", nota: "-" },
    ],
  },
};

function isAuth() {
  try { return sessionStorage.getItem(AUTH_KEY) === "1"; }
  catch (e) { return window.__auth === true; }
}
function setAuth(v) {
  try { v ? sessionStorage.setItem(AUTH_KEY, "1") : sessionStorage.removeItem(AUTH_KEY); }
  catch (e) { window.__auth = v; }
}
function statusClass(s) {
  if (s.indexOf("Conclu") === 0) return "ok";
  if (s.indexOf("Em") === 0) return "now";
  return "todo";
}

function loginView() {
  const body = `
  <section class="login-wrap">
    <div class="login-card">
      <div class="brand" style="justify-content:center;margin-bottom:14px"><span class="mark">FIAP</span> <span>PosTech</span></div>
      <h2 style="text-align:center">Portal do Aluno</h2>
      <p style="text-align:center;color:var(--muted);font-size:.92rem;margin:6px 0 24px">Acesse sua grade e seu progresso no curso</p>
      <form id="login-form">
        <div class="field">
          <label for="login-user">E-mail</label>
          <input id="login-user" type="email" placeholder="diego.amaral@fiap.com.br" required />
        </div>
        <div class="field">
          <label for="login-pass">Senha</label>
          <input id="login-pass" type="password" placeholder="••••••••" required />
        </div>
        <button type="submit" class="btn btn-primary" style="width:100%">Entrar</button>
        <div class="form-err" id="login-err">E-mail ou senha incorretos.</div>
      </form>
      <div class="login-hint">
        Acesso de demonstração<br />
        E-mail <b>diego.amaral@fiap.com.br</b> &nbsp;·&nbsp; Senha <b>fiap2026</b>
      </div>
    </div>
  </section>`;
  return ribbon() + nav("aluno") + `<main>${body}</main>` + footer();
}

function portalView() {
  const tabs = ["1", "2"].map(k => {
    const active = k === "2" ? "active" : "";
    return `<button class="sem-tab ${active}" data-sem="${k}">${GRADE[k].label}</button>`;
  }).join("");

  const panels = ["1", "2"].map(k => {
    const g = GRADE[k];
    const show = k === "2" ? "" : "display:none";
    const rows = g.disc.map(d => `
      <div class="grade-row">
        <div class="gr-fase">${d.fase}</div>
        <div class="gr-nome">${d.nome}</div>
        <div class="gr-ch">${d.ch}</div>
        <div class="gr-status"><span class="badge badge-${statusClass(d.status)}">${d.status}</span></div>
        <div class="gr-nota">${d.nota}</div>
      </div>`).join("");
    return `<div data-sempanel="${k}" style="${show}">
      <div class="grade-head">
        <div>Fase</div><div>Disciplina</div><div>Carga</div><div>Situação</div><div>Nota</div>
      </div>
      ${rows}
    </div>`;
  }).join("");

  return ribbon() + `
  <header class="portal-top">
    <div class="container">
      <div class="brand"><span class="mark">FIAP</span> <span>Portal do Aluno</span></div>
      <div class="portal-user">
        <span>${STUDENT.nome} · ${STUDENT.rm}</span>
        <a href="#" id="logout" class="btn btn-ghost">Sair</a>
      </div>
    </div>
  </header>
  <main>
    <section>
      <div class="container">
        <div class="portal-hello">Olá, ${STUDENT.nome.split(" ")[0]}</div>
        <div class="portal-sub">${STUDENT.curso} &nbsp;·&nbsp; ${STUDENT.periodo}</div>

        <div class="progress-card">
          <div>
            <div class="pc-label">Progresso do curso</div>
            <div class="pc-sub">3 de 5 fases concluídas</div>
          </div>
          <div class="pc-bar"><span style="width:60%"></span></div>
          <div class="pc-pct">60%</div>
        </div>

        <h2 style="font-family:Poppins,sans-serif;font-weight:700;font-size:1.4rem;margin-bottom:4px">Grade curricular</h2>
        <p class="portal-sub">Você está no 2º semestre. A Fase 4 está em andamento.</p>

        <div class="sem-tabs">${tabs}</div>
        ${panels}
      </div>
    </section>
  </main>` + footer();
}

/* ----------------------------------------------------------------
   ROUTER
   Maps the URL hash to a view. Defaults to Home for unknown hashes.
   #/portal is guarded: without the demo login it redirects to #/login.
---------------------------------------------------------------- */
const ROUTES = {
  "#/": homeView,
  "#/conteudo": conteudoView,
  "#/matricula": matriculaView,
  "#/login": loginView,
  "#/portal": portalView,
};

function render() {
  let hash = location.hash || "#/";
  // Route guard: the portal needs the demo login, and a logged-in
  // user visiting the login screen is sent straight to the portal.
  if (hash === "#/portal" && !isAuth()) { location.hash = "#/login"; return; }
  if (hash === "#/login" && isAuth()) { location.hash = "#/portal"; return; }
  const view = ROUTES[hash] || homeView;
  document.getElementById("app").innerHTML = view();
  window.scrollTo(0, 0);
  attachHandlers();
}

/* ----------------------------------------------------------------
   INTERACTIONS
   Re-bound after every render because the DOM is rebuilt each route.
---------------------------------------------------------------- */
function attachHandlers() {
  // Curriculum phases: expand and collapse
  document.querySelectorAll(".phase-head").forEach(head => {
    head.addEventListener("click", () => head.parentElement.classList.toggle("open"));
  });

  // FAQ accordion
  document.querySelectorAll(".faq-q").forEach(q => {
    q.addEventListener("click", () => q.parentElement.classList.toggle("open"));
  });

  // Enrollment form: demo only, nothing is sent or stored
  const form = document.getElementById("enroll");
  if (form) {
    form.addEventListener("submit", e => {
      e.preventDefault();
      document.getElementById("enroll-ok").classList.add("show");
      form.querySelector("button[type=submit]").textContent = "Inscrição enviada ✓";
    });
  }

  // Login: demo credentials checked in the browser
  const loginForm = document.getElementById("login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", e => {
      e.preventDefault();
      const u = document.getElementById("login-user").value.trim().toLowerCase();
      const p = document.getElementById("login-pass").value;
      if (u === DEMO_USER && p === DEMO_PASS) {
        setAuth(true);
        location.hash = "#/portal";
      } else {
        document.getElementById("login-err").classList.add("show");
      }
    });
  }

  // Logout
  const out = document.getElementById("logout");
  if (out) {
    out.addEventListener("click", e => {
      e.preventDefault();
      setAuth(false);
      location.hash = "#/";
    });
  }

  // Semester tabs in the portal grid
  const semTabs = document.querySelectorAll(".sem-tab");
  if (semTabs.length) {
    semTabs.forEach(btn => {
      btn.addEventListener("click", () => {
        semTabs.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        const sem = btn.getAttribute("data-sem");
        document.querySelectorAll("[data-sempanel]").forEach(p => {
          p.style.display = p.getAttribute("data-sempanel") === sem ? "" : "none";
        });
      });
    });
  }
}

window.addEventListener("hashchange", render);
window.addEventListener("DOMContentLoaded", render);
