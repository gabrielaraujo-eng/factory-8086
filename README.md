# FACTORY 8086

Simulador industrial retrô de construção, produção e automação com uma CPU virtual inspirada no Intel 8086.

## Estado atual

**Fase 1 — Fundação: implementada**

- Menu inicial, estado central, mapa Canvas 2D e grade 18 × 11.
- Construção, colisões, seleção, inspeção, remoção e rotação.
- Interface responsiva e salvamento local versionado.

**Fase 2 — Produção: implementada**

- Inventário real de ferro, cobre, componentes mecânicos, componentes elétricos e peças.
- Receitas funcionais para torno, prensa e bancada de montagem.
- Processamento baseado em tempo, com progresso por máquina.
- Estados de máquina: ociosa, operando e aguardando material.
- Compra de matérias-primas com débito no caixa.
- Loop de simulação independente do desenho do Canvas.
- Controles de iniciar/pausar e velocidades 1×, 2× e 4×.
- Exibição de consumo energético operacional, estoque e peças produzidas.

## Como executar

Abra `index.html` em um navegador moderno. Como os módulos usam JavaScript ES Modules, recomenda-se um servidor estático local:

```bash
python3 -m http.server 8080
```

Depois acesse `http://localhost:8080`.

## Próximas fases

1. **CPU 8086:** registradores, memória, flags, parser e interpretador.
2. **Automação:** sensores, atuadores e comunicação entre CPU e máquinas.
3. **Gerenciamento:** energia completa, economia, contratos, funcionários e manutenção.
4. **Campanha:** missões, tutorial, progressão e modo livre.
5. **Polimento:** animações, áudio, responsividade avançada, otimização e testes finais.

A Fase 2 já possui produção funcional local por máquina. A logística visual entre esteiras e máquinas será aprofundada junto à Fase 4 de automação.
