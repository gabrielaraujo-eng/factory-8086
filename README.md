# FACTORY 8086

Simulador industrial retrô de construção, produção e automação com uma CPU virtual inspirada no Intel 8086.

## Estado atual

- Fundação: construção, colisões, seleção, remoção, movimentação, rotação, energia, calendário, desgaste, menu mobile e autosave.
- Produção: cadeia de ferro, cobre, componentes mecânicos, componentes elétricos e peças processadas.
- CPU virtual: registradores, memória, flags, parser, terminal visual e execução passo a passo.
- Instruções: MOV, PUSH, POP, ADD, SUB, INC, DEC, MUL, DIV, AND, OR, XOR, NOT, CMP, TEST, JMP, JE, JZ, JNE, JNZ, JC, JNC, JG, JL, CALL, RET, NOP e HLT.
- Automação: mapa de I/O com sensor, motor, esteira e lâmpada.
- Logística inicial: materiais entram em uma fila e atravessam esteiras durante a simulação; o Canvas mostra os itens em trânsito e o atuador de esteira altera sua velocidade.

## Limitações atuais

A logística inicial já transporta materiais por esteiras, mas ainda precisa conectar formalmente entradas e saídas entre máquinas específicas. Contratos, funcionários, pesquisa, campanha e áudio permanecem nas próximas etapas.

## Execução

```bash
python3 -m http.server 8080
```

Acesse `http://localhost:8080` em um navegador moderno.
