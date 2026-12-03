# Matriz normativa — funcionalidade 047

Fonte prioritária: [ABNT NBR 25608:2025](norma-webservices-047.pdf). Referências usam a paginação impressa da norma. Documentos originais permanecem intactos. Este mock não é a IUT e não certifica conformidade.

## Contratos das quatro APIs

| Operação e referência | Entrada | Sucesso | Erros da API e condições | Estado do MVP |
| --- | --- | --- | --- | --- |
| POST /tv3/register-target — C.6.7.3.1, Tabela C.42, pp. 285–286 | JSON objeto; targetId opcional; displayName obrigatório no primeiro registro; canonicalName para stand-alone; filters com um ou mais objetos; scheme obrigatório, host/path opcionais | Objeto de aplicação no formato dos elementos de targetApps | 101 valores/JSON inválidos; 105 obrigatórios ausentes; 106 não local ou stand-alone sem suporte; 107 token stand-alone ausente/inválido/expirado; 200 falha de plataforma (C.6.7.3.5) | partial: somente associado simulado; 101/105 e estrutura comum |
| GET /tv3/target-apps[/<target-id>]?url=<url> — C.6.7.4.1, Tabela C.43, p. 288 | url obrigatório na query; target-id opcional no caminho; sem corpo definido | {targetApps: [...]} ou lista vazia; elementos: targetId, filters; displayName/running/priority opcionais conforme C.6.7.4.3; priority apenas em execução | 101 ID não registrado; 105 url ausente; 107 token exigido ausente/inválido/expirado | partial: consulta associada e comparação literal; sem autorização/HTTPS |
| POST /tv3/target-apps — C.6.7.5, Tabela C.44, pp. 290–291 | Forma 1: {url}; forma 2: {targetId, action?, priority?}; action start/stop; priority background/foreground | Objeto da aplicação com estado resultante; somente targetId implica start/foreground; prioridade padrão foreground | 101 valor/JSON inválido; 102 confirmação negada; 105 obrigatório ausente; 107 token; 200 plataforma; 400 rede; 401 transição de estado; 402 transição de prioridade; 403 URL sem alvo executável; 305 forma 2 com serviço não selecionado (C.6.7.5.3.2) | partial: execução associada simulada; condições de cenário; sem tokens/HTTPS/UI |
| GET /tv3/deep-link/<target-id> — C.6.7.6, Tabela C.45, p. 292 | target-id no caminho; somente cliente local e runtime correspondente; sem corpo/query definidos | {url}; consulta consome registro; armazenamento volátil e descarte no desligamento | 101 alvo não registrado; 106 não local/runtime incompatível; 107 token stand-alone; 404 sem chamada pendente | partial: contexto associado, URL pendente e consumo atômico; sem tokens/PRP |

canonicalName não integra a resposta definida pela Tabela C.43. Não o expor por dedução.

## Tratamento comum

| Referência | Regra | Estado |
| --- | --- | --- |
| C.3.2.1, pp. 203–204 | Sucesso HTTP 200; falha HTTP 404; Content-Type application/json; erro com error numérico e description string | implemented no transporte do MVP |
| C.3.2.2 | Omitir campos opcionais em vez de null | implemented; priority ausente em alvos parados |
| Tabela C.1, pp. 205–206 | 101/105 listam argumentos inválidos/ausentes ao final da descrição; rota não suportada gera 100 | implemented |
| C.3.3.2 | Um erro por resposta; prioridade de condições definida pela implementação | implemented; ver decisões |
| C.3.6, pp. 209–210 | Accept-Version ausente equivale a 2.0; API-Version em respostas; incompatibilidade gera 100 | implemented: versão maior 2 aceita; resposta 2.0 |
| C.3.7, pp. 212–213 | Percent-encoding dos parâmetros variáveis | partial: decodificação única de query/caminho; tolerância a valores não codificados não é requisito normativo |
| C.4.1.9, pp. 216–217 | Allow-Origin * nas respostas e OPTIONS com Allow-Methods/Allow-Headers | implemented nas duas APIs e erros /tv3 |
| C.4.1.7 | Identificação do ambiente depende da integração do receptor | partial: contexto injetado, não identidade real |
| C.4.1.6/C.4.1.8 | Não local requer HTTPS nas APIs permitidas; registro/deep link exclusivos de locais por HTTP | unsupported: sem transporte HTTPS ou clientes não locais |

