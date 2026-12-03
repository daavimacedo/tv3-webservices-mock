# TV 3.0 WebServices Mock — ST3_C_F_047

Servidor local para desenvolver e depurar aplicações HTML5 da funcionalidade 047. **É um mock, não a IUT. Pass no mock não comprova conformidade de um receptor TV 3.0.**

## Requisitos e instalação

- Node.js 22 ou superior com bibliotecas nativas; validado neste ambiente com Node.js 24.22.1.
- npm é opcional, usado somente como atalho para os scripts do package.json.
- Nenhuma dependência externa, compilação, banco ou instalação de pacotes é necessária. Não é necessário executar npm install.

No diretório deste projeto:

```powershell
node --version
node src/server.js
```

Alternativa com npm disponível:

```powershell
npm start
```

Neste ambiente Windows, node e npm não estavam no PATH. Foi utilizado o runtime já instalado, sem instalar pacotes:

```powershell
$nodeExecutable = "C:/Users/mts_d/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node.exe"
& $nodeExecutable src/server.js
# Em outro terminal, ou após encerrar o servidor:
& $nodeExecutable --test
```

Esse caminho é específico do ambiente; com Node no PATH, use os comandos curtos acima.

O endereço padrão é http://127.0.0.1:44642. O log de início informa a URL efetiva e identifica o ambiente como mock. Ctrl+C encerra o servidor. Reiniciar o processo perde os registros em memória.

## Configuração

Defaults em config/development.json; variáveis de ambiente têm precedência:

| Variável | Padrão | Uso |
| --- | --- | --- |
| MOCK_HOST | 127.0.0.1 | Bind local; outro endereço exige configuração explícita |
| MOCK_PORT | 44642 | Porta entre 0 e 65535; 0 permite porta efêmera |
| MOCK_APP_ID | mock-app-a | Identidade fictícia do cliente associado representado pela instância |
| MOCK_SERVICE_ID | mock-service-a | Serviço ao qual esse cliente está associado |
| MOCK_CURRENT_SERVICE_ID | mock-service-a | Serviço selecionado; string vazia representa nenhum |
| NODE_ENV | development | Controles administrativos só existem no valor development |
| LOG_LEVEL | info | info, error ou silent |

Exemplo PowerShell, com serviço associado e selecionado explicitamente consistentes:

```powershell
$env:MOCK_HOST = "127.0.0.1"
$env:MOCK_PORT = "3000"
$env:MOCK_APP_ID = "example-app"
$env:MOCK_SERVICE_ID = "example-service"
$env:MOCK_CURRENT_SERVICE_ID = "example-service"
node src/server.js
```

As variáveis permanecem na sessão do shell. Os exemplos seguintes pressupõem os defaults; ajuste a URL-base se alterar a porta.

## APIs implementadas

- POST /tv3/register-target: registro associado, ID gerado e substituição não cumulativa dos filtros.
- GET /tv3/target-apps?url=...: consulta por URL.
- GET /tv3/target-apps/<target-id>?url=...: restrição adicional por ID no caminho.
- POST /tv3/target-apps: execução/prioridade simuladas por ID ou ativação por URL.
- GET /tv3/deep-link/<target-id>: recuperação e consumo único da URL pendente.
- OPTIONS nas rotas acima, sem mutação de estado.

HTTP de sucesso é 200. Falhas usam HTTP 404 e JSON com error numérico e description textual. O código da API não deve ser confundido com HTTP status. JSON e API-Version: 2.0 aparecem nas respostas normativas; CORS permite origem *. Accept-Version ausente equivale a 2.0; versões com maior 2 são aceitas; versões incompatíveis retornam erro 100.

Cada instância mantém múltiplas aplicações associadas e serviços fictícios, com um cliente ativo para os pedidos de registro. As variáveis de ambiente definem o cliente/serviço iniciais. O executor pode carregar fixtures e selecionar uma identidade do catálogo pelos controles de desenvolvimento. Não há header ou parâmetro especial de identidade em /tv3. Isso não implementa identificação/autorização real do receptor.

## Exemplos HTTP reproduzíveis

Execute na raiz do projeto, com o servidor iniciado e sem registros anteriores. curl.exe evita o alias Invoke-WebRequest do Windows PowerShell. Os arquivos JSON evitam problemas de escape de aspas entre shells.

