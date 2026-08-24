const TIPO_PARA_HIMALAYAS = {
  CLT: 'Full Time',
  PJ: 'Contractor',
  Freela: 'Contractor',
  Estágio: 'Intern',
}

const NIVEL_PARA_HIMALAYAS = {
  Júnior: 'Entry-level',
  Pleno: 'Mid-level',
  Sênior: 'Senior',
  Especialista: 'Senior,Manager',
}

const EMPREGO_PARA_TIPO = {
  'Full Time': 'CLT',
  'full_time': 'CLT',
  'Full-Time': 'CLT',
  'Part Time': 'CLT',
  'part_time': 'CLT',
  Contractor: 'PJ',
  contract: 'PJ',
  Temporary: 'Freela',
  freelance: 'Freela',
  Intern: 'Estágio',
  internship: 'Estágio',
  vacancy_type_effective: 'CLT',
  vacancy_type_internship: 'Estágio',
  vacancy_type_apprentice: 'Estágio',
  vacancy_type_trainee: 'Estágio',
  vacancy_type_freelancer: 'Freela',
  vacancy_type_temporary: 'Freela',
  vacancy_legal_entity: 'PJ',
  vacancy_type_outsource: 'PJ',
}

const SENIORITY_PARA_NIVEL = {
  'Entry-level': 'Júnior',
  'Entry-Level': 'Júnior',
  Entry: 'Júnior',
  'Mid-level': 'Pleno',
  Mid: 'Pleno',
  Senior: 'Sênior',
  Manager: 'Especialista',
  Director: 'Especialista',
  Executive: 'Especialista',
}

const CIDADES_BRASIL = [
  'são paulo', 'sao paulo', 'rio de janeiro', 'belo horizonte', 'brasília',
  'brasilia', 'curitiba', 'porto alegre', 'recife', 'salvador', 'fortaleza',
  'manaus', 'belém', 'belem', 'goiânia', 'goiania', 'campinas', 'florianópolis',
  'florianopolis', 'vitória', 'vitoria', 'niterói', 'niteroi',
]

function apiUrl(source, params) {
  const query = params.toString()
  if (import.meta.env.DEV) return `/api/${source}?${query}`
  return `/job-finder-github/proxy.php?source=${encodeURIComponent(source)}&${query}`
}

function resolveCountry(cidade) {
  if (!cidade) return null
  const normalized = cidade.trim().toLowerCase()
  if (['br', 'bra', 'brasil', 'brazil'].includes(normalized)) return 'BR'
  if (CIDADES_BRASIL.some((c) => normalized.includes(c))) return 'BR'
  if (/^[a-z]{2}$/i.test(normalized)) return normalized.toUpperCase()
  return cidade.trim()
}

function searchCountry(cidade) {
  return resolveCountry(cidade) || 'BR'
}

