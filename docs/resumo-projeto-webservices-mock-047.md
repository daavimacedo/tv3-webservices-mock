# Resumo da conversa — WebServices Mock para TV 3.0 (funcionalidade 047)

> **Finalidade:** registrar as decisões, recomendações e entregáveis discutidos para orientar o Codex no VS Code durante o desenvolvimento do WebService mockado.  
> **Contexto:** Projeto TV 3.0, Meta 3.2, suíte de testes da camada de Codificação de Aplicações.  
> **Escopo:** `ST3_C_F_047 — TV 3.0 WebServices Filters for target applications`.  
> **Status:** planejamento e preparação documental; **não** há, nesta conversa, confirmação de que o servidor mock já tenha sido implementado ou validado.

## 1. Objetivo do trabalho

Criar um **servidor HTTP local mockado** que simule as operações relevantes do TV 3.0 WebServices para permitir desenvolver, depurar e exercitar aplicações de teste HTML5 no computador, antes de utilizá-las em um receptor TV 3.0 real.

O mock deverá:

- Reproduzir os contratos de requisição/resposta e os comportamentos necessários aos casos de teste da funcionalidade 047.
- Manter um estado controlável e reinicializável para representar aplicações registradas, filtros, execução, contexto de serviço, permissões e deep links pendentes.
- Oferecer exemplos e testes automatizados que permitam verificar a consistência da própria simulação.
- Permitir trocar a URL-base do mock pela URL do WebServices real **sem reescrever a lógica da aplicação cliente**.

**Distinção obrigatória:** o mock **não é o receptor sob teste (IUT)**. Um resultado `Pass` obtido contra respostas simuladas **não comprova conformidade** de um receptor. A validação de conformidade ocorrerá posteriormente no ambiente real.

## 2. Documentos recomendados para `docs/`

| Documento no repositório | Prioridade | Uso |
| --- | --- | --- |
| `norma-webservices-047.pdf` | Essencial | Recorte da ABNT NBR 25608:2025 com requisitos e contratos das APIs. |
| `ST3_C_TA_047.md` | Essencial | As 49 assertivas normativas da funcionalidade 047. |
| `ST3_C_TC_047.md` | Essencial | Casos de teste, pré-condições, estímulos e resultados esperados. |
| `manual-aplicacoes.md` | Essencial | Recorte ou cópia autorizada das diretrizes do manual da suíte, especialmente §§ 6.5.1–6.5.9. |
| `estudo-aplicacoes.txt` | Recomendado | Síntese das decisões e orientações discutidas nas reuniões sobre aplicações de teste. |
| `capitulo-4.pdf` | Recomendado | Seções 4.2 e 4.5, que contextualizam a arquitetura da AoP e os TV 3.0 WebServices. |

**Ordem de autoridade:** norma ABNT → assertivas → casos de teste → manual → materiais de contexto. Havendo divergências, registrar a diferença e consultar a fonte normativa; não inventar uma regra para solucioná-la.

### 2.1 Conteúdo do recorte normativo

Foi criado o arquivo **`norma-webservices-047.pdf`**, reunindo páginas originais da ABNT NBR 25608, em vez de entregar ao Codex toda a norma. O recorte contempla:

| Referência | Conteúdo | Papel no mock |
| --- | --- | --- |
| § 10.1 | BALD (*Broadcaster Application Location Description*) | Contextualizar o registro de aplicações-alvo sinalizadas pela radiodifusão. |
| § C.3 | Aspectos gerais/arquitetura dos WebServices | Contexto da interface HTTP. |
| § C.4 | Segurança e autorização | Tipos de clientes, permissões e tokens conforme requisitos aplicáveis. |
| § C.6.7.3; Tabela C.42 | Registro/redefinição de filtros | Criar ou atualizar aplicações-alvo. |
| § C.6.7.4; Tabela C.43 | Consulta das aplicações-alvo | Avaliar a correspondência de filtros com URLs. |
| § C.6.7.5; Tabela C.44 | Execução das aplicações-alvo | Modelar início, parada e prioridade. |
| § C.6.7.6; Tabela C.45 | Recuperação de deep links | Consultar e consumir deep links. |

A seção de segurança pode ser implementada por etapas, mas precisa orientar o desenho para não resultar em autenticação incompatível. Os contratos **exatos** (campos, query parameters, status HTTP, erros e restrições) devem ser conferidos nas tabelas, não inferidos deste resumo.

### 2.2 Materiais não prioritários para esta etapa

Não foi recomendado colocar inicialmente no contexto principal do Codex artigos sobre privacidade, audiência ou certificação, o livro integral *Programando em NCL*, a proposta geral da Meta 3 ou todas as transcrições de reuniões. Eles podem ser consultados conforme surja uma necessidade concreta.