Saúde administrativa (não faz parte da TV 3.0):

```powershell
curl.exe -i http://127.0.0.1:44642/__mock/health
```

Resposta: HTTP 200 com {"mode":"mock","status":"ok"}. Essa rota não existe fora de development, exige listener/par loopback, verifica Host, rejeita Origin e não habilita CORS administrativo.

Registrar o cliente associado:

```powershell
curl.exe -i -X POST http://127.0.0.1:44642/tv3/register-target -H "Content-Type: application/json" -H "Accept-Version: 2.0" --data-binary "@examples/register-target.json"
```

Na primeira inscrição de uma instância limpa, HTTP 200:

```json
{
  "targetId": "target-1",
  "displayName": "Mock 047 Target",
  "filters": [
    { "scheme": "https", "host": "target.example", "path": "/deep-link-test" },
    { "scheme": "MyTargetApp" }
  ],
  "running": false
}
```

Consultar por URL, com percent-encoding dos parâmetros:

```powershell
curl.exe -i --get http://127.0.0.1:44642/tv3/target-apps --data-urlencode "url=https://target.example/deep-link-test"
curl.exe -i --get http://127.0.0.1:44642/tv3/target-apps/target-1 --data-urlencode "url=MyTargetApp://screen/about"
```

Ambas retornam HTTP 200 com targetApps contendo o objeto registrado. A consulta por ID continua exigindo uma URL compatível.

Substituir todos os filtros, preservando ID e nome:

```powershell
curl.exe -i -X POST http://127.0.0.1:44642/tv3/register-target -H "Content-Type: application/json" --data-binary "@examples/replace-filters.json"
curl.exe -i --get http://127.0.0.1:44642/tv3/target-apps --data-urlencode "url=https://target.example/deep-link-test"
curl.exe -i --get http://127.0.0.1:44642/tv3/target-apps --data-urlencode "url=updated047://screen/about"
```

A atualização retorna HTTP 200 com targetId target-1, o mesmo displayName, filters igual a [{"scheme":"updated047"}] e running false. A consulta pela URL antiga retorna HTTP 200 com {"targetApps":[]}; a nova retorna o registro atualizado. Repetir registro sem targetId para o mesmo cliente também preserva o identificador e substitui a lista (C.6.7.3.3).

Erro por campo obrigatório ausente:

```powershell
curl.exe -i http://127.0.0.1:44642/tv3/target-apps
```

Resposta: HTTP 404 com {"error":105,"description":"Missing argument(s): url"}. ID não registrado gera 101. Rota/método não implementado gera 100. As descrições são decisões do mock; os números e condições aplicáveis estão na matriz normativa.

Preflight:

```powershell
curl.exe -i -X OPTIONS http://127.0.0.1:44642/tv3/register-target -H "Origin: http://localhost:8080" -H "Access-Control-Request-Method: POST" -H "Access-Control-Request-Headers: Content-Type, Accept-Version"
```

## Testes e isolamento

```powershell
node --test
```

Ou, se npm estiver disponível:

```powershell
npm test
```

Os testes HTTP usam node:http e verificam diretamente status, headers e corpo. Cada caso principal cria servidor em porta efêmera, armazenamento e contexto próprios. Não há dependência de receptor ou Internet.

- tests/http/cli.test.js: inicialização real do CLI e exemplos de requisição documentados.
- tests/http/execution-and-deep-links.test.js: transições, defaults, condições, sessão, consumo atômico com 24 consultas concorrentes e limpeza por remoção.
- tests/unit/execution-state.test.js: máquina de estados e separação/atomicidade do armazenamento.
- tests/http/lifecycle.test.js: BALD/ALM simulado, eventos, identidade, remoção, validação integral de fixtures, reset e requisições pendentes.
- tests/unit/admin-access.test.js: restrições de listener, par e Host, incluindo IPv6.
- tests/http/target-apis.test.js: registro, substituição, identidade, filtros, listagem, serviço, erros, headers, versão, CORS e reset. Nomes indicam TCs relacionados e cobertura parcial.
- tests/unit/state-and-config.test.js: cópias defensivas, configuração e proteção contra contextos não implementados.
- tests/helpers/http-fixture.js: montagem/limpeza dos cenários de desenvolvimento.

