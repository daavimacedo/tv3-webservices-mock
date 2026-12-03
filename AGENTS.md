# AGENTS.md — TV 3.0 WebServices Mock (ST3_C_F_047)

## 1. Missão e escopo

Este repositório desenvolve um **servidor HTTP local mockado** para apoiar a criação, depuração e execução preliminar de aplicações de teste da suíte de conformidade da TV 3.0, na funcionalidade **ST3_C_F_047 — TV 3.0 WebServices Filters for target applications**.

O mock **não é o receptor sob teste (IUT)** e **não certifica conformidade**. Um resultado `Pass` obtido contra o mock demonstra, no máximo, que a aplicação de teste se comporta conforme as respostas simuladas. A confirmação de conformidade exige execução posterior contra uma implementação real da TV 3.0.

Prioridades iniciais:
1. Simular os contratos normativos de registro, consulta, execução e recuperação de deep links.
2. Reproduzir estados e pré-condições usados pelos casos de teste `ST3_C_TC_047`.
3. Permitir configurar a URL-base para trocar o mock pelo WebServices real sem reescrever a aplicação cliente.
4. Manter rastreabilidade de cada comportamento implementado à norma e aos casos de teste.

Não implementar funcionalidades de outras áreas da TV 3.0 sem solicitação explícita.

## 2. Fontes e ordem de autoridade

Consultar os arquivos em `docs/` **antes de programar ou alterar comportamentos**:

1. **ABNT NBR 25608:2025** — fonte normativa prioritária, especialmente seção 10.1 (BALD), contexto dos WebServices nas seções C.3 e C.4 e APIs C.6.7.3 a C.6.7.6, incluindo tabelas, restrições, exemplos e códigos de erro.
2. **`ST3_C_TA_047.md`** — assertivas que identificam os cenários normativos testáveis.
3. **`ST3_C_TC_047.md`** — casos de teste, estados iniciais, estímulos, ações e resultados esperados.
4. **Manual para a construção e manutenção da suíte de testes** — convenções para artefatos, aplicações, configuração, relatórios e código; priorizar as seções 6.5.1 a 6.5.9.
5. **`estudo-aplicacoes.txt`** e **`capitulo-4.pdf`**, se presentes — contextualização e decisões das reuniões; não têm precedência sobre a norma.

Os nomes acima podem variar conforme os arquivos disponíveis no repositório: localizar as fontes equivalentes e **não afirmar ter lido arquivos ausentes**.

Se houver divergência entre fontes, não resolver por suposição. Registrar a divergência, citar seção/tabela/TC e pedir decisão antes de introduzir comportamento incompatível com a norma. Exemplos informativos não substituem requisitos normativos.

Não transcrever extensos trechos protegidos da ABNT para documentação gerada; usar referências precisas e resumos técnicos.

## 3. Escopo das APIs

Modelar as seguintes operações, **confirmando os contratos exatos na norma** antes da implementação:

| Operação | Rota | Papel no mock |
| --- | --- | --- |
| Registro/redefinição | `POST /tv3/register-target` | Registrar uma target application e substituir seus filtros quando aplicável. |
| Consulta | `GET /tv3/target-apps` | Recuperar aplicações-alvo conforme parâmetros e filtros normativos. |
| Execução | `POST /tv3/target-apps` | Simular estados de início/parada e prioridade de apresentação. |
| Deep link | `GET /tv3/deep-link/{targetId}` | Consultar/consumir o deep link associado à aplicação. |

Não tratar esta tabela resumida como especificação completa de métodos, query parameters, headers, esquemas JSON, códigos HTTP ou códigos de erro. Todos esses detalhes dependem das tabelas normativas relevantes.

Para as rotas de consulta, diferenciar rigorosamente **HTTP status**, **código de erro da API** e **corpo da resposta**. Não inventar campos, códigos ou permissões.

## 4. Limites da simulação e arquitetura

Separar claramente:

- **API normativa simulada (`/tv3/...`)**: somente interfaces documentadas e seus contratos.
- **Controles administrativos de desenvolvimento**: preparação de fixtures, reset de estado, simulação de contexto de serviço, eventos do Application Lifecycle Manager, autorização e condições de falha. Usar namespace separado, como `/__mock/...`, desabilitado fora de desenvolvimento; **nunca apresentar essas rotas como parte da norma**.
- **Aplicações cliente de teste**: devem continuar capazes de consumir a implementação real, sem dependência dos controles administrativos.

O mock deve manter estado explícito por sessão/execução, de modo determinístico, abrangendo conforme necessário:

- registros de target applications, `targetId`, `displayName`, `canonicalName` e filtros;
- associação com o tipo de cliente, aplicação e serviço, quando exigida pelo cenário;
- estado de execução e prioridade/foreground, nos limites definidos pela norma;
- deep links pendentes e seu consumo;
- condições de autorização, acesso e falhas controladas;
- estado/limpeza da sessão simulada.

Preferir um armazenamento em memória com reset explícito na fase inicial. Criar uma interface de armazenamento para eventual evolução, mas **não presumir persistência** quando a norma prescrever memória volátil ou encerramento de sessão.

A BALD e o Application Lifecycle Manager podem ser **simulados por injeção de estado/eventos**, mas o mock não deve alegar que processou um sinal RF, executou realmente uma Broadcaster Application ou validou o receptor. Documentar essa diferença em cada cenário afetado.

Não disparar aplicações reais, processos do sistema operacional ou navegadores por solicitação do endpoint de execução, a menos que isso seja uma necessidade explicitamente aprovada e isolada do mock.

## 5. Regras de implementação