O **código-base HTML5 apresentado por Derzu**, se estiver disponível no repositório da equipe, foi identificado como material adicional especialmente útil para a integração posterior das aplicações e da interface de resultados.

## 3. APIs a simular

| Método e rota (forma resumida) | Responsabilidade |
| --- | --- |
| `POST /tv3/register-target` | Registrar target application ou substituir seus filtros em um registro existente, conforme as regras de `targetId`. |
| `GET /tv3/target-apps` | Consultar aplicações-alvo compatíveis com os parâmetros/URL de consulta. |
| `POST /tv3/target-apps` | Simular solicitação de execução, parada e alterações de prioridade/foreground. |
| `GET /tv3/deep-link/{targetId}` | Recuperar o deep link pendente correspondente à aplicação e aplicar a semântica de consumo. |

O mock deverá implementar **estado**, não apenas respostas JSON fixas. Por exemplo, a substituição de filtros não deve acumular indevidamente os filtros anteriores, e um deep link consumido não deve permanecer disponível. A norma e os TCs devem determinar precisamente os erros e as condições de cada operação.

### 3.1 Estados e dependências relevantes

- Registro de target applications e seus filtros (`scheme`, `host`, `path`, conforme a norma).
- Identificadores de aplicação (`targetId`) e demais campos normativos.
- Aplicações sinalizadas via BALD antes de sua primeira execução, quando o cenário exigir.
- Correspondência e não correspondência entre URLs e filtros.
- Estado de execução e foreground/background.
- Deep links recebidos, pendentes, consultados e consumidos.
- Contexto de serviço DTV, tipo de cliente e condições de autorização, quando aplicáveis.
- Reinicialização do estado e preparação determinística de cada cenário.

## 4. Separação entre o comportamento normativo e as ferramentas de desenvolvimento

A arquitetura proposta mantém **dois conjuntos distintos de rotas**:

1. **Rotas normativas simuladas (`/tv3/...`)**: devem respeitar os contratos da ABNT NBR 25608.
2. **Controles administrativos do mock** (por exemplo, namespace separado `/__mock/...`): servem apenas ao desenvolvimento, para reinicializar o servidor, preparar aplicações e filtros, simular um estado de BALD/serviço, configurar permissões ou injetar condições de teste.

Esses controles **não são APIs oficiais da TV 3.0**, não devem ser apresentados como tal e não podem virar dependências obrigatórias das aplicações que depois usarão um receptor real.

Recomendou-se documentar todas as aproximações e decisões de implementação em `docs/decisoes-mock.md`, diferenciando claramente comportamento normativo, hipótese e limitação da simulação.

## 5. Casos de teste e rastreabilidade

O documento `ST3_C_TC_047.md` deve ser tratado como **catálogo de cenários** que o mock precisa possibilitar. Exemplos discutidos:

| TC | Necessidade de simulação (resumo de planejamento) |
| --- | --- |
| `ST3_C_TC_047_001_001` | Aplicação-alvo sinalizada pela BALD e registrada antes de sua primeira execução. |
| `ST3_C_TC_047_002_001` | Aplicação já registrada cujos filtros serão substituídos. |
| `ST3_C_TC_047_025_001` | Cenário de consulta sem aplicação-alvo correspondente. |
| `ST3_C_TC_047_027_001` | Aplicação registrada disponível para solicitação de início de execução. |
| `ST3_C_TC_047_048_001` | Cenário envolvendo deep link e sua disponibilidade/consumo; confirmar sequência e resultado exatos no TC. |

Essas descrições são **orientações resumidas**, não substituem os passos e resultados formais de cada TC. Para cada comportamento implementado, registrar a referência à norma, TA e TC correspondentes. Evitar que a simulação simplesmente devolva o resultado esperado sem modelar a condição que o produz.

## 6. Organização inicial sugerida

```text
tv3-webservices-mock/
├── AGENTS.md
├── README.md
├── docs/
│   ├── norma-webservices-047.pdf
│   ├── ST3_C_TA_047.md
│   ├── ST3_C_TC_047.md
│   ├── manual-aplicacoes.md
│   ├── estudo-aplicacoes.txt
│   ├── capitulo-4.pdf
│   ├── resumo-projeto-webservices-mock-047.md
│   └── decisoes-mock.md              # a criar/manter
├── src/                             # implementação do servidor
├── tests/                           # testes automatizados do mock
├── config/                          # parâmetros do ambiente
└── examples/                        # exemplos de chamadas HTTP/JSON
```