Validação em 2026-11-06: node --test com Node.js 24.22.1 — **112 testes passaram, 0 falharam** (75 casos/subtestes anteriores e 37 novos).

Resultado executado e limitações por TC: [docs/cobertura-tcs.md](docs/cobertura-tcs.md). Não são execuções oficiais dos 82 TCs.

createMockServer aceita store e receiver injetados. createMemoryStore expõe reset() e remoção por identidade; createReceiverContext mantém catálogo e expõe reset(), setClient(), selectService() e leituras defensivas. createLifecycle coordena catálogo, registro e eventos. POST /__mock/reset oferece o reset completo em HTTP. Esses controles são de desenvolvimento, nunca dependências das aplicações HTML5 oficiais. O executor deve coordenar os cenários sequencialmente; pedidos recebidos capturam sua identidade e são invalidados se o vínculo for removido ou resetado.


## Incremento 2: BALD/ALM e serviços simulados

A fixture representa somente os efeitos relevantes da sinalização. Não é BALD XML, não é validada contra XSD, não processa PCAP/RF e não executa a aplicação. O cenário em fixtures/scenarios/two-services.json declara dois serviços:

- service-a: principal urn:mock:main-a sem targetApplication e alvo urn:mock:target-a com displayName Target A.
- service-b: alvo urn:mock:target-b com displayName Target B.

Ambos os alvos têm filtro https / target.example / /deep-link-test. O catálogo começa também com o cliente fictício definido na configuração. Carregar a fixture não altera o serviço selecionado nem o cliente ativo e cria novos alvos com running false, preservando estado de registros existentes.

Cada aplicação da fixture exige appId estável, runtime (html5/ncl), controlCode explícito (PRESENT/AUTOSTART) e, opcionalmente, targetApplication com displayName/filters. AUTOSTART é apenas metadado de um estado anterior à execução: não dispara código. Outros controlCodes ainda não são suportados. A identidade compartilhada com a API é (serviceId, appId), não displayName.

## Controles administrativos não normativos

Todos os controles abaixo pertencem ao mock, separados de /tv3. São ferramentas do executor de desenvolvimento, não do fluxo HTML5 da suíte.

| Método/rota | Entrada e efeito |
| --- | --- |
| GET /__mock/health | Saúde do mock |
| GET /__mock/state | Catálogo, cliente ativo, serviço atual e registros de targets de todos os serviços; snapshot não normativo |
| POST /__mock/fixtures | Objeto JSON com services; valida tudo antes de aplicar carga aditiva |
| POST /__mock/events | Seleção/desseleção, remove-application e eventos de execução/sessão descritos abaixo |
| POST /__mock/client | {serviceId, appId}; seleciona uma identidade já catalogada para as próximas requisições POST normativas |
| POST /__mock/reset | Objeto JSON (use {}); limpa targets/filtros/índices e volta ao catálogo/cliente/serviço iniciais da instância |

Reselecionar usa select-service novamente. Desselecionar não remove a aplicação nem seu targetId. Remover da base privada apaga aplicação, registro, filtros e vínculo; preserva serviços e apps não envolvidos. Se a aplicação removida era o cliente ativo, ele fica null até selecionar outra app conhecida; registro normativo sem runtime disponível retorna 106 neste ambiente simulado.

A fixture é aditiva: apps omitidas não são removidas. Se já existe target para a identidade, ele é preservado, inclusive quando seus filtros/nome foram alterados pela API; a resposta administrativa informa retained=true. Não há duplicação entre API e BALD. Essa é política de preparação do mock, não uma resolução normativa de atualização dinâmica da sinalização. Runtime incompatível para a mesma identidade gera conflito sem aplicar nenhuma parte da fixture. Após remoção, uma reintrodução explícita recebe novo ID neste cenário; não há promessa normativa para o ID pós-remoção.

Controles só atendem em NODE_ENV=development com listener ligado especificamente em loopback e par loopback. Bind em 0.0.0.0 ou :: desabilita a administração inclusive para chamadas via localhost. Host deve corresponder ao endereço local ou localhost com a porta efetiva. Qualquer header Origin é rejeitado. POST exige Content-Type: application/json e X-Mock-Control: development; esse header indica intenção local e não implementa autenticação. Corpo limitado a 1 MiB; nenhum caminho de arquivo/URL é buscado pelo servidor. Sem CORS ou API-Version administrativos.

