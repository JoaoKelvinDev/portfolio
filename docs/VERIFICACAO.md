# Verificação da renovação

Data da entrega: 18 de novembro de 2026, horário de São Paulo. Trabalho salvo localmente em `Documentos/portfolio`.

## Resultado

- Build estático: 6 destaques, 6 projetos complementares e 12 páginas de detalhe, além da página inicial.
- Verificação dos arquivos: 13 páginas; arquivos, âncoras, atributos das imagens, sintaxe JavaScript e fontes WOFF2 conferidos, sem falhas.
- Verificação HTTP: 68 respostas conferidas, incluindo páginas, imagens responsivas, fontes e retorno 404 para caminhos inválidos e `.git/config`.
- Texto da página inicial: 0 falhas e 0 avisos no `copy-lint`.
- Desempenho: `SUMMARY index.html: 0 FAIL, 0 WARN -> PASS` em desktop e celular.
- Capturas em 1440×900, 1024×768, 820×1180, 768×1024 e 390×844. O teste de texto ampliado do hero coube nas cinco dimensões.
- Inspeção visual da página inicial em desktop e celular, da página do Sistema Veterinário no celular e do tema escuro em desktop.

Prévias: [desktop](previa-desktop.jpg), [celular](previa-celular.jpg) e [tema escuro](previa-escuro.jpg).

O problema de largura excessiva na seção Sobre foi corrigido. As capturas finais de celular não reportaram rolagem horizontal nem faixas inacessíveis. O cabeçalho conserva controles de tema e menu, e os cartões completos levam às páginas dos projetos.

## Desempenho local

| Medida | Desktop 1440 px | Celular 390 px |
|---|---:|---:|
| Transferência medida | 431,4 KiB | 280,3 KiB |
| Imagens transferidas | 270 KiB | 119,2 KiB |
| Fontes | 42 KiB | 42 KiB |
| Recursos quebrados | 0 | 0 |
| Layout shift | 0,000 | 0,000 |
| Bloqueio medido | 8 ms | 1 ms |

São medições sintéticas de um navegador local, não uma garantia de tempos de carregamento em redes e dispositivos reais. As imagens usam variantes responsivas e os recursos abaixo da primeira tela têm carregamento sob demanda.

## Relatório de design da skill

Última linha do gate: **`GATE: OPEN 7 (rounds used up)`**. As três rodadas foram executadas. O gate **não recebeu aprovação integral**; os resultados de desempenho e arquivos acima são verificações distintas.

Os sete apontamentos da última rodada foram:

1. `photo-upscale`: a capa de açaí usava uma variante pequena dentro do recorte vertical do hero. O atributo `sizes` foi corrigido depois do relatório; o teste final de desempenho passou sem apontamentos de imagens superdimensionadas ou recursos quebrados. O gate não foi reiniciado.
2. `off-grid`: o recuo de uma imagem dentro da colagem do hero no celular. O recuo faz parte da composição, dentro das margens da página.
3. `off-grid`: posições das etiquetas de tecnologias no fluxo de linhas. As etiquetas têm larguras diferentes conforme seus nomes.
4. `edge-left`: contador de projetos alinhado à direita da barra de filtros. A borda direita segue a margem do conteúdo.
5. `screen-height`: os seis cartões empilhados ocupam cerca de quatro telas no celular. O conteúdo conserva seu tamanho de leitura e rolagem natural.
6. `neighbour`: parte da seção Sobre aparece na mesma tela que o fim de Habilidades. A altura no celular acompanha o conteúdo.
7. `neighbour`: parte do rodapé aparece na mesma tela que o fim da lista de projetos complementares, pelo mesmo comportamento de altura natural.

Cinco exceções documentadas foram aceitas pelo gate:

- Títulos em português e nomes próprios não reconhecidos pelo vocabulário em inglês do verificador.
- Cartões consistentes para comparar os seis projetos da galeria, com conteúdo e capas diferentes.
- Habilidades com dez ícones oficiais renderizados, apesar de serem classificadas pelo verificador como seção sem imagem.
- Índice textual de outros projetos, cuja função é navegação e descrição de escopo.
- Botão de tema identificado incorretamente como botão de menu: o tema usa `aria-pressed`; o menu separado usa `aria-expanded` e `aria-controls`.

O checker também manteve avisos de convenção comercial sobre navegação, botões, links, repetição de capas, quantidade de texto, chamada de ação e tipografia. A estrutura foi mantida como portfólio pessoal. Não há avisos de texto mantidos pelo `copy-lint`.

Direção visual: software; paleta `cool-grey-cobalt`, Urbanist e DM Mono, hero `triptych`, composição clara, seção de habilidades escura, momento `word-highlight`. Texto em primeira pessoa, português brasileiro, com funções e tecnologias verificáveis. Não foram inventados depoimentos, clientes, métricas de resultado ou senioridade.

## Limites da revisão

- O LinkedIn não permitiu leitura pública. Formação e experiência vieram do conteúdo anterior, não de confirmação atual no LinkedIn.
- A disponibilidade pública dos sites foi verificada por HTTP; login, integrações privadas, envio de mensagens e pagamentos não foram exercitados.
- Não foi feito teste em um telefone físico. Filtros, persistência do tema e navegação por teclado têm implementação revisada, sem uma suíte automatizada de cliques nesta entrega.
- As capas são conceituais, criadas com IA. Não representam uma captura exata da interface publicada.
- O currículo PDF foi preservado; o conteúdo do PDF não foi atualizado.
- Nenhuma implantação, commit ou push foi realizado.

## Repetir as verificações locais

```powershell
npm.cmd run build
npm.cmd run check
node scripts/http-check.cjs
```

As ferramentas de uso único, relatórios detalhados e capturas completas ficam em `.taste-skill/` e `shots/`, ignorados pelo Git. O site e seu build não dependem dessas pastas.
