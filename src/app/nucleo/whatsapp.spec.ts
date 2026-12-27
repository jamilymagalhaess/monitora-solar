import { SITE, telefoneFormatado } from '../config/site.config';
import { PAGINAS_SERVICO } from '../dados/servicos';
import { campoOpcional, camposDaMensagem, criarLinkWhatsapp, preencherMensagem } from './whatsapp';

const comNumero = { ...SITE, whatsapp: '5500000000000' };

describe('mensagens de WhatsApp', () => {
  it('codifica a mensagem no link', () => {
    const link = criarLinkWhatsapp('Olá! Preciso de ajuda & orçamento', comNumero);
    expect(link).toBe(
      'https://wa.me/5500000000000?text=Ol%C3%A1!%20Preciso%20de%20ajuda%20%26%20or%C3%A7amento',
    );
  });

  it('não gera link sem um número válido', () => {
    for (const whatsapp of ['PREENCHER_WHATSAPP', '', '+55 65 0000-0000', '123']) {
      expect(criarLinkWhatsapp('Olá', { ...SITE, whatsapp })).toBeNull();
    }
  });

  it('escreve o número no formato brasileiro', () => {
    expect(telefoneFormatado(comNumero)).toBe('(00) 00000-0000');
    expect(telefoneFormatado({ ...SITE, whatsapp: '556530001234' })).toBe('(65) 3000-1234');
  });

  it('troca os campos informados e mantém os vazios entre colchetes', () => {
    const modelo = 'Moro em [cidade], marca [marca].';
    expect(camposDaMensagem(modelo)).toEqual(['cidade', 'marca']);
    expect(preencherMensagem(modelo, { cidade: ' Cuiabá ', marca: '  ' })).toBe(
      'Moro em Cuiabá, marca [marca].',
    );
  });

  it('remove o trecho opcional quando o campo não é preenchido', () => {
    const modelo = 'A marca é [marca]{ e o aplicativo é [aplicativo]}.';
    expect(campoOpcional(modelo, 'aplicativo')).toBe(true);
    expect(campoOpcional(modelo, 'marca')).toBe(false);
    expect(preencherMensagem(modelo)).toBe('A marca é [marca].');
    expect(preencherMensagem(modelo, { marca: 'Deye', aplicativo: 'Solarman' })).toBe(
      'A marca é Deye e o aplicativo é Solarman.',
    );
  });

  it('usa um texto diferente em cada página de serviço', () => {
    const mensagens = PAGINAS_SERVICO.map((pagina) => pagina.seo.mensagem);
    expect(new Set(mensagens).size).toBe(mensagens.length);
  });
});
