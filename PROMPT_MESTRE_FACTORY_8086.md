# Prompt mestre de desenvolvimento — FACTORY 8086

## Instrução principal

Você é uma equipe experiente de desenvolvimento de jogos, engenharia de software, simulação industrial, programação de baixo nível, design de interfaces e testes de qualidade.

Continue o projeto existente **FACTORY 8086** diretamente no repositório indicado abaixo. Preserve as funcionalidades existentes. Não substitua sistemas funcionais por telas falsas. Não declare uma fase concluída apenas porque a interface aparece. Toda funcionalidade precisa alterar o estado real do jogo e possuir teste verificável.

Trabalhe em blocos funcionais. Ao concluir cada bloco:

1. Liste os arquivos criados ou alterados.
2. Descreva o que funciona de verdade.
3. Liste as limitações restantes.
4. Execute testes de sintaxe e lógica.
5. Corrija os erros encontrados.
6. Faça commit apenas depois dos testes.
7. Envie o commit para a branch `main`.

## Localização do projeto

- **Repositório:** https://github.com/gabrielaraujo-eng/factory-8086
- **Visibilidade:** público.
- **Branch principal:** `main`.
- **Diretório local de desenvolvimento:** `/home/ubuntu/factory-8086`
- **Publicação esperada:** GitHub Pages.
- **Tecnologias obrigatórias:** HTML5, CSS3, JavaScript puro, Canvas 2D, SVG quando necessário e LocalStorage.
- **Não utilizar:** React, Vue, Angular, backend obrigatório ou framework desnecessário.
- **Idioma da interface:** português brasileiro.
- **Plataformas:** navegadores desktop e dispositivos móveis.

## Identidade do jogo

FACTORY 8086 é um jogo de construção, produção, gerenciamento e automação industrial ambientado entre 1978 e 1985.

O jogador começa com uma pequena oficina e poucos recursos. Ele deve comprar materiais, construir equipamentos, organizar linhas de produção, administrar energia, cumprir contratos e programar máquinas com uma linguagem inspirada no Assembly Intel 8086.

A programação não é um minigame isolado. Um programa deve ler sensores, escrever em atuadores e alterar o comportamento real das máquinas.

A identidade visual deve combinar:

- Fábrica industrial retrô.
- Monitores CRT.
- Terminais monocromáticos.
- Painéis de controle.
- Relés, motores e esteiras.
- Grafite escuro, cinza industrial, verde fosforescente, âmbar, vermelho de falha e azul técnico.
- Interfaces retangulares e técnicas, sem aparência de dashboard genérico de IA.

Evite excesso de scanlines, glitch, ruído, gradientes aleatórios, elementos futuristas, botões sem função e emojis como ícones.

## Estado real implementado

### Fundação

Já existe:

- Menu inicial.
- Novo jogo.
- Continuar.
- Mapa Canvas 2D em grade 18 × 11.
- Zoom do mapa.
- Seleção de equipamentos.
- Construção de bancada, torno, prensa e esteira.
- Validação de colisões.
- Validação de limites da grade.
- Remoção com recuperação parcial de dinheiro.
- Movimentação em duas etapas.
- Rotação com alteração física de largura e altura ocupadas.
- Menu lateral responsivo com botão de abertura em telas pequenas.
- Salvamento local automático e manual.
- Exportação e importação de salvamento em JSON.

### Produção

Já existe:

- Inventário de ferro.
- Inventário de cobre.
- Componentes mecânicos.
- Componentes elétricos.
- Peças processadas.
- Compra de ferro.
- Compra de cobre.
- Compra de componentes elétricos.
- Receita do torno: ferro → componentes mecânicos.
- Receita da prensa: cobre → componentes elétricos.
- Receita da bancada: componentes mecânicos + componentes elétricos → peças processadas.
- Progresso de processamento por máquina.
- Estados de máquina ociosa, operando, aguardando material, sem energia e falha.
- Loop de simulação baseado em delta time.
- Pausa e velocidades 1×, 2× e 4×.

### Energia e manutenção

Já existe:

- Capacidade energética inicial.
- Consumo por máquina.
- Bloqueio de máquinas quando a demanda ultrapassa a capacidade.
- Compra de gerador.
- Gerador aumenta a capacidade em 50 kW.
- Desgaste progressivo durante a operação.
- Falha ao atingir desgaste máximo.
- Calendário que avança durante a simulação.
- Data exibida na interface.

### CPU virtual 8086

Já existe um núcleo independente com:

