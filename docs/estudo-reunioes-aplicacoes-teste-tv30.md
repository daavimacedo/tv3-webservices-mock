# Estudo das reuniões — Início do desenvolvimento das Aplicações de Teste da TV 3.0

Analisei as reuniões da equipe do CEFET e as reuniões semanais da Submeta 3.2 de 15/10/2026 e 05/11/2026, relacionando as discussões com o Manual da Suíte de Testes e com os nossos casos de teste da funcionalidade **ST3_C_F_047 — TV 3.0 WebServices Filters for Target Applications**.

A principal conclusão é que **já temos informações suficientes para começar a estruturar e programar nossas aplicações de teste em HTML5 e JavaScript**, mesmo que alguns componentes da infraestrutura ainda estejam em desenvolvimento.

As reuniões mostram uma evolução importante: o grupo saiu da discussão sobre como escrever as aplicações e passou a ter uma aplicação-base, uma organização de código, uma proposta de interface e um procedimento de integração com o repositório.

## 1. O que aprendemos em cada reunião

| Reunião | Principal contribuição para nossa implementação |
|---|---|
| **CEFET — Fase 4 (1)** | Exercício prático de criação da estrutura de uma aplicação e implementação inicial do `ST3_C_TC_047_001_001`. |
| **CEFET — Fase 4** | Análise da aplicação-base, organização dos TCs em funções JavaScript, apresentação dos resultados e discussão de logs. |
| **Submeta 3.2 — 15/10** | Demonstração da aplicação-base HTML5 e Companion, módulos reutilizáveis, cadastro de artefatos e geração de PCAPs. |
| **Submeta 3.2 — 05/11** | Definições sobre Git Flow, configurações, integração com o SGT e limitações dos ambientes de execução. |

## 2. Como uma aplicação de teste funciona

O primeiro conceito importante é que **um caso de teste e uma aplicação de teste são coisas diferentes**.

O TC descreve o procedimento que verifica determinada exigência normativa. A aplicação implementa esse procedimento, executa as verificações e apresenta o resultado.

Uma aplicação pode conter vários TCs. Isso evita criar dezenas de aplicações praticamente idênticas.

### Fluxo conceitual de execução

```text
                  TESTADOR
      Prepara o receptor, sinaliza o serviço
                 e inicia o teste
                       |
                       v
          APLICAÇÃO PRINCIPAL HTML5/JS
        Organiza e executa casos de teste
           TC 001 | TC 002 | TC 003
                       |
                       v
           RECEPTOR TV 3.0 SOB TESTE
        WebServices, Application Lifecycle
           Manager e demais funções
                       |
                       v
                   RESULTADOS
             Pass | Fail | Skipped
```

A aplicação não precisa implementar o funcionamento interno do receptor. Ela precisa provocar uma situação e verificar se o receptor responde conforme a norma.

No nosso caso, grande parte disso será realizada por requisições HTTP ao TV 3.0 WebServices, análise de respostas JSON e verificação do estado das aplicações-alvo.

## 3. Aplicação principal e aplicação auxiliar

As reuniões do CEFET esclareceram uma dúvida recorrente: **nem todo teste precisa de uma aplicação auxiliar**.

| Tipo | Responsabilidade | Exemplo na funcionalidade 047 |
|---|---|---|
| **Principal** | Executar os procedimentos, verificar as respostas e determinar Pass/Fail. | Aplicação HTML5 que consulta `/tv3/target-apps` e verifica o JSON recebido. |
| **Auxiliar** | Participar do cenário como objeto ou recurso necessário à verificação. | Uma Broadcaster Application registrada como target application na BALD. |
| **Script auxiliar** | Fornecer recursos externos à aplicação principal, quando necessário. | Um script Python para preparar ou controlar algum serviço externo de teste. |

No exercício prático do CEFET, foi escolhido justamente o nosso `ST3_C_TC_047_001_001`.

A estratégia discutida foi ter uma aplicação principal com `AUTOSTART` e uma aplicação auxiliar com `PRESENT`, sinalizada na BALD com informações de `targetApplication`.

A principal consulta a API para verificar se a auxiliar foi registrada corretamente, mesmo sem ter sido executada.

Essa é uma escolha especialmente boa para começar porque a auxiliar pode ser muito simples. O comportamento principal que estamos verificando pertence ao **Application Lifecycle Manager**, não ao código da aplicação auxiliar.

## 4. A aplicação-base apresentada por Derzu

Esse foi um dos pontos mais importantes da reunião de 15/10.

Derzu apresentou uma implementação inicial de uma aplicação HTML5 que já possui boa parte da estrutura visual e operacional necessária para a suíte.

Ela foi desenvolvida em duas versões:

