# Scanner de Documentos

[![Testes](https://github.com/brunolessaolimpio/meu-primeiro-projeto/actions/workflows/testes1.yml/badge.svg)](https://github.com/brunolessaolimpio/meu-primeiro-projeto/actions/workflows/testes1.yml)

Um scanner de documentos simples e rápido que roda direto no navegador do
celular: fotografe o documento com a câmera, ajuste as páginas e gere um
único PDF — sem instalar nada e sem enviar suas imagens para nenhum servidor.

> Todo o processamento acontece no próprio aparelho. Nenhuma foto sai do
> seu celular.

## Funcionalidades

- **Captura pela câmera** com guia de enquadramento, lanterna (quando o
  aparelho suporta) e troca entre câmera frontal e traseira
- **Detecção automática de bordas** com correção de perspectiva: o scanner
  encontra os cantos do documento, remove o fundo e "desamassa" a página
- **Contorno ao vivo** na câmera, mostrando o documento detectado antes da
  captura
- **Ajuste manual** arrastando os 4 cantos, quando a detecção automática
  não acerta
- **Várias páginas** em um único documento, com reordenação
- **Filtros de imagem**: Documento, Preto e branco, Cinza, Cor viva e
  Original
- **Girar e recortar** cada página individualmente
- **Alternativas de entrada**: fotografar pela câmera do aparelho (com
  captura de várias páginas seguidas) ou escolher fotos da galeria —
  útil quando o ambiente onde a página está aberta não libera a câmera
  embutida; nesse caso o scanner explica o motivo e oferece esse caminho
- **PDF configurável**: nome do arquivo, tamanho (A4, Carta ou original),
  margem e qualidade (alta ou arquivo menor)
- **Compressão até 1 MB**: opção que reduz resolução e qualidade das
  imagens automaticamente até o PDF caber em 1 MB, mostrando o tamanho
  final do arquivo
- **Histórico de PDFs gerados** dentro do próprio app: cada PDF é salvo
  automaticamente ao ser gerado, para baixar, compartilhar ou excluir
  depois (guardado no aparelho enquanto a página estiver aberta)
- **Enviar pelo WhatsApp** com o PDF anexado pelo compartilhamento do
  aparelho
- **Baixar ou compartilhar** o PDF gerado, e baixar páginas individuais
  como JPG

## Como usar

1. Abra o `index.html` em um navegador moderno (celular ou computador).
2. Permita o uso da câmera quando o navegador pedir.
3. Enquadre o documento e capture. Repita para adicionar mais páginas.
4. Ajuste filtros, bordas e ordem das páginas, se quiser.
5. Toque em gerar o PDF, escolha nome e qualidade, e baixe ou compartilhe.

Para testar localmente com a câmera, sirva a pasta por HTTPS ou
`localhost` (os navegadores só liberam a câmera em contextos seguros):

```bash
# qualquer servidor estático serve, por exemplo:
npx serve .
# ou
python3 -m http.server 8000
```

Depois abra `http://localhost:8000` no navegador.

## Tecnologias

- HTML, CSS e JavaScript puros — sem framework e sem etapa de build
- [MediaDevices API](https://developer.mozilla.org/pt-BR/docs/Web/API/MediaDevices/getUserMedia)
  para acesso à câmera
- Canvas 2D para detecção de bordas, correção de perspectiva e filtros
- Geração de PDF feita no cliente, sem bibliotecas externas

## Estrutura do projeto

```
.
├── index.html                  # aplicação completa (interface, estilos e lógica)
├── tests/
│   └── scanner.test.mjs        # testes automatizados (Node, sem dependências)
├── .github/workflows/
│   └── testes1.yml             # GitHub Actions: roda os testes a cada push
└── README.md                   # este arquivo
```

## Testes

Os testes automatizados conferem a estrutura da página, a sintaxe do
JavaScript, a ligação entre HTML e JavaScript e a presença das
funcionalidades principais. Para rodar localmente (requer Node.js 20+):

```bash
node --test
```

No GitHub, o workflow **Testes** roda automaticamente a cada push na
branch `main` e a cada pull request.

A aplicação é um único arquivo autocontido de propósito: fácil de abrir,
compartilhar e hospedar em qualquer lugar (GitHub Pages, por exemplo).

## Privacidade

As imagens são processadas localmente no navegador. O scanner não faz
upload das fotos, não usa cookies de rastreamento e não depende de
nenhum servidor para funcionar.

## Roadmap

- [ ] Empacotar como aplicativo Android (APK)
- [ ] Reconhecimento de texto (OCR) opcional
- [ ] Histórico permanente de documentos escaneados

## Autor

Desenvolvido por [Bruno](https://github.com/brunolessaolimpio), com a ajuda
do Muse.