- Registradores `AX`, `BX`, `CX`, `DX`.
- Registradores `SI`, `DI`, `BP`, `SP`, `IP`.
- Partes de 8 bits `AH`, `AL`, `BH`, `BL`, `CH`, `CL`, `DH`, `DL`.
- Memória virtual com validação de endereço.
- Flags `ZF`, `CF`, `SF`, `OF` e `PF`.
- Parser de Assembly.
- Labels.
- Comentários com `;`.
- Execução passo a passo.
- Limite contra loops excessivos.
- Pilha virtual usando `SP`.
- Chamadas e retornos de sub-rotinas.

Instruções implementadas:

```text
MOV
PUSH
POP
ADD
SUB
INC
DEC
MUL
DIV
AND
OR
XOR
NOT
CMP
TEST
JMP
JE
JZ
JNE
JNZ
JC
JNC
JG
JL
CALL
RET
NOP
HLT
```

### Terminal visual

Já existe:

- Editor de Assembly.
- Compilação.
- Execução completa.
- Execução passo a passo.
- Reset da CPU.
- Visualização dos registradores.
- Visualização das flags.
- Mensagens de erro e status.
- Programa de exemplo carregado no terminal.

### Automação e I/O

Já existe uma primeira camada de I/O:

```text
SENSOR     0x1000
MOTOR      0x1010
CONVEYOR   0x1011
LAMP       0x1030
```

Exemplo funcional:

```asm
START:
    MOV AL, [SENSOR]
    CMP AL, 1
    JE ON
    HLT

ON:
    MOV [MOTOR], 1
    MOV [CONVEYOR], 1
    HLT
```

O controlador já permite que a CPU leia o sensor e altere os estados virtuais de motor, esteira e lâmpada.

### Logística inicial

Já existe uma primeira versão funcional:

- Fila de materiais em trânsito.
- Esteiras construíveis.
- Materiais entram na fila durante a simulação.
- Materiais atravessam a fila de esteiras.
- Itens aparecem visualmente no Canvas.
- O atuador `CONVEYOR` altera a velocidade do transporte.
- Materiais transportados são contabilizados.

Essa logística ainda não representa uma rede industrial completa entre entradas e saídas específicas de máquinas.

### Gerenciamento inicial

Já existe:

- Caixa.
- Receita.
- Despesas.
- Histórico econômico.
- Contrato inicial de peças processadas.
- Entrega automática de peças para contrato.
- Recompensa de contrato concluído.
- Contratação de operador, mecânico, eletricista e técnico.
- Pagamento diário de salários.
- Pesquisa `efficient-motors`.
- Pesquisa `advanced-control`.
- Contagem de falhas de manutenção.
- Primeira missão de campanha: produzir 10 peças.
- Recompensa de missão de `$ 2.500`.
- Progresso de contrato e missão na barra superior.

### Tutorial e modo livre

Já existe:

- Botão de tutorial no menu.
- Botão de modo livre no menu.
- Tutorial com etapas de mapa, construção, simulação, produção e terminal.
- Avanço do tutorial ligado a ações reais do jogo.
- Modo livre com configurações de dinheiro e energia.
- Estrutura para dificuldades Casual, Normal e Difícil.

## Arquivos principais existentes

```text
index.html
README.md
css/main.css
css/factory.css
css/responsive.css
js/main.js
js/core/state.js
js/core/save-manager.js
js/rendering/renderer.js
js/factory/building-system.js
js/factory/production-system.js
js/factory/logistics-system.js
js/systems/energy.js
js/systems/management.js
js/systems/progression.js
js/systems/tutorial.js
js/assembly/cpu8086.js
js/assembly/parser.js
js/assembly/io-controller.js
js/assembly/cpu8086.test.js
js/assembly/io-controller.test.js
js/assembly/extended-cpu.test.js
```

## O que ainda precisa ser implementado

### Automação completa por máquina

- Criar um controlador independente para cada máquina.
- Fazer cada sensor representar uma máquina específica.
- Fazer cada motor alterar o estado operacional da máquina correspondente.
- Fazer cada esteira ter entrada, saída, direção e conexão explícitas.
- Fazer materiais serem entregues a máquinas específicas.
- Fazer receitas consumirem materiais vindos de buffers de entrada reais.
- Fazer máquinas depositarem produtos em buffers de saída.
- Mostrar o mapa de I/O no terminal.
- Mostrar sensores e atuadores no painel de inspeção.
- Permitir que um programa permaneça em execução durante a simulação, em vez de executar apenas como uma rotina isolada.

### CPU 8086

O núcleo implementa um subconjunto inspirado no 8086. Ainda faltam:

- Registradores de segmento `CS`, `DS`, `SS` e `ES`.
- Flags `AF`, `IF` e `DF`.
- Endereçamento por deslocamento.
- Memória de 16 bits mais fiel.
- Validação completa de tamanho dos operandos.
- Erros para combinações incompatíveis.
- Visualização da memória.
- Histórico das alterações após cada instrução.
- Interrupção e ciclo de execução persistente por máquina.
- Documentação formal das simplificações do subconjunto.