- **Broadcaster Application HTML5:** para execução no receptor, mantendo a interface em proporção 16:9.
- **Companion Application HTML5:** para execução em outro dispositivo, com interface responsiva.

As versões compartilham conceitos e componentes reutilizáveis.

### Como é a interface da aplicação

O esquema abaixo é um **exemplo ilustrativo**, não uma captura da implementação real:

```text
+---------------------------------------------------------------+
| TV 3.0 Conformance Test Suite                         [HTML5] |
+------------------------------+--------------------------------+
| InformationBox               | ResultsBox                     |
|                              |                                |
| ST3_C_TC_047_001_001         | 047_001_001       Pass         |
| Verify target application    | 047_002_001       Fail         |
| registration before first    | 047_003_001       Skipped      |
| execution.                   |                                |
|                              | Resultados podem ser paginados |
| Tester Actions:              |                                |
| 1. Select test service       |                                |
| 2. Wait for test execution   |                                |
| 3. Observe result            |                                |
+------------------------------+--------------------------------+
| NotificationBar                                               |
| Checking target application URL filters...                    |
+---------------------------------------------------------------+
```

A interface real também prevê botões de interação, apresentação opcional de conteúdo multimídia, acompanhamento de progresso e QR Code para representação dos resultados.

Os módulos mais relevantes para nós são:

| Módulo | Função |
|---|---|
| `InformationBox` | Exibir ID, pré-condições e ações do TC. |
| `ResultsBox` | Exibir os vereditos Pass, Fail e Skipped. |
| `NotificationBar` | Informar o progresso da execução. |
| `ButtonsBox` | Disponibilizar controles de interação para o testador. |

**Minha recomendação é reutilizar essa aplicação-base**, em vez de programar toda a interface do zero.

A discussão posterior do CEFET indica que esse código-base já havia sido disponibilizado no repositório. Entretanto, não tive acesso à versão atual do código, então ainda precisamos conferir os nomes reais das funções e os contratos dos módulos antes de integrá-los.

## 5. Organização do código e estrutura dos diretórios

O Manual define uma organização comum para todas as aplicações. Para uma Broadcaster Application HTML5, a estrutura inicial esperada é semelhante a esta:

```text
applications/
├── st3-c-3ghapp-xxx/
│   ├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── main.js                 # E lógica de testes
│   ├── index.html
│   └── README.md
└── st3-c-3ghapp-xxx-aux-001/

common/                            # Módulos compartilhados
configuration/                     # Parâmetros do ambiente/receptor
scripts/                           # Scripts Python, quando aplicáveis
xmls/                              # Sinalização, como BALD
```

`xxx` representa um identificador que ainda precisa ser reservado nas planilhas do projeto. A estrutura é simplificada para destacar nossos arquivos.

Na reunião do CEFET foi comentada a possibilidade de separar as definições dos casos e suas funções em arquivos JavaScript diferentes. A aplicação-base de Derzu já seguia uma organização próxima disso: um arquivo com os dados dos testes e outro com as funções que implementam as verificações.

Essa separação é especialmente interessante para a funcionalidade 047.

Por exemplo, poderíamos organizar a lógica em arquivos agrupados pelas operações de registro, consulta, execução e leitura do deep link. Isso é uma **proposta de organização interna**, não uma estrutura adicional obrigatória do Manual.

### Regras de codificação que precisamos respeitar

O Manual determina indentação de dois espaços, identificadores e comentários em inglês, constantes globais em `UPPER_SNAKE_CASE`, variáveis e funções JavaScript em `camelCase` e funções declaradas com `const` e arrow functions.

Também estabelece que os nomes de arquivos e diretórios devem usar letras minúsculas e `kebab-case`.

Essas regras apareceram explicitamente no exercício prático do CEFET, quando Joel revisou a primeira implementação JavaScript do nosso TC.

## 6. Como implementar um TC em JavaScript

No modelo apresentado por Derzu, a aplicação possui uma coleção de TCs. Cada TC contém informações como ID, tipo de execução, ações e referência à função que realizará o teste.

A implementação de cada caso pode ser uma função assíncrona específica.

Para compreender o funcionamento, considere este exemplo conceitual:

```javascript
const runTargetRegistrationTest = async () => {
  const response = await fetch(testUrl);

  if (!response.ok) {
    return "Fail";
  }

  const data = await response.json();

  const targetFound = data.targetApps.some(
    (app) => app.displayName === expectedName
  );

  return targetFound ? "Pass" : "Fail";
};
```

Esse código é apenas um exemplo didático. Ele não implementa integralmente o `TC_047_001_001` e ainda não está integrado à aplicação-base.

Na implementação real, também precisaremos verificar os filtros, o estado `running`, a estrutura e os demais campos exigidos pelo TC, além de tratar exceções e apresentar o resultado usando o contrato real do `ResultsBox`.

