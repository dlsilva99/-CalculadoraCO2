# Calculadora de Emissão de CO₂

Uma aplicação web interativa para calcular e comparar emissões de CO₂ entre diferentes modos de transporte.

## Funcionalidades

- **Cálculo automático de distância** entre cidades brasileiras
- **Comparação de emissões** por modo de transporte (bicicleta, carro, ônibus, caminhão)
- **Cálculo de créditos de carbono** para compensação
- **Interface responsiva** e acessível

## Arquitetura

### Estrutura de Arquivos

```
CalculadoraCO2/
├── index.html              # Página principal
├── css/
│   └── style.css          # Estilos da aplicação
├── js/
│   ├── routes-data.js     # Dados de rotas e cidades (RoutesDB)
│   ├── config.js          # Configuração global (AppConfig)
│   ├── calculator.js      # Lógica de cálculos
│   ├── ul.js              # Funções de UI (renderização)
│   └── app.js             # Orquestração principal
├── .vscode/
│   └── launch.json        # Configuração do debugger (Edge)
├── .gitignore
└── README.md
```

### Módulos JavaScript

#### `routes-data.js`
Expõe `window.RoutesDB` com:
- `routers` — array de rotas entre cidades
- `getAllCities()` — retorna lista de cidades ordenada (pt-BR)
- `findDistance(origin, destination)` — busca bidirecional com normalização

#### `config.js`
Expõe `window.AppConfig` com:
- `emissionFactors` — fatores de CO₂ por modo de transporte
- `defaultTransport` — modo padrão
- `decimals` — precisão de arredondamento

#### `calculator.js`
Expõe `window.Calculator` com:
- `calculateEmission(distanceKm, mode)` — emissão em kg CO₂
- `calculateAllModes(distanceKm)` — comparativo de todos os modos
- `calculateSavings(emission, baseline)` — economia vs. carro
- `calculateCarbonCredits(emissionKg)` — créditos (tCO₂e)
- `estimateCreditPrice(credits)` — preço em R$

#### `ul.js`
Expõe `window.UI` com:
- `showElement(id)` / `hideElement(id)` — controle de visibilidade
- `renderResults()` — renderiza seção de resultados
- `renderComparison()` — renderiza tabela comparativa
- `renderCarbonCredits()` — renderiza seção de créditos
- `scrollToElement()` — scroll suave

#### `app.js`
Orquestra toda a aplicação:
- Inicializa módulos
- Captura submit do formulário
- Valida entradas
- Coordena cálculos
- Renderiza resultados

## Como Usar

1. **Abrir localmente:**
   - Abra `index.html` em um navegador (Edge, Chrome, Firefox, etc.)
   - Ou use F5 no VS Code com Live Server

2. **Fazer um cálculo:**
   - Digite duas cidades brasileiras (ex: "São Paulo, SP")
   - Distância será preenchida automaticamente
   - Selecione modo de transporte
   - Clique "Calcular Emissão"

3. **Debugar no VS Code:**
   - Pressione F5 (usa `launch.json` para Edge)
   - Ou selecione "Run > Start Debugging"

## Dados de Rotas

Cidades incluídas:
- São Paulo, SP
- Rio de Janeiro, RJ
- Belo Horizonte, MG
- Curitiba, PR
- Porto Alegre, RS

Adicione mais rotas editando `js/routes-data.js`.

## Fatores de Emissão

Padrão (kg CO₂/km):
- Bicicleta: 0
- Ônibus: 0.089
- Carro: 0.192
- Caminhão: 0.27

Configure em `js/config.js`.

## Créditos de Carbono

Preço estimado: R$ 50 por tCO₂e (tonelada)
Edite `js/calculator.js` para ajustar.

## Desenvolvido por

Daniel Silva usando GitHub Copilot
