# FACTORY 8086

Simulador industrial retrô de construção, produção e automação com uma CPU virtual inspirada no Intel 8086.

## Estado atual

**Fundação e produção: implementadas e testadas**

- Construção, colisões, seleção, remoção, movimentação e rotação física.
- Produção com ferro, cobre, componentes mecânicos, elétricos e peças.
- Energia com limite efetivo, desgaste, calendário e estados operacionais.
- Interface responsiva com menu mobile.
- Salvamento manual e automático versionado.

**Fase 3 — CPU virtual: núcleo iniciado**

- Registradores de 16 bits: AX, BX, CX, DX, SI, DI, BP, SP e IP.
- Partes de 8 bits: AH, AL, BH, BL, CH, CL, DH e DL.
- Memória virtual com limites de leitura e escrita.
- Flags ZF, CF, SF, OF e PF.
- Parser de Assembly com labels, comentários e validação de operandos.
- Instruções funcionais: MOV, ADD, SUB, INC, DEC, CMP, JMP, JE, JZ, JNE, JNZ, NOP e HLT.
- Execução passo a passo e limite contra loops excessivos.

O núcleo da CPU ainda precisa ser conectado ao terminal visual e ao controlador de entradas/saídas das máquinas. As esteiras também continuam pendentes e serão implementadas antes da automação completa.

## Como executar

Abra `index.html` em um navegador moderno. Como os módulos usam JavaScript ES Modules, recomenda-se um servidor estático local:

```bash
python3 -m http.server 8080
```

Depois acesse `http://localhost:8080`.

## Próximas etapas

1. Terminal visual e integração da CPU com o jogo.
2. Esteiras e logística real de materiais.
3. Controladores, sensores e atuadores.
4. Contratos, funcionários, manutenção e pesquisa.
5. Campanha, tutorial, progressão e modo livre.
6. Polimento, áudio, otimização e testes finais.