## Rastreabilidade dos comportamentos do MVP

IDs TA/TC abaixo possuem prefixos ST3_C_TA_047_ e ST3_C_TC_047_. Todos os TCs com verificação HTTP suportada têm cobertura partial: não se executam RF, Ginga ou aplicações oficiais.

| ABNT / campo | TA | TC | Condição → estímulo → efeito | Estado / teste do mock | Diferença da IUT |
| --- | --- | --- | --- | --- | --- |
| C.42, targetId/displayName/filters | 004 | 004_001 | Cliente sem registro → POST válido → ID e filtros armazenados | partial / tests/http/target-apis.test.js | Identidade fictícia |
| C.42, substituição | 002 | 002_001 | Registro existente → POST com ID → substituir filtros integralmente | partial / target-apis.test.js | Sem aplicação executada |
| C.6.7.3.3 | 013 | 013_001–002 | Mesmo cliente → novo POST sem ID, inclusive após troca de serviço → mesmo ID | partial / target-apis.test.js | Vínculo só em memória, preservado durante o processo |
| C.42, scheme obrigatório | 003 | 003_001 | Filtro sem scheme → 105; não alterar estado | partial / target-apis.test.js | Sem RF |
| C.42, valores/JSON | 006 | 006_001–003 | ID inexistente, estrutura incorreta ou raiz não objeto → 101 | partial / target-apis.test.js | Sem aplicação cliente oficial |
| C.42, displayName obrigatório | 007 | 007_001 | Primeiro registro sem nome → 105 | partial / target-apis.test.js | Só associado |
| C.6.7.3.5, filtros iguais | 017 | 017_002 | Dois clientes distintos → filtros iguais aceitos → IDs distintos | partial / target-apis.test.js | Clientes injetados |
| C.43, compatibilidade | 018 | 018_001 | Filtros scheme/host/path → consulta → conjunto compatível literal | partial / target-apis.test.js | Sem algoritmo geral além do subconjunto documentado |
| C.43, target-id | 019, 020 | 019_001, 020_001 | Consulta com ID → restringir alvo ou 101 se desconhecido | partial / target-apis.test.js | Sem RF |
| C.43, url | 021 | 021_001 | Ausência de url → 105 | partial / target-apis.test.js | Sem RF |
| C.43, registros pela API | 023 | 023_001 | Dois associados elegíveis → listar ambos | partial / target-apis.test.js | Contexto fictício |
| C.43, lista vazia | 025 | 025_001–002 | Sem registros ou sem compatíveis → HTTP 200 com targetApps vazio | partial / target-apis.test.js | Sem RF |
| C.6.7.4.2 | 026 | 026_001 | Serviço A selecionado → omitir alvos associados a B sem removê-los | partial / target-apis.test.js | Serviço injetado |

Incremento 2: efeitos selecionados de BALD (TA 001) e remoção de associado da base privada (TA 010) agora têm simulação parcial. Remoções stand-alone (TA 011–012) e autorização continuam não implementadas. Execução e deep links foram acrescentados no incremento 3. Estados específicos dos 82 TCs estão em [cobertura-tcs.md](cobertura-tcs.md). Dúvidas ficam em [duvidas-normativas.md](duvidas-normativas.md).

## Incremento 2 — rastreabilidade e resultado