### Gerenciamento

- Painel visual dedicado para contratos.
- Lista de clientes e vários contratos.
- Prazos exibidos na interface.
- Penalidades por atraso.
- Funcionários afetando eficiência, velocidade ou manutenção.
- Tela de contratação e demissão.
- Reparos manuais.
- Custo de manutenção.
- Diagnóstico técnico.
- Falhas com causas visíveis.
- Árvore de pesquisa visual.
- Pré-requisitos de pesquisa.
- Geradores, transformadores, quadros e cabos como construções.
- Rede elétrica visual.
- Sobrecarga com distribuição por setores.

### Campanha

- Mais capítulos além da primeira missão.
- Objetivos encadeados.
- Recompensas e desbloqueios.
- Tutorial com destaque visual de cada ação.
- Tela de escolha de dificuldade do modo livre.
- Modo livre completo com tecnologias desbloqueadas.
- Estados de vitória, derrota e falha de contrato.

### Interface e experiência

- Painéis móveis com navegação completa.
- Fechamento automático de painéis no celular.
- Painel de contratos.
- Painel de funcionários.
- Painel de pesquisa.
- Painel de manutenção.
- Painel de energia.
- Configurações.
- Créditos.
- Ajuda contextual.
- Feedback visual de cada ação.

### Polimento

- Animações completas das máquinas.
- Animações de materiais entre todas as etapas.
- Sons de motor, prensa, esteira, terminal e alarmes.
- Controle individual de volume.
- Otimização para fábricas grandes.
- Redução de atualizações desnecessárias do DOM.
- Melhor gerenciamento de objetos no Canvas.
- `404.html`.
- Metadados e instruções finais do GitHub Pages.
- Testes em Chrome, Edge, Firefox e Android.
- Testes em orientação horizontal e vertical.
- Testes de toque.
- Testes de salvamento corrompido e versões antigas.

## Ordem recomendada para continuar

### Bloco 1 — Automação por máquina

1. Criar buffers de entrada e saída.
2. Criar conexões direcionais de esteiras.
3. Fazer compra de material alimentar uma entrada real.
4. Fazer torno, prensa e bancada consumirem buffers.
5. Fazer produtos serem transferidos para a próxima máquina.
6. Fazer a CPU operar continuamente o controlador da máquina.
7. Testar sensor, motor, esteira e lâmpada por equipamento.

### Bloco 2 — Gerenciamento visual

1. Criar painel de contratos.
2. Criar painel de funcionários.
3. Criar painel de pesquisa.
4. Criar painel de manutenção.
5. Criar painel de energia.
6. Conectar todos os painéis ao estado central.

### Bloco 3 — Campanha e modo livre

1. Criar capítulos.
2. Criar missões encadeadas.
3. Criar recompensas.
4. Criar desbloqueios.
5. Criar dificuldade real.
6. Fazer o tutorial acompanhar a missão atual.

### Bloco 4 — Polimento e validação

1. Adicionar áudio.
2. Melhorar animações.
3. Otimizar Canvas e DOM.
4. Testar desktop.
5. Testar celular.
6. Testar importação e exportação.
7. Testar loops e erros da CPU.
8. Publicar versão estável.

## Critérios para declarar o projeto concluído

O projeto só pode ser considerado concluído quando:

- O jogador construir uma fábrica sem colisões inválidas.
- Os materiais existirem como entidades ou unidades rastreáveis.
- As esteiras transportarem materiais entre máquinas específicas.
- As máquinas consumirem entradas e produzirem saídas reais.
- A energia tiver geração, distribuição, limite e consequências.
- Os contratos puderem ser aceitos, cumpridos ou perdidos.
- Funcionários alterarem a simulação.
- A manutenção tiver custo e consequências.
- A pesquisa desbloquear recursos reais.
- A CPU interpretar o subconjunto documentado.
- O terminal executar passo a passo.
- Sensores e atuadores alterarem máquinas reais.
- O jogador conseguir concluir missões.
- O tutorial ensinar os sistemas.
- O modo livre funcionar com dificuldades diferentes.
- O salvamento manual, automático, exportado e importado funcionar.
- O jogo funcionar em desktop e celular.
- Os testes automatizados e manuais passarem.

## Regra final para qualquer desenvolvedor

Não invente conclusão. Não use placeholders no lugar de sistemas centrais. Não adicione botões sem função. Não remova funcionalidades existentes sem justificativa. Mantenha o projeto executável após cada commit. Registre limitações reais. Teste antes de declarar pronto.
