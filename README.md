# FACTORY 8086

Simulador industrial retrô de construção, produção e automação com uma CPU virtual inspirada no Intel 8086.

## Estado atual

**Fase 1 — Fundação: implementada**

- Menu inicial com novo jogo e continuar.
- Estado central do jogo em JavaScript modular.
- Mapa Canvas 2D em grade 18 × 11.
- Construção de bancada, torno, prensa e esteira.
- Validação de colisões e limites da grade.
- Seleção e inspeção de equipamentos.
- Remoção com recuperação parcial de valor.
- Rotação de equipamentos selecionados.
- Caixa, consumo energético preliminar e contagem de objetos.
- Salvamento local com validação de versão.
- Layout responsivo para desktop e celular.

## Como executar

Abra `index.html` em um navegador moderno. Como os módulos usam JavaScript ES Modules, recomenda-se um servidor estático local, por exemplo:

```bash
python3 -m http.server 8080
```

Depois acesse `http://localhost:8080`.

## Próximas fases

1. **Produção:** materiais, esteiras, estoque, processamento e velocidade da simulação.
2. **CPU 8086:** registradores, memória, flags, parser e interpretador.
3. **Automação:** sensores, atuadores e comunicação entre CPU e máquinas.
4. **Gerenciamento:** energia funcional, economia, contratos, funcionários e manutenção.
5. **Campanha:** missões, tutorial, progressão e modo livre.
6. **Polimento:** animações, áudio, responsividade avançada, otimização e testes finais.

A implementação atual é uma fundação funcional; os indicadores de energia e estado das máquinas ainda serão conectados à simulação de produção nas próximas fases.