Respostas administrativas usam mode=mock. Sucesso usa HTTP 200; falhas usam HTTP 400/403/404/409/415/500 e error textual, não os códigos normativos ABNT. Fora de development essas rotas permanecem indisponíveis (HTTP 404 com erro legado 100). Não confundir esses contratos com os de /tv3.

## Exemplo do cenário com dois serviços

Com o servidor nos defaults, execute em PowerShell. O reset inicial limpa os registros criados pelos exemplos anteriores:

~~~powershell
$baseUrl = "http://127.0.0.1:44642"
$controlHeaders = @{ "X-Mock-Control" = "development" }
Invoke-RestMethod -Method Post -Uri "$baseUrl/__mock/reset" -Headers $controlHeaders -ContentType "application/json" -Body '{}'
$loaded = Invoke-RestMethod -Method Post -Uri "$baseUrl/__mock/fixtures" -Headers $controlHeaders -ContentType "application/json" -Body (Get-Content -Raw -Encoding UTF8 fixtures/scenarios/two-services.json)
$loaded.registrations

$selection = @{ type = "select-service"; serviceId = "service-a" } | ConvertTo-Json
Invoke-RestMethod -Method Post -Uri "$baseUrl/__mock/events" -Headers $controlHeaders -ContentType "application/json" -Body $selection
$mainClient = @{ serviceId = "service-a"; appId = "urn:mock:main-a" } | ConvertTo-Json
Invoke-RestMethod -Method Post -Uri "$baseUrl/__mock/client" -Headers $controlHeaders -ContentType "application/json" -Body $mainClient
curl.exe -i --get "$baseUrl/tv3/target-apps" --data-urlencode "url=https://target.example/deep-link-test"

$selection = @{ type = "select-service"; serviceId = "service-b" } | ConvertTo-Json
Invoke-RestMethod -Method Post -Uri "$baseUrl/__mock/events" -Headers $controlHeaders -ContentType "application/json" -Body $selection
curl.exe -i --get "$baseUrl/tv3/target-apps" --data-urlencode "url=https://target.example/deep-link-test"

Invoke-RestMethod -Method Post -Uri "$baseUrl/__mock/events" -Headers $controlHeaders -ContentType "application/json" -Body '{"type":"deselect-service"}'
curl.exe -i --get "$baseUrl/tv3/target-apps" --data-urlencode "url=https://target.example/deep-link-test"

$selection = @{ type = "select-service"; serviceId = "service-a" } | ConvertTo-Json
Invoke-RestMethod -Method Post -Uri "$baseUrl/__mock/events" -Headers $controlHeaders -ContentType "application/json" -Body $selection
curl.exe -i --get "$baseUrl/tv3/target-apps" --data-urlencode "url=https://target.example/deep-link-test"

$removal = @{ type = "remove-application"; serviceId = "service-a"; appId = "urn:mock:target-a" } | ConvertTo-Json
Invoke-RestMethod -Method Post -Uri "$baseUrl/__mock/events" -Headers $controlHeaders -ContentType "application/json" -Body $removal
curl.exe -i --get "$baseUrl/tv3/target-apps" --data-urlencode "url=https://target.example/deep-link-test"
Invoke-RestMethod -Uri "$baseUrl/__mock/state"
~~~

Resultados normativos na ordem: Target A; Target B; lista vazia; Target A com o mesmo targetId; lista vazia após remoção. GET administrativo state mostra que Target B e a principal continuam catalogados e que registro/filtros/execução/chamada de A foram removidos. A principal permanece disponível como cliente ativo. O snapshot é somente evidência da simulação, não execução Ginga ou limpeza de memória em um receptor.

Para exercitar registro API pela própria app A, selecione urn:mock:target-a por /__mock/client antes de removê-la e use POST /tv3/register-target normalmente; o targetId já atribuído por BALD será preservado. O executor coordena essa preparação; a aplicação HTML5 mantém apenas chamadas normativas.

Apoio aos TCs ST3_C_TC_047_001_001, 010_001, 013_002 e 026_001 permanece parcial. Para 010_001, o incremento 3 também verifica a limpeza da chamada pendente e do estado de execução; a base privada real permanece fora da simulação.


## Incremento 3: execução e deep links