function fold(value) {
  return (value || '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
}

function matchesCidade(text, cidade) {
  if (!cidade) return true
  const loc = fold(cidade)
  if (['br', 'bra', 'brasil', 'brazil'].includes(loc)) return true
  return fold(text).includes(loc)
}

const GITHUB_REPOS = [
  'backend-br/vagas',
  'frontendbr/vagas',
  'react-brasil/vagas',
  'qa-brasil/vagas',
]

function isPortugueseJob(job) {
  const text = `${job.titulo} ${job.descricao} ${job.localizacao}`
  if (/[áàâãéêíóôõúçÁÀÂÃÉÊÍÓÔÕÚÇ]/.test(text)) return true

  const matches = text.match(/\b(desenvolvedor(?:a)?|engenheir[oa]|analista|requisitos?|experi[eê]ncia|benef[ií]cios?|estamos|procuramos|conhecimentos?|forma[cç][aã]o|sal[aá]rio|oportunidade|inscri[cç]\w*|atua[cç][aã]o|h[ií]brido|j[uú]nior|pleno|s[eê]nior|vaga|empresa|candidato|voc[eê]|clt|pj|est[aá]gio)\b/gi)
  return (matches?.length || 0) >= 2
}

function stripHtml(html) {
  return (html || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim()
}

function formatPublishedFromUnix(unixSeconds) {
  if (!unixSeconds) return 'Data não informada'
  return formatPublishedFromMs(unixSeconds * 1000)
}

function formatPublishedFromMs(ms) {
  if (!ms || Number.isNaN(ms)) return 'Data não informada'
  const diffMs = Date.now() - ms
  const hours = Math.floor(diffMs / 3_600_000)
  const days = Math.floor(diffMs / 86_400_000)

  if (diffMs < 0 || hours < 12) return 'hoje'
  if (hours < 24) return hours <= 1 ? 'há 1 hora' : `há ${hours} horas`
  if (days === 1) return 'há 1 dia'
  if (days < 7) return `há ${days} dias`
  const weeks = Math.floor(days / 7)
  if (weeks < 5) return weeks === 1 ? 'há 1 semana' : `há ${weeks} semanas`
  const months = Math.floor(days / 30)
  return months <= 1 ? 'há 1 mês' : `há ${months} meses`
}

function formatLocation(restrictions) {
  if (!restrictions?.length) return 'Remoto'
  if (restrictions.length === 1) return `Remoto · ${restrictions[0]}`
  if (restrictions.some((c) => /brazil|brasil/i.test(c))) return 'Remoto · Brasil'
  if (restrictions.length <= 3) return `Remoto · ${restrictions.join(', ')}`
  return `Remoto · ${restrictions.length} países`
}

function inferNivel(title, explicit) {
  if (explicit) {
    const mapped = SENIORITY_PARA_NIVEL[explicit] || SENIORITY_PARA_NIVEL[explicit.replace(/-level$/i, '')]
    if (mapped) return mapped
  }
  const text = (title || '').toLowerCase()
  if (/j[uú]nior|junior|entry/.test(text)) return 'Júnior'
  if (/pleno|mid-level|mid level/.test(text)) return 'Pleno'
  if (/s[eê]nior|senior/.test(text)) return 'Sênior'
  if (/especialista|staff|principal|lead/.test(text)) return 'Especialista'
  return 'Não especificado'
}

function mapTipo(raw) {
  if (!raw) return 'Não especificado'
  return EMPREGO_PARA_TIPO[raw] || raw
}

const TIPO_NO_TEXTO = {
  PJ: /\bpj\b|pessoa juridica|contractor|\bcontract\b/,
  CLT: /\bclt\b|efetiv|carteira assinada|full.?time/,
  Estágio: /estagio|\bintern\b|internship/,
  Freela: /freela|freelance/,
}

function jobText(job) {
  return fold(`${job.titulo} ${job.descricao} ${job.tipo} ${job.localizacao}`)
}

function matchesTipo(job, tipo) {
  if (!tipo) return true
  if (job.tipo === tipo) return true
  if (job.tipo && job.tipo !== 'Não especificado') return false
  return TIPO_NO_TEXTO[tipo]?.test(jobText(job)) || false
}

function isRemoteJob(job) {
  const loc = fold(job.localizacao)
  return loc.includes('remoto') || loc.includes('remote')
}

function isHybridJob(job) {
  const loc = fold(job.localizacao)
  return loc.includes('hibrido') || loc.includes('hybrid')
}

function matchesModelo(job, modelo) {
  if (!modelo) return true
  if (modelo === 'Remoto') return isRemoteJob(job)
  if (modelo === 'Híbrido') return isHybridJob(job)
  if (modelo === 'Presencial') return !isRemoteJob(job) && !isHybridJob(job)
  return true
}

function applyFilters(jobs, filters) {
  return jobs.filter((job) => (
    matchesTipo(job, filters.tipo) && matchesModelo(job, filters.modelo)
  ))
}

function skipRemoteBoards(modelo) {
  return modelo === 'Presencial' || modelo === 'Híbrido'
}

async function fetchSource(source, params) {
  const response = await fetch(apiUrl(source, params))

  if (response.status === 429) {
    throw new Error('Muitas buscas no momento. Tente novamente em instantes.')
  }
  if (!response.ok) {
    throw new Error(`Fonte ${source} indisponível`)
  }
  return response.json()
}

function mapHimalayasJob(job) {
  return {
    id: `himalayas-${job.guid || job.applicationLink || job.title}`,
    titulo: job.title,
    empresa: job.companyName || 'Empresa não informada',
    localizacao: formatLocation(job.locationRestrictions),
    tipo: mapTipo(job.employmentType),
    nivel: inferNivel(job.title, job.seniority?.[0]),
    descricao: job.excerpt || stripHtml(job.description) || 'Descrição não informada.',
    habilidades: (job.categories || []).map((c) => c.replace(/-/g, ' ')).slice(0, 6),
    publicado: formatPublishedFromUnix(job.pubDate),
    url: job.applicationLink || job.guid,
    fonte: 'Himalayas',
  }
}

function mapRemotiveJob(job) {
  return {
    id: `remotive-${job.id || job.url}`,
    titulo: job.title,
    empresa: job.company_name || 'Empresa não informada',
    localizacao: job.candidate_required_location
      ? `Remoto · ${job.candidate_required_location}`
      : 'Remoto',
    tipo: mapTipo(job.job_type),
    nivel: inferNivel(job.title),
    descricao: stripHtml(job.description).slice(0, 280) || 'Descrição não informada.',
    habilidades: (job.tags || []).slice(0, 6),
    publicado: formatPublishedFromMs(Date.parse(job.publication_date)),
    url: job.url,
    fonte: 'Remotive',
  }
}

function mapJobicyJob(job) {
  const tipo = Array.isArray(job.jobType) ? job.jobType[0] : job.jobType
  return {
    id: `jobicy-${job.id || job.url}`,
    titulo: job.jobTitle,
    empresa: job.companyName || 'Empresa não informada',
    localizacao: job.jobGeo ? `Remoto · ${job.jobGeo}` : 'Remoto',
    tipo: mapTipo(tipo),
    nivel: inferNivel(job.jobTitle, job.jobLevel),
    descricao: stripHtml(job.jobExcerpt || job.jobDescription) || 'Descrição não informada.',
    habilidades: (job.jobIndustry || []).slice(0, 6),
    publicado: formatPublishedFromMs(Date.parse(job.pubDate)),
    url: job.url,
    fonte: 'Jobicy',
  }
}

async function searchHimalayas(filters) {
  const params = new URLSearchParams()
  if (filters.cargo) params.set('q', filters.cargo)
  params.set('country', searchCountry(filters.cidade))
  params.set('exclude_worldwide', 'true')

  const employmentType = TIPO_PARA_HIMALAYAS[filters.tipo]
  if (employmentType) params.set('employment_type', employmentType)

  const seniority = NIVEL_PARA_HIMALAYAS[filters.nivel]
  if (seniority) params.set('seniority', seniority)

  params.set('sort', 'recent')

  const page2 = new URLSearchParams(params)
  page2.set('page', '2')

  const pages = await Promise.allSettled([
    fetchSource('himalayas', params),
    fetchSource('himalayas', page2),
  ])

  return pages.flatMap((result) => (
    result.status === 'fulfilled' ? (result.value.jobs || []).map(mapHimalayasJob) : []
  ))
}

async function searchRemotive(filters) {
  const params = new URLSearchParams()
  if (filters.cargo) params.set('search', filters.cargo)
  params.set('limit', '50')

  const data = await fetchSource('remotive', params)
  return (data.jobs || []).map(mapRemotiveJob)
}

function mapGupyJob(job) {
  const place = [job.city, job.state].filter(Boolean).join(', ')
  let localizacao = place || 'Brasil'
  if (job.isRemoteWork || job.workplaceType === 'remote') localizacao = 'Remoto'
  else if (job.workplaceType === 'hybrid') localizacao = place ? `Híbrido · ${place}` : 'Híbrido'

  return {
    id: `gupy-${job.id}`,
    titulo: job.name,
    empresa: job.careerPageName || 'Empresa não informada',
    localizacao,
    tipo: mapTipo(job.type),
    nivel: inferNivel(job.name),
    descricao: stripHtml(job.description).slice(0, 280) || 'Descrição não informada.',
    habilidades: [],
    publicado: formatPublishedFromMs(Date.parse(job.publishedDate)),
    url: job.jobUrl,
    fonte: 'Gupy',
  }
}

function parseGithubTitle(title) {
  const raw = title || 'Vaga'
  const companyMatch = raw.match(/\bna\s+(.+)$/i)
  const empresa = companyMatch ? companyMatch[1].trim() : 'Comunidade GitHub'
  const titulo = raw.replace(/^\[[^\]]+\]\s*/, '').replace(/\s+na\s+.+$/i, '').trim() || raw
  return { titulo, empresa }
}

function mapGithubJob(issue) {
  const { titulo, empresa } = parseGithubTitle(issue.title)
  const labels = (issue.labels || []).map((label) => (label.name || '').toLowerCase())
  const joined = labels.join(' ')

  let tipo = 'Não especificado'
  if (/clt/.test(joined)) tipo = 'CLT'
  else if (/\bpj\b/.test(joined)) tipo = 'PJ'
  else if (/est[aá]gio|intern/.test(joined)) tipo = 'Estágio'
  else if (/freela|freelance/.test(joined)) tipo = 'Freela'

  let localizacao = 'Brasil'
  if (/remoto|remote/.test(joined) || /\[remoto\]/i.test(issue.title || '')) localizacao = 'Remoto'
  else if (/h[ií]brido|hybrid/.test(joined)) localizacao = 'Híbrido'

  return {
    id: `github-${issue.id}`,
    titulo,
    empresa,
    localizacao,
    tipo,
    nivel: inferNivel(`${issue.title} ${joined}`),
    descricao: stripHtml(issue.body).slice(0, 280) || 'Vaga divulgada na comunidade GitHub Brasil.',
    habilidades: labels.map((label) => label.replace(/^[^\wÀ-ÿ]+/, '')).filter(Boolean).slice(0, 6),
    publicado: formatPublishedFromMs(Date.parse(issue.created_at)),
    url: issue.html_url,
    fonte: 'GitHub BR',
  }
}

async function searchGupy(filters) {
  const params = new URLSearchParams()
  if (filters.cargo) params.set('jobName', filters.cargo)
  params.set('limit', '30')
  params.set('offset', '0')
  if (filters.modelo === 'Remoto') params.set('workplaceType', 'remote')
  if (filters.modelo === 'Híbrido') params.set('workplaceType', 'hybrid')

  const data = await fetchSource('gupy', params)
  return (data.data || [])
    .map(mapGupyJob)
    .filter((job) => matchesCidade(`${job.localizacao} ${job.titulo}`, filters.cidade))
}

async function searchGithub(filters) {
  const query = [
    filters.cargo,
    filters.tipo,
    filters.modelo,
    'is:open',
    'is:issue',
    ...GITHUB_REPOS.map((repo) => `repo:${repo}`),
  ].filter(Boolean).join(' ')

  const params = new URLSearchParams()
  params.set('q', query)
  params.set('per_page', '20')
  params.set('sort', 'updated')

  const data = await fetchSource('github', params)
  return (data.items || [])
    .map(mapGithubJob)
    .filter((job) => matchesCidade(`${job.localizacao} ${job.titulo} ${job.descricao}`, filters.cidade))
}

async function searchJobicy(filters) {
  const params = new URLSearchParams()
  params.set('count', '50')
  if (filters.cargo) params.set('tag', filters.cargo.split(/\s+/).slice(0, 2).join(' '))
  params.set('geo', searchCountry(filters.cidade) === 'BR' ? 'Brazil' : filters.cidade)

  const data = await fetchSource('jobicy', params)
  return (data.jobs || []).map(mapJobicyJob)
}

function dedupeJobs(jobs) {
  const seen = new Set()
  return jobs.filter((job) => {
    const key = `${job.titulo}|${job.empresa}`.toLowerCase().trim()
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

export async function searchJobs(filters) {
  const { cargo, cidade, tipo, modelo, nivel } = filters
  const skipBoards = skipRemoteBoards(modelo)

  const settled = await Promise.allSettled([
    searchGupy(filters),
    searchGithub(filters),
    skipBoards ? Promise.resolve([]) : searchHimalayas(filters),
    skipBoards ? Promise.resolve([]) : searchRemotive(filters),
    skipBoards ? Promise.resolve([]) : searchJobicy(filters),
  ])

  const vagas = applyFilters(
    dedupeJobs(
      settled.flatMap((result) => (result.status === 'fulfilled' ? result.value : [])),
    ).filter(isPortugueseJob),
    filters,
  )

  if (vagas.length === 0 && settled.every((result) => result.status === 'rejected')) {
    throw new Error('Não foi possível buscar vagas agora.')
  }

  const fontes = [...new Set(vagas.map((vaga) => vaga.fonte))]
  const local = cidade ? ` em ${cidade}` : ''
  const extras = [tipo, modelo, nivel].filter(Boolean)
  const extraLabel = extras.length ? ` · ${extras.join(' · ')}` : ''

  let resumo
  if (vagas.length === 0) {
    resumo = `Nenhuma vaga em português encontrada para "${cargo}"${local}${extraLabel}. Tente outro cargo ou busque no Google, LinkedIn, Indeed ou Gupy.`
  } else {
    resumo = `${vagas.length} vagas em português de "${cargo}"${local}${extraLabel}. Fontes: ${fontes.join(', ')}.`
  }

  return { vagas, total: vagas.length, resumo, fontes }
}
