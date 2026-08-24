const MODELO_PARA_LINKEDIN = {
  Presencial: '1',
  Remoto: '2',
  Híbrido: '3',
}

const CONTRATO_PARA_LINKEDIN = {
  CLT: 'F',
  PJ: 'C',
  Freela: 'C,T',
  Estágio: 'I',
}

const NIVEL_PARA_LINKEDIN = {
  Estágio: '1',
  Júnior: '2',
  Pleno: '3,4',
  Sênior: '4',
  Especialista: '5',
}

function queryLabel({ cargo, cidade, tipo, modelo }) {
  const parts = [cargo]
  if (cidade) parts.push(cidade)
  else parts.push('Brasil')
  if (tipo) parts.push(tipo)
  if (modelo === 'Remoto') parts.push('remoto')
  else if (modelo === 'Híbrido') parts.push('híbrido')
  else if (modelo === 'Presencial') parts.push('presencial')
  return parts.filter(Boolean).join(' ')
}

export function buildLinkedInSearchUrl({ cargo, cidade, tipo, modelo, nivel }) {
  const params = new URLSearchParams()
  if (cargo) params.set('keywords', cargo)
  params.set('location', cidade || 'Brasil')

  const workplace = MODELO_PARA_LINKEDIN[modelo]
  if (workplace) params.set('f_WT', workplace)

  const jobType = CONTRATO_PARA_LINKEDIN[tipo]
  if (jobType) params.set('f_JT', jobType)

  const experience = NIVEL_PARA_LINKEDIN[nivel]
  if (experience) params.set('f_E', experience)

  if (!cidade) params.set('geoId', '106057199')

  return `https://www.linkedin.com/jobs/search/?${params.toString()}`
}

export function buildGoogleJobsUrl(filters) {
  const params = new URLSearchParams({
    q: `vagas ${queryLabel(filters)}`,
    udm: '8',
    hl: 'pt-BR',
    lr: 'lang_pt',
    cr: 'countryBR',
  })
  return `https://www.google.com/search?${params.toString()}`
}

export function buildIndeedUrl({ cargo, cidade, tipo, modelo }) {
  const terms = [cargo, tipo, modelo === 'Remoto' ? 'remoto' : modelo].filter(Boolean)
  const params = new URLSearchParams()
  params.set('q', terms.join(' '))
  params.set('l', cidade || 'Brasil')
  if (modelo === 'Remoto') params.set('remotejob', '032b3046-06a3-4876-8dfd-4748e5a13257')
  return `https://br.indeed.com/jobs?${params.toString()}`
}

export function buildGupyUrl({ cargo }) {
  return `https://portal.gupy.io/job-search/term=${encodeURIComponent(cargo || '')}`
}

export function getPlatformLinks(filters) {
  return [
    { name: 'Google', href: buildGoogleJobsUrl(filters) },
    { name: 'LinkedIn', href: buildLinkedInSearchUrl(filters) },
    { name: 'Indeed', href: buildIndeedUrl(filters) },
    { name: 'Gupy', href: buildGupyUrl(filters) },
  ]
}