As quatro APIs agora têm transporte HTTP no perfil associado simulado. Nenhuma aplicação HTML5/NCL ou processo do sistema é executado. O estado de execução fica separado de registro/filtros; consultas e respostas de registro refletem running/priority atuais.

| Requisição POST /tv3/target-apps | Efeito no modelo |
| --- | --- |
| {targetId} | Inicia alvo parado em foreground |
| {targetId, action: start, priority: background} | Inicia em background; prioridade omitida é foreground |
| {targetId, priority: foreground} | Altera prioridade de app em execução; parada retorna 402 |
| {targetId, action: stop} | Para app em execução e omite priority; já parada retorna 401 |
| {url} | Ativa alvo elegível em foreground e registra a URL exata como última chamada pendente |

Valores inválidos/JSON inválido/ID desconhecido retornam 101; obrigatórios ausentes retornam 105. URL válida sem alvo elegível retorna 403. Alvo associado de serviço não selecionado retorna 403 por URL e 305 por ID. Todos são códigos da API em respostas HTTP 404, não status HTTP 401/402/403 etc.

O modelo rejeita start repetido com 401, permite ativação por URL de app já em execução e não altera outras apps ao mudar foreground. Stop não consome chamada pendente. Esses detalhes e formas mistas estão nas decisões/dúvidas; não se declara regra geral não presente no recorte.

GET /tv3/deep-link/<target-id> retorna {url} uma única vez. ID desconhecido gera 101; ausência do segmento gera 105; sem chamada pendente gera 404. Neste perfil exige-se runtime e identidade do proprietário; outro contexto gera 106 sem consumir. Autorização JWT, stand-alone e clientes não locais não foram implementados. O token de um header não troca a identidade fictícia deste perfil associado.

O consumo é uma operação síncrona atômica no armazenamento em processo único. Entre 24 consultas HTTP concorrentes, exatamente uma recebe a URL; as demais recebem erro 404 da API. Um backend/multiprocesso futuro precisará preservar essa atomicidade.

### Preparação administrativa de execução e sessão

POST /__mock/events aceita também os objetos abaixo (todos não normativos e sujeitos às restrições locais existentes):

| type | Campos e efeito |
| --- | --- |
| end-session | Sem campos adicionais; descarta deep links e execução voláteis, preservando registros/filtros/identidades e contexto |
| set-execution-state | targetId, running boolean; priority foreground/background obrigatória somente se running=true; não cria deep link |
| set-execution-conditions | targetId e conditions com resourcesAvailable, requiresNetwork, networkAvailable booleanos e confirmation not-required/granted/denied; aplica atualização parcial das condições |
| select-url-target | url exata e targetId compatível; decisão explícita quando mais de um alvo é elegível |

Condições padrão: resourcesAvailable=true, requiresNetwork=false, networkAvailable=true, confirmation=not-required. Confirmação negada produz 102; recursos indisponíveis ao iniciar/ativar produzem 200; necessidade de rede indisponível produz 400. São condições fictícias: não há UI, medição de memória ou sondagem de rede. As condições e escolhas continuam configuradas após end-session; reset completo as remove.

Quando vários alvos são elegíveis, o mock não escolhe por ordem, nome ou ID. Sem select-url-target válido retorna 200, recurso de decisão indisponível no mock, sem efeitos; essa limitação não é um erro normativo específico de conflito. Use cenários com um alvo elegível ou configure a escolha explicitamente.

End-session não é reset nem power-cycle físico: para a execução simulada, descarta chamadas e preserva catálogo/cliente/serviço selecionados para a próxima preparação. Trocar/desselecionar serviço não descarta dados. Remover uma app limpa seus metadados, filtros, execução, chamada pendente e condições; preserva as demais. Atualizar registro preserva execução e chamada já pendente. POST em andamento que atravessa end-session é rejeitado como recurso de sessão indisponível (200), sem repor a sessão antiga.

### Fluxo reproduzível das novas APIs

Execute após iniciar o servidor padrão. O reset deixa o cliente associado inicial disponível e limpa os exemplos anteriores:

