# João Kelvin — Portfólio

Portfólio renovado com nove projetos em destaque, oito complementares e uma página própria para cada um. Design em cinza e azul, temas claro e escuro, filtros por área, navegação para celular e animações com suporte à preferência por movimento reduzido.

## Abrir no Windows

Dê dois cliques em **`Abrir-Portfolio.cmd`**. O script inicia a prévia local e abre o navegador. Mantenha o terminal aberto; `Ctrl+C` encerra o servidor.

Ou, nesta pasta, execute:

```powershell
npm.cmd start
```

Abra **http://127.0.0.1:4173**. Requer Node.js 22 ou superior. Não é necessário instalar dependências. A prévia usa um servidor HTTP para carregar corretamente os módulos; abrir o HTML com `file://` limita essas funcionalidades.

## Conteúdo

- Destaques: Sistema Veterinário, AutoClips AI, SEA, Hydra Agents, Reserva de Poltronas, Windows Optimizer Pro, Finance Hub, Radar de IA e Açaí Ki-Delícia.
- Outros projetos: V7 Store, User Management API, Data Analysis System, AI Trend Creator, Lar da Criança, Lembrete de Pagamentos e CorridaCerta.
- Páginas com contexto, implementação, tecnologias, limitações e links públicos confirmados.
- Tecnologias por capacidade, com stack principal: IA e LLMs, automação, back-end e dados, front-end, qualidade e entrega.
- Currículo de dezembro de 2026 disponível para download e contatos de LinkedIn, GitHub e e-mail.

Experiência, formação e habilidades seguem o currículo de dezembro de 2026; os projetos, o código e a documentação de cada repositório.

## Editar e verificar

| Arquivo | Finalidade |
|---|---|
| `index.html` | Apresentação, habilidades, trajetória e contato. |
| `assets/projects/projects.json` | Dados dos projetos, tecnologias, links e estágio atual. |
| `assets/portfolio.css` | Identidade visual e responsividade. |
| `assets/portfolio.js` | Tema, filtros e complemento de acessibilidade da navegação. |
| `scripts/build.cjs` | Geração dos cartões e das páginas em `projetos/`. |
| `scripts/check.cjs` | Verificação de páginas, arquivos, âncoras, sintaxe e imagens. |
| `scripts/http-check.cjs` | Verificação HTTP da prévia local e dos seus recursos. |

Após editar os dados dos projetos:

```powershell
npm.cmd run build
npm.cmd run check
node scripts/http-check.cjs
```

O build não requer bibliotecas externas. O site é estático e pode ser servido diretamente por GitHub Pages.

## Imagens e fontes

As capas de AutoClips AI, Hydra Agents, Reserva de Poltronas, Windows Optimizer Pro, Finance Hub, Sistema Veterinário, SEA, Açaí Ki-Delícia e V7 Store usam telas reais (`coverReal` no JSON); SEA e Sistema Veterinário mostram dados fictícios. As de Radar de IA e JK Prospect AI foram geradas com IA para representar o escopo dos projetos. Os originais PNG, as versões WebP e os prompts completos estão em `assets/projects/`. O navegador escolhe a resolução adequada com `srcset`.

Fontes e ícones são locais, com as respectivas licenças. O site não carrega JavaScript de CDNs.

## Documentação e cópia anterior

- [Origem do conteúdo, projetos e habilidades](docs/PROJETOS.md).
- [Verificações e limitações](docs/VERIFICACAO.md).
- Cópia do conteúdo anterior à renovação: `.backups/antes-da-renovacao-2026-11-18/`.

As imagens anteriores foram preservadas. A cópia de segurança inclui o `index.html` que já tinha alterações locais antes do início deste trabalho.
