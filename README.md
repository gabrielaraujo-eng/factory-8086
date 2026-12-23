# FACTORY 8086

<p align="center">
  <a href="https://gabrielaraujo-eng.github.io/factory-8086/">
    <strong>▶ Jogar FACTORY 8086</strong>
  </a>
</p>

> Simulador industrial retrô de construção, produção e automação com uma CPU virtual inspirada no Intel 8086.

![Top Language](https://img.shields.io/github/languages/top/gabrielaraujo-eng/factory-8086)
![Languages Count](https://img.shields.io/github/languages/count/gabrielaraujo-eng/factory-8086)
![Code Size](https://img.shields.io/github/languages/code-size/gabrielaraujo-eng/factory-8086)
![Repository Size](https://img.shields.io/github/repo-size/gabrielaraujo-eng/factory-8086)

**[▶ Jogar agora](https://gabrielaraujo-eng.github.io/factory-8086/)** · **[Ver o código no GitHub](https://github.com/gabrielaraujo-eng/factory-8086)**

## Sobre o jogo

FACTORY 8086 coloca o jogador no comando de uma pequena oficina industrial ambientada entre 1978 e 1985. Construa equipamentos, organize a produção, administre energia, acompanhe contratos e programe máquinas com uma linguagem Assembly inspirada no Intel 8086.

A interface combina fábrica retrô, monitores CRT, terminais monocromáticos, painéis de controle, relés, motores e esteiras em uma experiência feita para navegador.

## O que o jogo oferece

- Construção em uma grade industrial com bancada, torno, prensa e esteira.
- Seleção, movimentação, rotação e remoção de equipamentos com validação de colisões e limites.
- Cadeia de produção com ferro, cobre, componentes mecânicos, componentes elétricos e peças processadas.
- Progresso de fabricação por máquina, consumo de materiais, desgaste e estados de operação, espera, falta de energia e falha.
- Sistema de energia com capacidade, geração, consumo e geradores expansíveis.
- Calendário industrial com avanço durante a simulação.
- Logística inicial com materiais em trânsito e transporte visual pelas esteiras.
- CPU virtual inspirada no 8086 com registradores, memória, flags, pilha, labels, sub-rotinas e execução passo a passo.
- Instruções Assembly como `MOV`, `PUSH`, `POP`, `ADD`, `SUB`, `MUL`, `DIV`, operações lógicas, comparações, saltos, `CALL`, `RET`, `NOP` e `HLT`.
- Terminal visual com editor, compilação, execução completa, execução passo a passo, reset e monitoramento da CPU.
- Mapa inicial de I/O com sensor, motor, esteira e lâmpada.
- Caixa, receitas, despesas, histórico econômico, contratos, salários, pesquisa e missão inicial.
- Tutorial guiado e modo livre com dificuldades Casual, Normal e Difícil.
- Salvamento automático e manual no navegador.
- Exportação e importação de salvamentos em JSON com validação de integridade.
- Interface responsiva para desktop e dispositivos móveis.

## Tecnologias

HTML5, CSS3, JavaScript puro, módulos ES, Canvas 2D, SVG quando necessário e `localStorage` para progresso local.

O projeto não utiliza React, Vue, Angular, backend obrigatório ou etapa de build. O jogo funciona como uma aplicação estática e pode ser publicado no GitHub Pages.

## Estrutura

```text
index.html                         entrada do jogo e interface principal
css/main.css                       menu, layout e elementos gerais
css/factory.css                    identidade visual da fábrica e terminal
css/responsive.css                 adaptação para telas menores
js/main.js                         inicialização, eventos e loop da simulação
js/core/state.js                   estado central, máquinas, inventário e energia
js/core/save-manager.js            salvamento, importação, exportação e validação
js/factory/building-system.js      construção, colisões, movimento e rotação
js/factory/production-system.js    receitas, consumo, produção e desgaste
js/factory/logistics-system.js     materiais em trânsito e transporte
js/assembly/cpu8086.js             núcleo da CPU virtual
js/assembly/parser.js              parser de Assembly
js/assembly/io-controller.js       mapa de entradas e saídas
js/rendering/renderer.js           renderização da fábrica no Canvas
js/ui/interface.js                 atualização da interface e inspetor
js/systems/                        energia, gerenciamento, progressão e tutorial
js/assembly/*.test.js              testes da CPU e do sistema de I/O
js/systems/systems.test.js         testes de progressão e manutenção
```

## Executar localmente

Não é necessário instalar dependências. Inicie um servidor HTTP simples na pasta do projeto:

```bash
python3 -m http.server 8080
```

Depois, acesse:

```text
http://localhost:8080
```

Para executar os testes:

```bash
for f in $(find js -type f -name '*.test.js' | sort); do
  node --experimental-default-type=module "$f"
done
```

## Salvamento e privacidade

O progresso fica no `localStorage` deste navegador e dispositivo. Salvamentos exportados são arquivos JSON locais escolhidos pelo jogador. O jogo não exige conta, backend ou envio do progresso para um servidor.

## GitHub Pages

O projeto foi preparado para publicação como site estático no GitHub Pages:

[https://gabrielaraujo-eng.github.io/factory-8086/](https://gabrielaraujo-eng.github.io/factory-8086/)

## Créditos

Conceito e criação: **Gabriel Lúcio de Araújo** — [github.com/gabrielaraujo-eng](https://github.com/gabrielaraujo-eng).
