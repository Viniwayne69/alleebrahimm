export type CardLink = {
  id: string;
  textoLinha1: string;
  textoLinha2?: string;
  destaque?: string;
  data?: string;
  variante: 'wine' | 'orange' | 'gold' | 'cream' | 'outline';
  href: string;
  /** Aparece só na versão de PC; no celular o botão fica de fora por enquanto. */
  somenteDesktop?: boolean;
  /** Cor da marca para os botões secundários (variante outline). */
  tom?: 'deep' | 'wine';
};

export const SITE_URL = 'https://allebrahimsite.vercel.app/';

export const links: CardLink[] = [
  { id: 'apaixonados-recife', textoLinha1: 'Quero participar do', destaque: 'APAIXONADOS POR VENDAS · RECIFE', data: '02/12', variante: 'wine', href: `${SITE_URL}apaixonados-por-vendas-recife?utm_source=instagram&utm_medium=organic&utm_campaign=linktree-bio-apaixonados-por-vendas-recife-02-12` },
  { id: 'apaixonados-carpina', textoLinha1: 'Próximo treinamento', destaque: 'APAIXONADOS POR VENDAS · CARPINA', data: '02/12', variante: 'cream', href: `${SITE_URL}apaixonados-por-vendas-carpina?utm_source=instagram&utm_medium=organic&utm_campaign=linktree-bio-apaixonados-por-vendas-carpina-02-12` },
  { id: 'mesa-estrategica', textoLinha1: 'Próximo treinamento', destaque: 'MESA ESTRATÉGICA', data: '15/12', variante: 'gold', href: `${SITE_URL}mesa-estrategica?utm_source=instagram&utm_medium=organic&utm_campaign=linktree-bio-mesa-estrategica-15-12` },
  { id: 'sobre', textoLinha1: 'Conheça mais sobre', textoLinha2: 'Allê Ebrahim', variante: 'orange', href: SITE_URL },
  { id: 'duvidas', textoLinha1: 'Quero tirar dúvidas', variante: 'outline', href: 'https://wa.me/558199369935?text=Ol%C3%A1!%20Gostaria%20de%20tirar%20algumas%20d%C3%BAvidas.', tom: 'deep' },
];