Os nomes dos arquivos de documentação são **sugestões de organização**; podem ser ajustados aos arquivos realmente presentes. O arquivo `AGENTS.md` fica na **raiz** para orientar o Codex em todo o repositório.

## 7. `AGENTS.md` criado nesta conversa

Foi criado o arquivo **`AGENTS.md`** com instruções permanentes para o Codex. Ele define, entre outros aspectos:

- Missão e escopo da funcionalidade 047.
- Hierarquia e uso das fontes documentais.
- Operações a simular, com obrigação de conferir os contratos exatos na norma.
- Separação entre APIs simuladas e controles administrativos.
- Regras de arquitetura, estado, configuração, tratamento de erros e segurança local.
- Orientações de codificação, testes, rastreabilidade e documentação.
- Fluxo de trabalho para analisar requisitos antes de alterar o código.

**Não substituir `AGENTS.md` por este resumo:** este documento registra o contexto e as decisões; `AGENTS.md` estabelece as instruções operacionais permanentes.

## 8. Tecnologia e integração

A recomendação inicial foi desenvolver o mock em **Node.js/JavaScript**, com servidor HTTP organizado por módulos. É uma **proposta técnica**, não um requisito da ABNT, motivada pela proximidade com as aplicações HTML5/JavaScript de teste.

O endereço do WebService deve ser configurável. Exemplo de desenvolvimento: `http://localhost:3000`. Esse endereço é ilustrativo e não um valor normativo. A lógica cliente deve poder apontar posteriormente para a implementação real do receptor.

## 9. Sequência recomendada de desenvolvimento

1. Disponibilizar os documentos relevantes na pasta `docs/` e manter `AGENTS.md` na raiz.
2. Pedir ao Codex uma **matriz normativa** por endpoint: parâmetros, headers, requisições, respostas, erros, permissões, transições de estado, referência de seção/tabela e TCs envolvidos.
3. Listar pontos que dependem do receptor real (BALD, Application Lifecycle Manager, plataforma proprietária, autorização e interação humana) e propor como simulá-los sem confundi-los com interfaces oficiais.
4. Implementar uma primeira versão funcional com **registro e consulta** de aplicações-alvo.
5. Acrescentar **execução simulada** e **ciclo de vida dos deep links**.
6. Implementar erros, permissões e cenários adicionais conforme a matriz e os TCs.
7. Adicionar testes automatizados, fixtures, exemplos HTTP e rotinas de reset de estado.
8. Integrar uma primeira aplicação HTML5 da suíte e manter a possibilidade de executar os mesmos testes contra o WebServices real.

A implementação deve ser incremental. Não se deve assumir que todos os TCs serão atendidos na primeira versão.

## 10. Solicitação inicial recomendada para o Codex

> Estou desenvolvendo um WebService mockado para apoiar a criação das aplicações de teste da funcionalidade `ST3_C_F_047 — TV 3.0 WebServices Filters for target applications`.
>
> Leia `AGENTS.md` e os documentos disponíveis em `docs/`, priorizando o recorte da ABNT NBR 25608, `ST3_C_TA_047.md` e `ST3_C_TC_047.md`.
>
> **Antes de programar**, produza uma matriz de endpoints, parâmetros, formatos JSON, códigos de erro, regras de estado, restrições e referências normativas. Identifique comportamentos que dependem de BALD, ALM, contexto do receptor ou autorização e proponha mecanismos de simulação separados das rotas `/tv3/...`.
>
> Depois apresente uma arquitetura modular e uma sequência de implementação incremental. Comece pelo registro e consulta, com estado determinístico, testes automatizados e exemplos de requisição. Documente simplificações e ambiguidades sem inventar requisitos. Mantenha a URL-base configurável e lembre que `Pass` no mock não comprova conformidade do receptor.

## 11. Artefatos já produzidos nesta conversa

- **`AGENTS.md`** — arquivo de instruções permanentes para o Codex, criado para ficar na raiz do projeto.
- **`norma-webservices-047.pdf`** — recorte pesquisável da norma, com as partes relevantes à funcionalidade 047 (34 páginas, conforme a entrega anterior).
- **`resumo-projeto-webservices-mock-047.md`** — este resumo, a ser armazenado em `docs/`.

**Ainda não produzidos nesta conversa:** implementação do servidor mock, suíte de testes automatizados do mock, matriz normativa completa e os arquivos recortados `manual-aplicacoes.md` e `capitulo-4.pdf` (o capítulo completo já existe nas fontes do projeto).

---

**Princípio central:** usar a norma para definir o comportamento, os TCs para definir os cenários que devem ser reproduzidos, o manual para orientar o desenvolvimento das aplicações e o mock somente como **infraestrutura de apoio**, jamais como evidência de conformidade de um receptor real.