Há ainda um detalhe importante do Manual: **o módulo comum `TV30WebServices` não deve ser utilizado por aplicações cujo objetivo é testar diretamente essas APIs**. Como a funcionalidade 047 verifica o próprio TV 3.0 WebServices, precisamos preservar a requisição e a resposta que estão sob teste, sem utilizar um módulo que possa ocultar ou alterar esse comportamento.

## 7. Arquivos de configuração e parâmetros do receptor

Na reunião de 05/11, Joel perguntou como lidar com valores necessários à aplicação, mas que dependem do receptor ou de etapas anteriores, como a URL do WebServices e os tokens de acesso.

Marcelo Moreno orientou que esses valores sejam colocados nos arquivos de configuração, evitando hardcode.

Isso significa separar duas categorias de dados:

| Dados definidos pelo próprio teste | Dados configuráveis pelo testador |
|---|---|
| URL de deep link usada como estímulo normativo | Endereço/porta do WebServices, quando variável |
| Filtros esperados | Token válido obtido previamente, quando exigido |
| `displayName` esperado | Endereço do servidor de teste |
| Códigos e comportamentos esperados | Parâmetros específicos do ambiente de execução |

Não devemos transformar todos os dados do TC em configurações. O Manual orienta que os valores definidos pelo próprio cenário continuem no código ou nos artefatos, deixando a configuração para as exceções relacionadas ao ambiente ou ao receptor.

Outro alinhamento importante: **a primeira versão das aplicações deve executar os TCs sequencialmente**. A seleção individual de testes foi discutida, mas ficou como possibilidade de evolução posterior, não como requisito imediato.

## 8. O papel dos PCAPs e da BALD

Para a nossa funcionalidade, esse é um dos pontos técnicos mais importantes.

Nos testes que utilizam Broadcaster Applications, não basta abrir um `index.html` no navegador do computador. O receptor precisa receber a sinalização correspondente e reconhecer o contexto das aplicações.

Na reunião de 15/10, Marcelo explicou que a geração dos PCAPs estava sendo centralizada com apoio de Pedro Campos e de uma ferramenta chamada DTV+ Kit.

O fluxo discutido foi:

```text
     ESPECIFICAÇÃO DO CENÁRIO DE TESTE
     Aplicações, controlCode, filtros,
            metadados necessários
                     |
                     v
      CONFIGURAÇÃO YAML DO DTV+ KIT
     Parâmetros para gerar sinalização
                     |
                     v
          GERAÇÃO DOS XMLs E PCAP
       Sinalização e dados transmitidos
                     |
                     v
         EXECUÇÃO NO RECEPTOR
       Receptor recebe o fluxo e
       disponibiliza as aplicações
```

Para o `TC_047_001_001`, precisaremos de uma BALD que sinalize adequadamente a aplicação principal e a aplicação auxiliar.

Há um detalhe de documentação registrado na reunião: Marcelo esclareceu que a extensão normativa da BALD não deve ser simplesmente substituída por `.xml`, apesar de o Manual ainda apresentar exemplos genéricos com essa extensão.

Outro ponto: os assets de mídia volumosos devem ser armazenados separadamente, e não incorporados aos commits do GitLab. Os arquivos de código e os documentos de sinalização seguem a organização do repositório.

## 9. Ambientes de execução e limitações atuais

A reunião de 05/11 diferenciou bem os dois ambientes de desenvolvimento.

**HTML5:** as aplicações básicas podem ser executadas e depuradas em um navegador convencional. Entretanto, uma validação real das APIs da TV 3.0 depende de um receptor ou ambiente que efetivamente implemente essas APIs.

**NCL 4:** ainda existiam dificuldades para validar aplicações na especificação completa da TV 3.0. Richelieu estava utilizando ambientes Docker e comparando implementações existentes, mas os runtimes disponíveis eram predominantemente voltados à TV 2.x. Marcelo discutiu consultar a MOPA para obter um ambiente mais próximo da implementação necessária.

Isso reforça minha recomendação de começar nossa implementação em HTML5, porque conseguimos desenvolver e verificar uma parte relevante da lógica antes da integração completa.

É essencial distinguir dois tipos de validação:

- **Teste local com mock:** verifica se nossa aplicação constrói requisições e interpreta respostas conforme esperado.
- **Teste de conformidade no receptor:** verifica se a implementação real da TV 3.0 apresenta o comportamento exigido pela norma.

Uma resposta simulada nunca poderá ser usada como evidência de conformidade do receptor.

---

## 10. Aplicando tudo isso à nossa funcionalidade 047

Considerando que já temos os TCs escritos, proponho uma estratégia de implementação progressiva, reutilizando aplicações sempre que isso não comprometer o isolamento dos cenários.