- Linguagem sugerida para o servidor: **JavaScript em Node.js**. Usar outra stack somente após justificar o motivo; a linguagem do servidor não é exigência normativa.
- Separar roteamento HTTP, validação, lógica de domínio, estado, fixtures e testes.
- Colocar configurações de ambiente (porta, host, URL-base, opções de logging) fora do código-fonte; evitar valores específicos de receptor hardcoded.
- Utilizar nomes de arquivos e diretórios em letras minúsculas e `kebab-case`; funções e variáveis JavaScript em `camelCase`; constantes globais em `UPPER_SNAKE_CASE`.
- Adotar indentação de **dois espaços** e identificadores/comentários em **inglês**, conforme convenções registradas no material da suíte.
- Manter módulos pequenos e legíveis; tratar erros de parsing, validação e estado explicitamente.
- Não mascarar respostas por conveniência: os testes devem conseguir enxergar status, headers e corpo retornados pelo mock.
- Evitar dependências e infraestrutura desnecessárias na primeira versão.
- **Não usar wrappers genéricos que alterem o comportamento HTTP sob teste** nas aplicações da funcionalidade 047; as requisições/respostas devem permanecer observáveis.

## 6. Rastreabilidade e critérios de aceitação

Antes de implementar um comportamento, registrar sua entrada em uma matriz de rastreabilidade (por exemplo, `docs/matriz-normativa.md`) com:

- seção/tabela/campo da ABNT NBR 25608;
- ID(s) `ST3_C_TA_047_YYY` e `ST3_C_TC_047_YYY_ZZZ` relacionados;
- condição inicial, requisição/estímulo, resposta/efeito esperado;
- estado da implementação: `implemented`, `partial`, `unsupported` ou `needs-clarification`;
- diferenças conhecidas entre mock e receptor real.

Para cada operação implementada:

1. Criar testes positivos, negativos e de transição de estado relevantes aos TCs.
2. Verificar forma do JSON, códigos, efeitos no estado e ausência de efeitos indevidos.
3. Testar isolamento e reset: a ordem dos testes não deve provocar falsos resultados.
4. Disponibilizar exemplos reproduzíveis de requisições e respostas, sem inventar contratos normativos.
5. Atualizar documentação e matriz de rastreabilidade junto do código.

Verificar especialmente, quando fundamentado pelos TCs/norma: substituição **não cumulativa** dos filtros, correspondência de URLs, registro pré-execução via BALD simulada, autorizações/restrições por tipo de cliente, transições de execução, consumo único de deep link e limpeza de estado volátil.

## 7. Disciplina de teste e vereditos

Distinguir sempre três níveis:

- **Teste unitário/integrado do mock**: comprova que o mock cumpre seu contrato implementado.
- **Teste da aplicação cliente contra o mock**: comprova que a aplicação executa o fluxo planejado naquele cenário simulado.
- **Teste de conformidade contra a IUT real**: único nível capaz de produzir evidência de conformidade do receptor.

Não transformar `Pass`, `Fail` ou `Skipped` retornados por uma aplicação executada contra o mock em declaração de conformidade da TV 3.0. Identificar claramente, em logs e relatórios de desenvolvimento, o uso de `mock` versus `real receiver`.

Não modificar um caso de teste ou relaxar uma assertiva apenas para fazer o mock ou uma aplicação passarem. Se um TC parecer inconsistente, abrir registro de dúvida com a referência.

## 8. Segurança e ambiente local

- Por padrão, servir apenas em `127.0.0.1`; acesso por LAN exige configuração explícita.
- Não colocar tokens reais, credenciais ou dados pessoais em fixtures, logs ou commits.
- Usar credenciais e contextos **fictícios** para simular condições de autenticação/autorização, preservando os formatos que a norma efetivamente estabelecer.
- Não desativar validações normativas por conveniência; simulações de bypass devem ser controles administrativos documentados.
- Evitar que endpoints administrativos sejam confundidos com APIs oficiais ou expostos em produção.
- Definir CORS, quando necessário ao desenvolvimento local, de forma configurável; não inferir que a política local corresponde à política normativa do receptor.

## 9. Fluxo obrigatório de trabalho do agente

Ao receber uma tarefa:

1. Identificar a API, TA(s) e TC(s) envolvidos.
2. Ler a fonte normativa e os casos correspondentes.
3. Resumir o comportamento exigido e indicar lacunas/ambiguidades.
4. Propor mudança mínima em código, fixtures, testes e documentação.
5. Implementar a mudança após esse enquadramento, quando a tarefa autorizar implementação.
6. Executar os testes disponíveis e registrar o resultado real (não declarar sucesso sem executar).
7. Informar arquivos alterados, cenários cobertos, limitações e próximos passos objetivos.

Se faltarem documentos ou detalhes essenciais, registrar o que está ausente e implementar somente o subconjunto que tem fundamento verificável. **Não inventar especificações ou afirmar que uma hipótese é normativa**.

## 10. Plano inicial de entregas

1. Inventário documental e matriz normativa das quatro APIs.
2. Servidor HTTP básico, configuração e testes de saúde **administrativos** (fora de `/tv3`).
3. Registro de target applications, substituição de filtros e consulta.
4. Simulação de execução e gerenciamento de deep links.
5. Fixtures e controles administrativos para os cenários da `ST3_C_TC_047`.
6. Cobertura dos erros, restrições de cliente e estados especiais previstos nos TCs.
7. Exemplos de integração com a aplicação HTML5 e guia de migração de URL-base para receptor real.

A cada etapa, preservar o escopo do mock: **fidelidade documentada aos contratos, comportamento determinístico e nenhuma alegação de conformidade da IUT**.
