export interface Noticia {
  id: string;
  titulo: string;
  resumo: string;
  conteudo: string;
  autor: string;
  tag: string;
  uf: string;
  cidade: string;
  publicada: boolean;
  data: string;
  comentarios: Comentario[];
}

export interface Comentario {
  id: string;
  texto: string;
  autor: string;
  data: string;
}

export const NOTICIAS_MOCK: Noticia[] = [
  {
    id: '1',
    titulo: 'Festival de Arte Urbana Transforma Centro Histórico',
    resumo: 'Murais coloridos e instalações interativas tomam conta das ruas do centro, atraindo turistas.',
    conteudo: 'O Festival de Arte Urbana deste ano trouxe mais de 30 artistas de todo o Brasil para transformar o centro histórico da cidade. Murais gigantes, esculturas e instalações interativas estão espalhadas por toda a região, transformando o espaço urbano em uma galeria a céu aberto.',
    autor: 'Carlos Autor',
    tag: 'Cultura',
    uf: 'SP',
    cidade: 'São Paulo',
    publicada: true,
    data: '13 Abr 2025',
    comentarios: [
      { id: 'c1', texto: 'Incrível! Passei por lá ontem, ficou lindo.', autor: 'Maria Leitora', data: '13 Abr' },
    ],
  },
  {
    id: '2',
    titulo: 'Nova Linha de Metrô Conecta Bairros da Zona Leste',
    resumo: 'Inauguração prevista para o segundo semestre beneficiará mais de 500 mil moradores.',
    conteudo: 'A nova linha de metrô, que conectará os bairros da Zona Leste ao centro da cidade, terá 12 estações e percorrerá 18 km. A obra, que iniciou em 2022, está em fase final de acabamento.',
    autor: 'Carlos Autor',
    tag: 'Mobilidade',
    uf: 'SP',
    cidade: 'São Paulo',
    publicada: true,
    data: '12 Abr 2025',
    comentarios: [],
  },
  {
    id: '3',
    titulo: 'Startup Local Recebe Investimento Milionário',
    resumo: 'Empresa de tecnologia da região atrai capital de fundo internacional para expansão.',
    conteudo: 'A startup TechBrasil, fundada em 2021 por três jovens empreendedores locais, acaba de fechar uma rodada de investimento de R$ 50 milhões com um fundo de venture capital americano.',
    autor: 'Carlos Autor',
    tag: 'Tecnologia',
    uf: 'RJ',
    cidade: 'Rio de Janeiro',
    publicada: false,
    data: '11 Abr 2025',
    comentarios: [],
  },
  {
    id: '4',
    titulo: 'Colheita Recorde Aquece Economia do Agronegócio',
    resumo: 'Produtores rurais do Cerrado registram aumento de 23% na produção de soja esta temporada.',
    conteudo: 'As condições climáticas favoráveis e o uso de novas tecnologias de precisão resultaram em uma colheita histórica para os produtores rurais da região do Cerrado.',
    autor: 'Carlos Autor',
    tag: 'Agronegócio',
    uf: 'GO',
    cidade: 'Goiânia',
    publicada: true,
    data: '10 Abr 2025',
    comentarios: [
      { id: 'c2', texto: 'Ótima notícia para a região!', autor: 'João Editor', data: '10 Abr' },
    ],
  },
];

export const TAGS_MOCK = ['Cultura', 'Mobilidade', 'Tecnologia', 'Agronegócio', 'Política', 'Saúde', 'Educação', 'Esportes'];
export const UFS_MOCK = ['AC','AL','AM','AP','BA','CE','DF','ES','GO','MA','MG','MS','MT','PA','PB','PE','PI','PR','RJ','RN','RO','RR','RS','SC','SE','SP','TO'];
export const CIDADES_MOCK = ['São Paulo', 'Rio de Janeiro', 'Goiânia', 'Belo Horizonte', 'Curitiba', 'Salvador', 'Fortaleza', 'Manaus'];