~~~powershell
$baseUrl = "http://127.0.0.1:44642"
$controlHeaders = @{ "X-Mock-Control" = "development" }
Invoke-RestMethod -Method Post -Uri "$baseUrl/__mock/reset" -Headers $controlHeaders -ContentType "application/json" -Body '{}'
curl.exe -i -X POST "$baseUrl/tv3/register-target" -H "Content-Type: application/json" --data-binary "@examples/register-target.json"
curl.exe -i -X POST "$baseUrl/tv3/target-apps" -H "Content-Type: application/json" --data-binary "@examples/start-target.json"
curl.exe -i -X POST "$baseUrl/tv3/target-apps" -H "Content-Type: application/json" --data-binary "@examples/stop-target.json"
curl.exe -i -X POST "$baseUrl/tv3/target-apps" -H "Content-Type: application/json" --data-binary "@examples/activate-target.json"
curl.exe -i "$baseUrl/tv3/deep-link/target-1"
curl.exe -i "$baseUrl/tv3/deep-link/target-1"
~~~

Resultados: registro parado; início com running=true/priority=foreground; parada com running=false sem priority; ativação por URL; primeira consulta HTTP 200 com {"url":"https://target.example/deep-link-test?item=1"}; segunda HTTP 404 com error=404.

Para verificar descarte de sessão sem remover o alvo, ative novamente, encerre a sessão antes de consumir e consulte:

~~~powershell
curl.exe -i -X POST "$baseUrl/tv3/target-apps" -H "Content-Type: application/json" --data-binary "@examples/activate-target.json"
Invoke-RestMethod -Method Post -Uri "$baseUrl/__mock/events" -Headers $controlHeaders -ContentType "application/json" -Body '{"type":"end-session"}'
curl.exe -i "$baseUrl/tv3/deep-link/target-1"
curl.exe -i --get "$baseUrl/tv3/target-apps" --data-urlencode "url=https://target.example/deep-link-test"
~~~

A consulta do deep link retorna 404 da API, mas a listagem mantém target-1 e seus filtros, parado. Os arquivos JSON e o fluxo início/parada/ativação/consumo são exercitados também pelo teste CLI.

## Estrutura e limites

src/http trata transporte; src/validation valida entradas; src/domain mantém regras de registro, consulta, execução e deep links; src/state define a porta de armazenamento e implementação em memória; src/simulation contém contexto fictício; src/config carrega configurações; src/admin contém o roteamento administrativo e suas restrições locais. fixtures/scenarios/two-services.json contém cenário reproduzível de BALD simulado; examples contém requisições normativas.

Correspondência implementada: igualdade literal de scheme e dos componentes host/path declarados; componentes omitidos não restringem. Há suporte aos exemplos normativos e ao conjunto básico do TC 018_001. Não há curingas, prefixos ou equivalências por normalização. Essa política é um subconjunto documentado do MVP, não um algoritmo geral atribuído à ABNT.

Não implementados: autorização/token; HTTPS e clientes não locais; clientes stand-alone; processamento real de BALD/ALM, XML, XSD, RF; execução, instalação, UI e integrações de plataforma. Somente efeitos selecionados de sinalização e remoção são simulados. Rotas/métodos não implementados retornam erro 100. Os targets têm execução simulada, sem processos ou janelas reais.

Estado e vínculo de identidade duram apenas durante o processo; trocar o serviço selecionado não remove registros. Reset total apaga tudo e não simula desligamento normativo. Nenhum TC está marcado como completamente implementado.

A aplicação HTML5 deve manter a URL-base configurável e observar a resposta HTTP original. O manual proíbe o módulo comum TV30WebServices quando as próprias APIs são o objeto direto do teste. Módulos de interface da suíte continuam aplicáveis.

## Documentação e próxima etapa

- [Matriz normativa](docs/matriz-normativa.md): contratos das quatro APIs e rastreabilidade do MVP.
- [Cobertura dos 82 TCs](docs/cobertura-tcs.md): estados parciais, não suportados e dúvidas.
- [Decisões do mock](docs/decisoes-mock.md): políticas, simplificações e armazenamento.
- [Dúvidas normativas](docs/duvidas-normativas.md): ambiguidades que não devem ser resolvidas por suposição.

Próximo incremento recomendado: decidir as ambiguidades de atualização BALD/API e correspondência, depois preparar a integração HTML5 contra as quatro APIs e delimitar a próxima etapa de autorização/HTTPS com as fontes completas. A persistência de identidade entre processos permanece pendente. Manter separadas a validação do mock, a aplicação contra mock e a conformidade contra IUT real.
