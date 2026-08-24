# JobFinder 🔍

Buscador de vagas em português usando **React + Vite + Tailwind**.

A busca junta vagas da [Gupy](https://portal.gupy.io), dos boards [GitHub Brasil](https://github.com/backend-br/vagas), [Himalayas](https://himalayas.app/docs/remote-jobs-api), [Remotive](https://remotive.com/remote-jobs/api) e [Jobicy](https://jobicy.com) — sem chave. Google, LinkedIn, Indeed e Gupy também abrem a busca oficial numa nova aba.

## Stack

- **React 18** — biblioteca de UI
- **Vite** — bundler ultrarrápido
- **Tailwind CSS** — estilização utilitária
- **Gupy, GitHub BR, Himalayas, Remotive e Jobicy** — vagas públicas, sem autenticação

## Como usar

1. Informe o **cargo** (obrigatório).
2. Opcionalmente filtre por **cidade no Brasil**, **tipo** (CLT, PJ, Estágio, Freela, Híbrido, Remoto) e **nível** (Júnior, Pleno, Sênior, Especialista).
3. O app consulta as cinco fontes em paralelo, remove duplicatas e mostra só vagas em português.
4. Cada card aponta para o anúncio original. Abaixo da busca há atalhos para a mesma pesquisa no Google, LinkedIn, Indeed e Gupy.

Se uma fonte falhar, as outras continuam. Cidades brasileiras entram como filtro na Gupy/GitHub e como `country=BR` na Himalayas.

## Como rodar localmente

### 1. Clone o repositório
```bash
git clone https://github.com/rltelles/job-finder.git
cd job-finder
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Rode o projeto
```bash
npm run dev
```

Acesse: **http://localhost:5173**

Não precisa de chave de API. O Vite encaminha `/api/gupy`, `/api/github`, `/api/himalayas`, `/api/remotive` e `/api/jobicy`.

## Estrutura do projeto

```
job-finder/
├── src/
│   ├── components/
│   │   ├── SearchForm.jsx      # Formulário com filtros
│   │   ├── PlatformLinks.jsx   # Atalhos Google, LinkedIn, Indeed e Gupy
│   │   ├── JobCard.jsx         # Card de cada vaga
│   │   ├── ResultsGrid.jsx     # Lista de resultados
│   │   └── LoadingState.jsx    # Animação de loading
│   ├── hooks/
│   │   └── useJobSearch.js     # Estado da busca
│   ├── services/
│   │   ├── jobService.js       # Gupy, GitHub BR, Himalayas, Remotive e Jobicy
│   │   └── platformLinks.js    # URLs da busca oficial nas plataformas
│   ├── App.jsx
│   └── main.jsx
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## Fonte dos dados

| Fonte | O que entra no app |
| --- | --- |
| **Gupy** | Portal público de vagas brasileiras (presencial, híbrido e remoto) |
| **GitHub BR** | Issues abertas em `backend-br/vagas`, `frontendbr/vagas`, `react-brasil/vagas` e `qa-brasil/vagas` |
| **Himalayas** | Vagas remotas; cidades brasileiras viram `country=BR` |
| **Remotive** | Vagas remotas |
| **Jobicy** | Vagas remotas |

LinkedIn, Indeed e Google não têm API pública gratuita — o app abre a busca oficial dessas plataformas. A Gupy aparece nas duas frentes: resultados no app e atalho para o portal.

## Próximos passos

- [ ] Salvar vagas favoritas
- [ ] Histórico de buscas
- [ ] Filtro por salário
- [ ] Exportar vagas em CSV
- [ ] Autenticação de usuários

## Licença

MIT