| Referência | TA / TC | Condição, estímulo e efeito | Estado | Limite da simulação |
| --- | --- | --- | --- | --- |
| 10.1 / Tabela 10, p. 80 | TA 001 / ST3_C_TC_047_001_001 | Fixture com targetApplication e controlCode explícito → ALM simulado registra nome/filtros por identidade → running false antes da primeira execução | partial / tests/http/lifecycle.test.js | Somente efeitos; sem XML, RF, Ginga ou execução AUTOSTART |
| C.6.7.3.3, p. 286 | TA 013 / ST3_C_TC_047_013_002 | Mesma identidade appId/serviceId, após desseleção/reseleção ou registro por BALD/API → preservar targetId | partial / tests/http/lifecycle.test.js | Vínculo em memória durante processo; precedência de atualização BALD não definida |
| C.6.7.4.2, p. 289 | TA 026 / ST3_C_TC_047_026_001 | A e B registrados em serviços distintos → seleção/desseleção/reseleção altera somente elegibilidade na consulta | partial / tests/http/lifecycle.test.js | Eventos administrativos substituem sintonia real |
| C.6.7.3.2, p. 286 | TA 010 / ST3_C_TC_047_010_001 | Remover app da base privada simulada → remover registro, filtros e vínculo; preservar outras apps | partial / tests/http/lifecycle.test.js | Incremento 3 acrescenta limpeza da chamada em memória; sem base privada real |

Os controles /__mock são não normativos, com esquema próprio, desabilitados fora de development e em listeners/pares que não sejam loopback. Nenhum cliente HTML5 oficial depende deles. Os contratos /tv3 e matcher literal permanecem os do MVP.

Validação do incremento 2: node --test, Node.js 24.22.1, em 2026-11-06: 75 testes aprovados, 0 falhas. Os 43 testes do MVP continuam aprovados. Controles de acesso adicionais são verificados em tests/unit/admin-access.test.js.

## Incremento 3 — enquadramento antes do código

| Referência | TA/TC (prefixo 047) | Estímulo e efeito esperado | Estado / limite |
| --- | --- | --- | --- |
| C.44 / C.6.7.5.1–2 | 027–029, 031, 034–036 | Operação por ID/URL; defaults start/foreground; refletir running/priority; 101/105/401/402/403 sem efeitos | partial / tests/http/execution-and-deep-links.test.js: máquina de estados em memória |
| C.44 / C.6.7.5.3 | 040–041 | Serviço não selecionado: forma 1 → 403; forma 2 → 305 | partial: contexto injetado |
| C.44 | 030, 033; NA 004 | Condições explícitas de confirmação negada, recursos e rede → 102/200/400 | partial: sem UI/rede/SO reais |
| C.45 / C.6.7.6.1 | 042, 044, 046 | Consultar alvo; 101 desconhecido, 106 contexto incompatível, 404 sem chamada; não consumir em erros | partial: somente clientes associados; tokens e não locais unsupported |
| C.6.7.6.3 | 048–049 | Ativação armazena última URL; consulta consome uma vez atomicamente; término de sessão descarta chamadas | partial: desligamento físico não simulado |
| C.6.7.3.2 | 010 | Remoção apaga registro/filtros/execução/chamadas sem alterar outras apps | partial: sem base privada real |

Seleção múltipla exige indicação administrativa explícita. Sem indicação, recurso de decisão indisponível no mock (200), não um código normativo específico de conflito. Detalhes de transições não especificadas e vínculo de runtime serão registrados nas dúvidas antes da ampliação de escopo.

Validação do incremento 3 (2026-11-06): node --test, Node.js 24.22.1: 112 aprovados, 0 falhas (75 casos/subtestes anteriores e 37 novos). Testes HTTP: tests/http/execution-and-deep-links.test.js; testes de estado/porta: tests/unit/execution-state.test.js. Erros da API continuam HTTP 404 com {error,description}; sucesso 200; headers/versionamento/CORS/OPTIONS preservados.
