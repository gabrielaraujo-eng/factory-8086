# FACTORY 8086

Simulador industrial retrô de construção, produção e automação com uma CPU virtual inspirada no Intel 8086.

## Estado atual

- Fundação: construção, colisões, seleção, remoção, movimentação, rotação, energia, calendário, desgaste, menu mobile e autosave.
- Produção: cadeia de ferro, cobre, componentes mecânicos, componentes elétricos e peças processadas.
- CPU virtual: registradores, memória, flags, parser, terminal visual, pilha, sub-rotinas e execução passo a passo.
- Automação: mapa de I/O com sensor, motor, esteira e lâmpada.
- Logística inicial: materiais em trânsito nas esteiras com visualização no Canvas.
- Gerenciamento inicial: economia com histórico, contratos de peças, salários de funcionários, manutenção e pesquisa tecnológica.

## Limitações atuais

A logística ainda precisa conectar formalmente entradas e saídas entre máquinas específicas. Os sistemas de gerenciamento possuem regras funcionais iniciais, mas ainda precisam de painéis visuais dedicados. Campanha, tutorial, modo livre, áudio e polimento permanecem nas próximas etapas.

## Execução

```bash
python3 -m http.server 8080
```

Acesse `http://localhost:8080` em um navegador moderno.