| Grupo de TCs | Função central da aplicação | Recursos que provavelmente serão necessários |
|---|---|---|
| `047_001–017` | Registro e redefinição de filtros | Principal HTML5, aplicações-alvo auxiliares e BALD conforme cada cenário |
| `047_018–026` | Consulta de aplicações por URL | Principal HTML5, registros conhecidos e diferentes filtros |
| `047_027–041` | Execução e controle de target applications | Principal HTML5 e aplicações auxiliares cujo ciclo de vida seja observável |
| `047_042–049` | Consulta e consumo de deep links | Aplicações que acionem e recebam deep links, possivelmente com papéis diferentes conforme o TC |

Isso não significa que teremos obrigatoriamente quatro aplicações. A quantidade deve ser decidida a partir dos estados, dependências e meios de execução de cada TC.

### Primeiro TC que devemos implementar

**ST3_C_TC_047_001_001** — *Automatic*.

**Objetivo:** registro automático de uma target application sinalizada na BALD antes da primeira execução.

**Comportamento da aplicação principal:**

1. Consultar `GET /tv3/target-apps` com a URL compatível com a aplicação auxiliar.
2. Verificar que a resposta possui a estrutura JSON esperada.
3. Localizar a aplicação auxiliar registrada.
4. Conferir `displayName` e os filtros sinalizados na BALD.
5. Verificar que `running` é `false`.
6. Apresentar o veredito final com os módulos comuns da suíte.

A aplicação auxiliar não precisa executar lógica complexa para esse primeiro TC. Seu papel é existir como alvo sinalizado, sem iniciar sua execução.

A primeira versão também deve tratar respostas incorretas, erros HTTP, falhas na interpretação do JSON e impossibilidade de localizar a aplicação auxiliar. Isso ajudará a diferenciar falhas de conformidade de problemas de infraestrutura ou preparação do teste.

## 11. Plano de implementação recomendado

1. **Obter e inspecionar a aplicação-base.** Conferir a versão mais recente do modelo HTML5, os módulos comuns, os contratos das funções e as interfaces disponibilizadas no GitLab.
2. **Reservar os identificadores.** Cadastrar a aplicação principal, a auxiliar, o PCAP e os documentos de sinalização necessários nas planilhas do projeto.
3. **Criar a estrutura do primeiro TC.** Preparar `index.html`, `main.js`, função do teste, README e as dependências necessárias, reaproveitando o modelo compartilhado.
4. **Implementar a lógica do `TC_047_001_001`.** Fazer a consulta HTTP, validar o JSON, os filtros, `displayName` e `running`, e produzir o veredito.
5. **Validar localmente e depois integrar.** Testar a lógica com respostas simuladas, receber o PCAP apropriado e executar no ambiente de TV 3.0 disponível.
6. **Expandir para os demais TCs.** Reutilizar a aplicação principal nos casos compatíveis, acrescentando auxiliares e novos artefatos apenas quando necessários.

### O que ficou definido e o que ainda exige confirmação

| Questão | Situação conforme as reuniões |
|---|---|
| Estrutura do repositório | Definida no Manual |
| Aplicação-base HTML5 e Companion | Protótipos apresentados |
| Padrão de interface e resultados | Definido conceitualmente, com implementação inicial |
| Fluxo Git | Branch a partir de `develop`, merge request e revisão |
| Configurações por ambiente | Orientação estabelecida |
| Identificadores dos nossos artefatos | Precisam ser reservados |
| API exata dos módulos comuns | Conferir no código disponível |
| PCAP do primeiro TC | Necessidade identificada; disponibilidade final não verificada |
| Validação em runtime NCL 4 | Dependia de avanços no ambiente de execução |

## Conclusão

O estudo das reuniões nos permite mudar a forma de pensar nessa fase.

Antes estávamos descrevendo o que uma aplicação deveria fazer. Agora precisamos **transformar os passos internos dos TCs em funções de código executáveis**, conectadas à infraestrutura e aos componentes reutilizáveis da suíte.

Para a funcionalidade 047, o caminho mais eficiente é começar por uma Broadcaster Application HTML5, implementar o `ST3_C_TC_047_001_001` e usar essa primeira implementação para aprender a estrutura real dos módulos, a construção de requisições, a apresentação de resultados e a integração com os artefatos de sinalização.

Depois, expandimos o mesmo projeto para outros TCs que compartilhem as mesmas condições.

**O próximo passo mais produtivo é trabalhar com o código da aplicação-base HTML5 que Derzu apresentou e disponibilizou no GitLab.** Assim podemos construir nosso primeiro teste sobre a estrutura real do projeto, em vez de inventar interfaces que talvez precisem ser refeitas.

Como apoio à consulta dos documentos e comentários compartilhados, a integração com o Google Drive também pode facilitar as próximas revisões, caso o grupo mantenha esses materiais lá.
