# 

# 

# Manual para a construção e manutenção da suíte de testes da camada de Codificação de Aplicações da TV 3.0

![][image1]

**Elaborado pelo Grupo GT-ST**   
**Fórum do Sistema Brasileiro de TV Digital**

[**Histórico de versões	4**](#histórico-de-versões)

[**1\. Introdução	5**](#1.-introdução)

[**2\. Organização dos grupos de trabalho do Fórum para a suíte de testes	5**](#2.-organização-dos-grupos-de-trabalho-do-fórum-para-a-suíte-de-testes)

[**3\. Tipos de teste	6**](#3.-tipos-de-teste)

[3.1. Classificação quanto ao propósito básico e profundidade da verificação	6](#3.1.-classificação-quanto-ao-propósito-básico-e-profundidade-da-verificação)

[3.2. Classificação quanto à obrigatoriedade de implementação	6](#3.2.-classificação-quanto-à-obrigatoriedade-de-implementação)

[3.3. Classificação quanto à forma de execução pelo testador	7](#3.3.-classificação-quanto-à-forma-de-execução-pelo-testador)

[**4\. Grupos de funcionalidades de testes funcionais	7**](#4.-grupos-de-funcionalidades-de-testes-funcionais)

[4.1. Introdução	7](#4.1.-introdução)

[4.2. Identificador do grupo de funcionalidades	7](#4.2.-identificador-do-grupo-de-funcionalidades)

[4.3. Descrição dos grupos de funcionalidades	7](#4.3.-descrição-dos-grupos-de-funcionalidades)

[**5\. Funcionalidades de testes de cobertura	9**](#5.-funcionalidades-de-testes-de-cobertura)

[5.1. Introdução	9](#5.1.-introdução)

[5.2. Identificador da funcionalidade	9](#5.2.-identificador-da-funcionalidade)

[5.3. Mapeamento de seções, subseções e funcionalidades	9](#5.3.-mapeamento-de-seções,-subseções-e-funcionalidades)

[**6\. Artefatos de teste	16**](#6.-artefatos-de-teste)

[6.1. Introdução	16](#6.1.-introdução)

[6.2. Casos de teste	16](#6.2.-casos-de-teste)

[6.2.1. Introdução	16](#6.2.1.-introdução)

[6.2.2. Casos de teste próprios	16](#6.2.2.-casos-de-teste-próprios)

[6.2.2.1. Identificadores relacionados aos casos de teste	16](#6.2.2.1.-identificadores-relacionados-aos-casos-de-teste)

[6.2.2.2. Opcionalidade e condicionalidade	17](#6.2.2.2.-opcionalidade-e-condicionalidade)

[6.2.2.3. Descrição dos casos de teste de testes funcionais	18](#6.2.2.3.-descrição-dos-casos-de-teste-de-testes-funcionais)

[6.2.2.4. Descrição das assertivas de teste de testes de cobertura	23](#6.2.2.4.-descrição-das-assertivas-de-teste-de-testes-de-cobertura)

[ST3\_C\_TA\_004\_001	23](#st3_c_ta_004_001)

[ST3\_C\_TA\_019\_001	25](#st3_c_ta_019_001)

[6.2.2.5. Descrição dos casos de teste de testes de cobertura	25](#6.2.2.5.-descrição-dos-casos-de-teste-de-testes-de-cobertura)

[ST3\_C\_TC\_004\_001\_001	25](#st3_c_tc_004_001_001)

[ST3\_C\_TC\_004\_001\_002	26](#st3_c_tc_004_001_002)

[ST3\_C\_TC\_004\_001\_003	27](#st3_c_tc_004_001_003)

[ST3\_C\_TC\_019\_001\_001	27](#st3_c_tc_019_001_001)

[ST3\_C\_TC\_019\_001\_002	28](#st3_c_tc_019_001_002)

[ST3\_C\_TC\_019\_001\_003	28](#st3_c_tc_019_001_003)

[6.2.3. Casos de teste da CTA-5000-F	29](#6.2.3.-casos-de-teste-da-cta-5000-f)

[6.3. Monomídias e multimídias	29](#6.3.-monomídias-e-multimídias)

[6.3.1. Introdução	29](#6.3.1.-introdução)

[6.3.2. Identificadores de monomídias e multimídias	29](#6.3.2.-identificadores-de-monomídias-e-multimídias)

[6.3.3. Descrição das monomídias e multimídias	30](#6.3.3.-descrição-das-monomídias-e-multimídias)

[6.3.4. Geração de monomídias e multimídias	34](#6.3.4.-geração-de-monomídias-e-multimídias)

[6.4. Streams	34](#6.4.-streams)

[6.4.1. Introdução	34](#6.4.1.-introdução)

[6.4.2. Identificadores relacionados aos streams	34](#6.4.2.-identificadores-relacionados-aos-streams)

[6.4.3. Manutenção dos streams	35](#6.4.3.-manutenção-dos-streams)

[6.5. Aplicações de teste	35](#6.5.-aplicações-de-teste)

[6.5.1. Tipos de aplicação de teste	35](#6.5.1.-tipos-de-aplicação-de-teste)

[6.5.2. Script auxiliar de aplicação de teste principal	36](#6.5.2.-script-auxiliar-de-aplicação-de-teste-principal)

[6.5.3. Identificadores relacionados às aplicações de teste	36](#6.5.3.-identificadores-relacionados-às-aplicações-de-teste)

[6.5.4. Arquivo “README.md” da aplicação de teste principal	37](#6.5.4.-arquivo-“readme.md”-da-aplicação-de-teste-principal)

[6.5.5. Módulos comuns das aplicações de teste	38](#6.5.5.-módulos-comuns-das-aplicações-de-teste)

[6.5.6. Arquivos de configuração do testador	39](#6.5.6.-arquivos-de-configuração-do-testador)

[6.5.7. Organização dos diretórios e arquivos	39](#6.5.7.-organização-dos-diretórios-e-arquivos)

[6.5.8. Padrão de codificação	43](#6.5.8.-padrão-de-codificação)

[6.5.8.1. Introdução	43](#6.5.8.1.-introdução)

[6.5.8.2. Regras gerais	43](#6.5.8.2.-regras-gerais)

[6.5.8.3. Regras comuns para HTML5 e NCL	43](#6.5.8.3.-regras-comuns-para-html5-e-ncl)

[6.5.8.4. Regras comuns para JavaScript, Lua e Python	43](#6.5.8.4.-regras-comuns-para-javascript,-lua-e-python)

[6.5.8.5. Regras específicas para CSS	43](#6.5.8.5.-regras-específicas-para-css)

[6.5.8.6. Regras específicas para HTML5	43](#6.5.8.6.-regras-específicas-para-html5)

[6.5.8.7. Regras específicas para JavaScript	44](#6.5.8.7.-regras-específicas-para-javascript)

[6.5.8.8. Regras específicas para Lua	44](#6.5.8.8.-regras-específicas-para-lua)

[6.5.8.9. Regra específica para NCL	44](#6.5.8.9.-regra-específica-para-ncl)

[6.5.9. Resultados esperados dos casos de teste	45](#6.5.9.-resultados-esperados-dos-casos-de-teste)

[6.5.10. Criação, entrega e aprovação das aplicações de teste	45](#6.5.10.-criação,-entrega-e-aprovação-das-aplicações-de-teste)

[6.5.11. Manutenção das aplicações de teste	45](#6.5.11.-manutenção-das-aplicações-de-teste)

[6.5. Armazenamento dos artefatos de teste	46](#6.5.-armazenamento-dos-artefatos-de-teste)

[**7\. Documentação	46**](#7.-documentação)

[**8\. Planejamento para a construção e entrega dos artefatos de teste	47**](#8.-planejamento-para-a-construção-e-entrega-dos-artefatos-de-teste)

# Histórico de versões {#histórico-de-versões}

| Versão | Data | Descrição das alterações |
| :---- | :---- | :---- |
| 1.0 | 06/05/2026 | Versão inicial. |
| 1.1 | 16/10/2026 | Criação de novas funcionalidades para testes de cobertura e ajuste do mapeamento com as seções e subseções da ABNT NBR 25608; Tradução para o inglês das tabelas de descrição de opcionalidades, de condicionalidades, de assertivas e casos de teste de testes de cobertura; Inclusão dos campos de referências e artefatos de teste afetados para as tabelas de descrição de opcionalidades e condicionalidades; Inclusão do campo de lista de IDs de casos de teste relacionados na tabela de descrição da assertiva de teste de teste de cobertura; Indicação de um diretório único do Google Drive para os documentos de assertivas e casos de teste de testes de cobertura na seção de documentação. |
| 1.2 | XX/XX/XXXX | \<Preencher\> |

# 1\. Introdução {#1.-introdução}

Este documento tem como objetivo estabelecer diretrizes claras para a organização e a atuação dos diferentes grupos envolvidos na construção e manutenção da suíte de testes da camada de Codificação de Aplicações da TV 3.0. São abordados aspectos relacionados à coordenação geral, ao desenvolvimento dos artefatos de teste e ao processo de revisão, promovendo uma atuação integrada e consistente entre as equipes.

Além disso, são definidas regras que devem ser observadas durante a elaboração do material, servindo também como critérios de verificação para as atividades de revisão. Elas visam assegurar a qualidade e a rastreabilidade dos artefatos produzidos.

A finalidade é garantir que a suíte de testes atenda de forma eficaz às diversas expectativas envolvidas, por meio de uma organização estruturada e de boas práticas em desenvolvimento de software que facilitam a sua adoção pelas equipes de teste vinculadas aos fabricantes e a sua evolução contínua e manutenção ao longo do tempo.

# 2\. Organização dos grupos de trabalho do Fórum para a suíte de testes {#2.-organização-dos-grupos-de-trabalho-do-fórum-para-a-suíte-de-testes}

A suíte de testes da camada de Codificação de Aplicações da TV 3.0 está sob a responsabilidade do SGT Suíte de Testes, um dos subgrupos do GT Codificação de Aplicações do Módulo Técnico do Fórum SBTVD. Trata-se do material de testes de conformidade que se soma à norma ABNT NBR 25608 e ao seu respectivo guia operacional, compondo o tripé de referência técnica básica para os implementadores, tripé este também adotado por outros GTs em relação às suas normas.

Cabe ao SGT Suíte de Testes o planejamento e a coordenação das atividades de construção e manutenção da suíte, bem como a revisão mais ampla do material produzido. E, como suporte a essas atividades, o SGT conta com a colaboração de outros GTs na proposição de referências para a geração de partes específicas dos artefatos de teste e na revisão dessas partes nos artefatos gerados tendo em vista as suas respectivas áreas de especialidade.

A tabela a seguir resume as responsabilidades desses grupos do Fórum:

| GT ou SGT | Responsabilidades |
| :---- | :---- |
| GT Camada Física e Transporte | Revisão dos metadados da Camada de Transporte gerados para os PCAPs e TSs. |
| GT Áudio, Vídeo e Legendas | Proposição de modelo para os parâmetros de codificação de áudio, vídeo e formatação de legendas e de amostras de referência geradas a partir desse modelo; Revisão dos arquivos de áudio, vídeo e legendas produzidos para a suíte de testes. |
| GT Língua de Sinais | Revisão dos arquivos de vídeo de língua de sinais e dos arquivos de legenda IMSC1 contendo glosas ou blocos de movimento. |
| GT Alerta de Emergência | Revisão dos XMLs de AEAT e dos arquivos de mídia dos alertas de emergência vinculados. |
| GT Codificação de Aplicações \- SGT Suíte de Testes | Planejamento e coordenação dos trabalhos para a suíte de testes; Controle das ferramentas para a organização da documentação e do código das aplicações de teste; Revisão e aceitação dos artefatos de teste criados ou modificados; Solicitação de revisão especializada dos artefatos de teste por outros GTs; Solicitação de correção ou melhoria dos artefatos de teste; Release da suíte de testes. |

# 3\. Tipos de teste {#3.-tipos-de-teste}

## 3.1. Classificação quanto ao propósito básico e profundidade da verificação {#3.1.-classificação-quanto-ao-propósito-básico-e-profundidade-da-verificação}

Em relação ao propósito básico e à profundidade da verificação a ser feita pelo testador, os tipos de teste são:

- Funcional: testes voltados a uma validação prática das funcionalidades, permitindo uma avaliação rápida do comportamento mais essencial da plataforma;  
- De cobertura: testes mais abrangentes que se destinam a verificar a aderência completa às normas e especificações técnicas aplicáveis, assegurando que todos os requisitos normativos sejam devidamente atendidos.

## 3.2. Classificação quanto à obrigatoriedade de implementação {#3.2.-classificação-quanto-à-obrigatoriedade-de-implementação}

Em relação à obrigatoriedade de implementação da funcionalidade alvo da verificação, os tipos de teste são:

- Obrigatório: testes associados a uma funcionalidade de implementação obrigatória pelo fabricante;  
- Opcional: testes associados a uma funcionalidade que pode ser implementada ou não a critério do fabricante. Se não implementada, os casos de teste relacionados podem ser dispensados pelo testador;  
- Obrigatório para os perfis \<lista de perfis\>: testes associados a uma funcionalidade que é obrigatória para um grupo de perfis de receptores (listados em “\<lista de perfis\>”) e opcional para os demais ou que são destinados a uma verificação própria para esse grupo;  
- Condicional: testes associados a uma funcionalidade cuja implementação pelo fabricante pode seguir uma de 2 opções, cada qual com casos de teste relacionados.

## 3.3. Classificação quanto à forma de execução pelo testador {#3.3.-classificação-quanto-à-forma-de-execução-pelo-testador}

Em relação à forma como os testes são executados pelo testador, os tipos de teste são:

- Manual: testes que dependem exclusivamente da ação do testador para serem executados;  
- Manual auxiliado por aplicação: testes com uma aplicação de teste associada para guiar a ação do testador e solicitar a ele o resultado observado;  
- Automático: testes associados a uma aplicação de teste que os executa e obtém os seus resultados sem depender da verificação do testador.

# 4\. Grupos de funcionalidades de testes funcionais {#4.-grupos-de-funcionalidades-de-testes-funcionais}

## 4.1. Introdução {#4.1.-introdução}

Os testes funcionais têm como objetivo validar o comportamento da plataforma de TV 3.0 de forma mais prática que os testes de cobertura. Em geral, são mais abrangentes e podem envolver mais de uma funcionalidade em um único cenário, permitindo consolidar mais rapidamente o entendimento básico dos fabricantes e emissoras, antes que os testes de cobertura façam o complemento com verificações mais detalhadas.

Para organizar os casos de teste de testes funcionais, definem-se os "grupos de funcionalidades", que reúnem funcionalidades em torno de casos de uso específicos para os quais há interesse de verificação por essa estratégia.

## 4.2. Identificador do grupo de funcionalidades {#4.2.-identificador-do-grupo-de-funcionalidades}

Todo item identificável na suíte de testes deve iniciar com o prefixo “ST3\_” (Suíte de Testes \- TV 3.0).

Cada grupo de funcionalidades tem um identificador no formato “ST3\_F\_G\_XXX”, em “F” indica o tipo de teste, funcional, “G”, o grupo de funcionalidade e “XXX”, um valor numérico sequencial.

## 4.3. Descrição dos grupos de funcionalidades {#4.3.-descrição-dos-grupos-de-funcionalidades}

A tabela a seguir é um exemplo de descrição de um grupo de funcionalidades:

| ID | ST3\_F\_G\_001 |
| :---- | :---- |
| **Título** | Varredura dos canais e apresentação das Bootstrap Applications no Application Catalog |
| **Descrição** | Este grupo trata da primeira varredura dos canais e das varreduras de atualização e da apresentação no Application Catalog das Bootstrap Applications instanciadas. |
| **O que o grupo abrange** | A busca de Bootstrap Applications por meio da primeira varredura de canais na configuração inicial da PRP, aquela que é apresentada ao telespectador logo que ele liga o receptor pela primeira vez; A entrada no Application Catalog com a seleção do ícone da TV 3.0 na tela inicial da PRP ou a função de controle remoto “TV 3.0” quando fora da TV 3.0 AoP; A apresentação das Bootstrap Applications como aplicações individuais ou agrupadas, com os seus ícones e nomes e com o selo de TV 3.0; A adaptação do tamanho dos ícones e nomes das Bootstrap Application e de agrupamentos em função do número total de ícones no Application Catalog; Os modos de listagem agrupado ou expandido dos agrupamentos opcionais de acordo com o número total de ícones no Application Catalog; A apresentação dos ícones das emissoras com a sinalização de sempre visíveis no Application Catalog, como ícone de agrupamento ou como Bootstrap Application individual; A atualização das Bootstrap Applications no Application Catalog por uma nova varredura de canais executada com o receptor em standby ou a partir da ação do telespectador. |
| **O que o grupo não abrange** | A apresentação de Bootstrap Applications de TV 2.X no Application Catalog a partir da mesma varredura de canais realizada para a TV 3.0; As especificidades da Bootstrap Application da Plataforma Comum de Comunicação Pública e Governo Digital da TV 3.0 para o Application Catalog; O reset da lista de Bootstrap Applications. |
| **Principais referências** | ABNT NBR 25608, subseções 8.2, 10.6 e E.1; ABNT NBR 25609, subseção 13.2. |

O objetivo de cada campo é dado a seguir:

* ID: identificador do grupo de funcionalidades;  
* Título: título do grupo de funcionalidades;  
* Descrição: descreve brevemente de que o grupo de funcionalidades trata, distinguindo-o claramente dos demais. Esse campo começa com “Este grupo trata da(o)”;  
* O que o grupo abrange: lista em tópicos que contribui com a definição do escopo do grupo de funcionalidades, apresentando aspectos relativos às funcionalidades envolvidas e que precisam ser considerados para a criação dos casos de teste relacionados;  
* O que o grupo não abrange: lista em tópicos que complementa a informação do “O que o grupo abrange” na definição do escopo, indicando o que não é preciso cobrir para a criação dos casos de teste relacionados por ser tratado em outro grupo de funcionalidades ou por caber apenas aos testes de cobertura;  
* Principais referências: lista em tópicos com as principais normas e guias operacionais, acompanhados de suas seções e subseções, que servem como referência básica do escopo apresentado para o grupo de funcionalidades. Não são considerados outros elementos desses documentos além de seções e subseções, como parágrafos, tabelas e requisitos.

A seção 7 apresenta o nome e a localização do documento com todo o conjunto dos grupos de funcionalidades da suíte de testes.

# 5\. Funcionalidades de testes de cobertura {#5.-funcionalidades-de-testes-de-cobertura}

## 5.1. Introdução {#5.1.-introdução}

Enquanto os testes funcionais realizam verificações mais abrangentes e superficiais do comportamento da plataforma de TV 3.0, os testes de cobertura seguem o caminho oposto, aprofundando-se nos detalhes e visando não uma validação prática facilitada, mas a cobertura completa do texto normativo. Assim, os casos de teste associados são mais específicos e podem ser facilmente relacionados a funcionalidades particulares.

## 5.2. Identificador da funcionalidade {#5.2.-identificador-da-funcionalidade}

Cada funcionalidade de teste de cobertura tem um identificador no formato “ST3\_C\_F\_XXX”, em que “C” indica o tipo de teste, de cobertura, “F”, a funcionalidade e “XXX”, um valor numérico sequencial.

## 5.3. Mapeamento de seções, subseções e funcionalidades {#5.3.-mapeamento-de-seções,-subseções-e-funcionalidades}

A norma alvo dos testes de cobertura é a ABNT NBR 25608\. A tabela a seguir percorre suas seções e subseções, vinculando-as às funcionalidades definidas para fins de organização do material de teste. Essa vinculação busca reunir, tanto quanto possível, conceitos e definições aos recursos que os implementam, como APIs, permitindo que as equipes responsáveis pela construção do material desenvolvam seus artefatos de teste de forma completa e com menor dependência de outras equipes.

| Seções ou subseções da ABNT NBR 25608 | Funcionalidade | ID | Observação |
| :---- | :---- | :---- | :---- |
| 1 a 6 | N/A | N/A |  |
| 7.1 e C.6.7.7 | Informações da camada física | ST3\_C\_F\_001 |  |
| 7.2 e C.6.5 | Metadados da camada de transporte | ST3\_C\_F\_002 |  |
| 7.3 a 7.5 | N/A | N/A |  |
| 7.6 | Persistent Media Player | ST3\_C\_F\_003 | Deve-se considerar também as APIs dos exibidores de mídia aplicáveis ao Persistent Media Player (subseções C.6.6.1 a C.6.6.4). |
| 7.7, A.3.5, C.6.7.1 e C.6.7.2 | Capacidades e atributos da RP | ST3\_C\_F\_004 |  |
| 7.8, 9.3, A.3.19, A.4.8, C.6.15 e C.6.16 | Efeitos sensoriais | ST3\_C\_F\_005 |  |
| 7.9, A.3.9, A.3.18 e D.5.4 | Interação multimodal  | ST3\_C\_F\_006 |  |
| 7.10 e C.6.13 | Medição de audiência | ST3\_C\_F\_007 | Deve-se considerar também a configuração da medição de audiência na BAM (subseção 8.4.4). |
| 7.11, A.3.22, C.6.4.10, D.5.6 e D.9 | Bases privadas e  comandos de edição NCL | ST3\_C\_F\_008 |  |
| 8.1, 8.2, 8.3 e E.1 | Application Catalog | ST3\_C\_F\_009 |  |
| 8.4 e E.2 | Bootstrap Application | ST3\_C\_F\_010 |  |
| 8.5 | Electronic Programming Guide | ST3\_C\_F\_011 |  |
| 8.6 | Electronic Content Guide | ST3\_C\_F\_012 |  |
| 8.7, A.3.17 e C.6.14 | Perfis de telespectador | ST3\_C\_F\_013 |  |
| 8.8 | Privacy Manager | ST3\_C\_F\_014 |  |
| 8.9 | Access Panel | ST3\_C\_F\_015 |  |
| 9.1, A.3.20, C.6.15 | Dispositivos remotos | ST3\_C\_F\_016 | Deve-se considerar também as variáveis de ambiente da NCL Components API para dispositivos remotos (subseção A.3.5). |
| 9.2, A.3.21, A.4.9 | NCL 360° VR | ST3\_C\_F\_017 |  |
| 10.1 | Broadcaster Application Location Description (BALD) | ST3\_C\_F\_018 |  |
| 10.2 e B.4.3.1 | Sobreposições gráficas | ST3\_C\_F\_019 |  |
| 10.3 | Memória | ST3\_C\_F\_020 |  |
| 10.4 e B.6.1 | HTTP user-agent | ST3\_C\_F\_021 | Deve-se considerar também o user-agent para recuperação de src de \<media\> (A.3.5) e da a classe “http” do NCLua Event API (subseção D.5.9). |
| 10.5, C.3.6, C.6.7.8, C.6.7.9 e D.3.4 | Versionamento e extensibilidade | ST3\_C\_F\_022 |  |
| 10.6, B.5.2 e D.5.3 | Funções de controle remoto e eventos de tecla para Broadcaster Applications | ST3\_C\_F\_023 | Deve-se considerar também os eventos de tecla da NCL Connectors API (subseção A.3.9). |
| 10.7, B.5.3 | Teclado virtual | ST3\_C\_F\_024 | Deve-se considerar também as variáveis de ambiente da NCL Components API para teclado virtual (subseção A.3.5). |
| 10.8 e D.10 | Fontes e codificação de caracteres de Broadcaster Applications | ST3\_C\_F\_025 |  |
| A.1, A.2, A.3.1 e A.3.2 | N/A | N/A |  |
| A.3.3 a A.3.7, A.3.16, D.6 | APIs da NCL Structure, Layout, Components, Interfaces, Presentation Specification, Metainformation e NCLua Settings API | ST3\_C\_F\_026 |  |
| A.3.8, A.3.9 | APIs NCL Linking, Connector | ST3\_C\_F\_027 |  |
| A.3.10, A.3.11 | APIs NCL Presentation Control, Timing | ST3\_C\_F\_028 |  |
| A.3.12 | API NCL Reuse | ST3\_C\_F\_029 |  |
| A.3.13 | API NCL Navigational Key | ST3\_C\_F\_030 |  |
| A.3.14, A.3.15 | APIs NCL Animation, Transition Effects | ST3\_C\_F\_031 |  |
| A.3.16 | Ver ST3\_C\_F\_026. |  |  |
| A.3.17 | Ver ST3\_C\_F\_013. |  |  |
| A.3.18 | Ver ST3\_C\_F\_006. |  |  |
| A.3.19 a A.3.21 | Ver ST3\_C\_F\_005. |  |  |
| A.3.22 | Ver ST3\_C\_F\_008. |  |  |
| A.4.1 a A.4.6 | Expected behavior of media players | ST3\_C\_F\_032 |  |
| A.4.7 e D.5.16 a D.5.18 | Segurança com NCLua e classes de eventos signature, digest e cipher do Event API do NCLua | ST3\_C\_F\_033 |  |
| B.1 a B.3 | CTA-5000-f e entrypoint text/html | ST3\_C\_F\_034 |  |
| B.4.1, B.4.2 e B.4.3.2 | Apresentação de elementos visuais de uma aplicação TV 3.0 Ginga-HTML5 | ST3\_C\_F\_035 |  |
| B.4.3.1 | Ver ST3\_C\_F\_019. |  |  |
| B.5.1 | N/A | N/A |  |
| B.5.2 | Ver ST3\_C\_F\_023. |  |  |
| B.5.3 | Ver ST3\_C\_F\_024. |  |  |
| B.5.4 e D.5.4 | Eventos do mouse, botão de rolagem e ponteiro para Broadcaster Applications | ST3\_C\_F\_036 |  |
| B.6.1 | Ver ST3\_C\_F\_019. |  |  |
| B.6.2 | Cross-Origin Resource Sharing (CORS) | ST3\_C\_F\_037 |  |
| B.6.3, C.6.11 e C.6.17 | Cache de Broadcaster Applications | ST3\_C\_F\_038 | Deve-se considerar também o atributo de limpeza do cache da BALD (subseção 10.1). |
| C.1, C.2 e C.3.1 a C.3.3 | N/A | N/A |  |
| C.3.4 | Mecanismo de descoberta para clientes não locais do TV 3.0 WebServices | ST3\_C\_F\_039 |  |
| C.3.5 | N/A | N/A |  |
| C.3.6 | Ver ST3\_C\_F\_022. |  |  |
| C.3.7 | N/A | N/A |  |
| C.4 e C.6.8 | APIs de segurança do radiodifusor do TV 3.0 WebServices | ST3\_C\_F\_040 |  |
| C.5 | N/A | N/A |  |
| C.6.1 | APIs de identificação e autorização de clientes do TV 3.0 WebServices | ST3\_C\_F\_041 |  |
| C.6.2 | APIs de notificação de eventos do TV 3.0 WebServices | ST3\_C\_F\_042 |  |
| C.6.3 | APIs de acesso ao contexto de DTV do TV 3.0 WebServices | ST3\_C\_F\_043 |  |
| C.6.4 a C.6.4.4 | APIs para comunicação com a TV 3.0 AoP do TV 3.0 WebServices | ST3\_C\_F\_044 |  |
| C.6.4.5, C.6.4.6 e D.7 | Variáveis persistentes | ST3\_C\_F\_045 |  |
| C.6.5 | Ver ST3\_C\_F\_002. |  |  |
| C.6.6 | APIs para acesso ao conteúdo de mídia de radiodifusão do TV 3.0 WebServices | ST3\_C\_F\_046 |  |
| C.6.7.1 e C.6.7.2 | Ver ST3\_C\_F\_004. |  |  |
| C.6.7.3 a C.6.7.6 | APIs de aplicações-alvo do TV 3.0 WebServices | ST3\_C\_F\_047 | Deve-se considerar também o registro de aplicações-alvo pela BALD (subseção 10.1). |
| C.6.7.7 | Ver ST3\_C\_F\_001. |  |  |
| C.6.7.8 e C.6.7.9 | Ver ST3\_C\_F\_022. |  |  |
| C.6.8 | Ver ST3\_C\_F\_040. |  |  |
| C.6.9 | API para obtenção da geolocalização do TV 3.0 WebServices | ST3\_C\_F\_048 |  |
| C.6.10 | APIs para língua de sinais do TV 3.0 WebServices | ST3\_C\_F\_049 |  |
| C.6.11 | Ver ST3\_C\_F\_038. |  |  |
| C.6.12 | APIs de resolução de MPDs alternativas do TV 3.0 WebServices | ST3\_C\_F\_050 |  |
| C.6.13 | Ver ST3\_C\_F\_007. |  |  |
| C.6.14 | Ver ST3\_C\_F\_013. |  |  |
| C.6.15 | Ver ST3\_C\_F\_016. |  |  |
| C.6.16 | Ver ST3\_C\_F\_005. |  |  |
| C.6.17 | Ver ST3\_C\_F\_038. |  |  |
| D.1, D2 e D.3.1 a D.3.3 | N/A | N/A |  |
| D.3.4 | Ver ST3\_C\_F\_022. |  |  |
| D.4 | Canvas API do NCLua | ST3\_C\_F\_051 |  |
| D.5.1, D.5.2 | Event API do NCLua | ST3\_C\_F\_052 |  |
| D.5.3 | Ver ST3\_C\_F\_023. |  |  |
| D.5.4 | Ver ST3\_C\_F\_036. |  |  |
| D.5.5 | Classe de evento ncl | ST3\_C\_F\_053 |  |
| D.5.6 | Ver ST3\_C\_F\_008. |  |  |
| D.5.7 a D.5.9, D.5.11 | Classes de evento tcp, udp, http, sms | ST3\_C\_F\_054 |  |
| D.5.10 | Classe de evento dtvwebservices | ST3\_C\_F\_055 |  |
| D.5.12 | Classe de evento zip | ST3\_C\_F\_056 |  |
| D.5.13 | Classe de evento streambuf | ST3\_C\_F\_057 |  |
| D.5.14 | Classe evento mediakeysession | ST3\_C\_F\_058 |  |
| D.5.15 | Classe de evento user | ST3\_C\_F\_059 |  |
| D.5.16 a D.5.18 | Ver ST3\_C\_F\_033. |  |  |
| D.6 | Ver ST3\_C\_F\_026. |  |  |
| D.7 | Ver ST3\_C\_F\_045. |  |  |
| D.8 | Directory API do NCLua | ST3\_C\_F\_060 |  |
| D.9 | Ver ST3\_C\_F\_008. |  |  |
| D.10 | Ver ST3\_C\_F\_025. |  |  |
| D.11 | ZIP API do NCLua | ST3\_C\_F\_061 |  |
| D.12 | Bit32 API do NCLua | ST3\_C\_F\_062 |  |
| D.13 | Buffer API do NCLua | ST3\_C\_F\_063 |  |
| D.14 | NCLua Network API | ST3\_C\_F\_064 |  |
| D.15 a D.19 | N/A | N/A |  |
| E.1 | Ver ST3\_C\_F\_009. |  |  |
| E.2 | Ver ST3\_C\_F\_010. |  |  |

As seções e subseções marcadas como "N/A" não correspondem diretamente a funcionalidades. Em geral, tratam-se de conteúdos introdutórios, não focando em uma funcionalidade específica. Assim, embora não contribuam diretamente para a elaboração dos casos de teste, podem ser utilizadas como referência normativa para aqueles baseados nas funcionalidades identificadas.

# 6\. Artefatos de teste {#6.-artefatos-de-teste}

## 6.1. Introdução {#6.1.-introdução}

Os artefatos de teste da suíte de teste compreendem casos de teste, monomídias, multimídias, streams e aplicações de teste. Esta seção descreve como eles devem ser construídos, documentados e armazenados, bem como os processos de revisão e aprovação do material produzido e de solicitação de manutenção e suporte técnico especializado.

## 6.2. Casos de teste {#6.2.-casos-de-teste}

### 6.2.1. Introdução {#6.2.1.-introdução}

Os casos de teste incluem tanto aqueles que são próprios da suíte de teste, ou seja, criados especificamente para esse propósito, quanto os provenientes da suíte da CTA-5000-F, produzidos anteriormente em outro contexto e que devem ser adaptados para a TV 3.0.

### 6.2.2. Casos de teste próprios {#6.2.2.-casos-de-teste-próprios}

#### 6.2.2.1. Identificadores relacionados aos casos de teste {#6.2.2.1.-identificadores-relacionados-aos-casos-de-teste}

Os identificadores relacionados aos casos de teste são apresentados na tabela a seguir:

| Tipo de teste quanto ao propósito básico e profundidade da verificação | Item identificável de casos de teste | Identificador | Observação |
| :---- | :---- | :---- | :---- |
| Teste funcional | Caso de teste | ST3\_F\_TC\_XXX\_YYY | “XXX” é igual ao valor correspondente no identificador do grupo de funcionalidades (ST3\_F\_G\_XXX) enquanto “YYY” é um valor numérico sequencial. |
| Teste de cobertura | Assertiva de teste | ST3\_C\_TA\_XXX\_YYY | “XXX” é igual ao valor correspondente no identificador da funcionalidade (ST3\_C\_F\_XXX) enquanto “YYY” é um valor numérico sequencial. |
|  | Não-assertiva de teste | ST3\_C\_NA\_XXX\_YYY | “XXX” é igual ao valor correspondente no identificador da funcionalidade (ST3\_C\_F\_XXX) enquanto “YYY” é um valor numérico sequencial. |
|  | Caso de teste | ST3\_C\_TC\_XXX\_YYY\_ZZZ | “XXX\_YYY” é igual ao valor correspondente no identificador da assertiva de teste enquanto “ZZZ” é um valor numérico sequencial. |

Da mesma forma que para o grupo de funcionalidades, “F” indica o tipo de teste funcional e, para a funcionalidade, “C” indica o tipo de teste de cobertura.

#### 6.2.2.2. Opcionalidade e condicionalidade {#6.2.2.2.-opcionalidade-e-condicionalidade}

Para testes funcionais ou de cobertura, quando o caso de teste tratar de uma funcionalidade não obrigatória, ele deve identificar a opcionalidade ou condicionalidade relacionada. Entende-se por opcionalidade uma declaração de suporte relativa a uma funcionalidade cuja implementação é opcional para o fabricante e por condicionalidade uma declaração de suporte relativa a uma funcionalidade em relação à qual o fabricante pode optar por uma entre algumasde 2 opções de implementação. No primeiro caso, o testador pode dispensar os casos de teste relacionados e, no segundo, ele deve escolher o conjunto de casos de teste que corresponda à condição da plataforma alvo dos testes, se possui ou não o suporte.

Para os testes funcionais, a opcionalidade deve ser descrita na forma de tabela conforme os exemplos fictícios a seguir:

| ID | ST3\_F\_OPT\_123 |  |
| :---- | :---- | ----- |
| **References** | \- ABNT NBR 25608, Clause 7.4. |  |
| **Statement** | The RP supports HLS. |  |
| **Affected Test Cases** | \- ST3\_F\_TC\_234\_345 \- ST3\_F\_TC\_456\_567 |  |
|  |  |  |

| ID | ST3\_F\_OPT\_234 |  |
| :---- | :---- | ----- |
| **References** | \- ABNT NBR 25608, Clause 8.2. |  |
| **Statement** | The Application Catalog supports setting up a shortcut to a Bootstrap Application on the PRP home screen. |  |
| **Affected Test Cases** | \- ST3\_F\_TC\_678\_789 |  |
|  |  |  |

Para os testes de cobertura, a tabela de descrição é ligeiramente diferente. VejaA opcionalidade deve ser descrita na forma de tabela conforme os exemplos fictícios a seguir:

| ID | ST3\_C\_OPT\_123 |  |
| :---- | ----- | ----- |
| **References** | \- ABNT NBR 25608, Clause 7.4. |  |
| **Statement** | The RP supports HLS. |  |
| **Affected Test Artifacts** | **Test Assertion(s)** | **Test Case(s)** |
|  | \- [ST3\_C\_TA\_23400x\_](https://docs.google.com/document/d/1-NrC5C0FHh_mZAHdg-Wq9U9eRK_XPV960-3fFt0bfwg/edit?tab=t.0#heading=h.c0pmgh8ka57h)345001 | \- ST3\_C\_TC\_23400x\_345001\_001 \- ST3\_C\_TC\_23400x\_345001\_002 |

| ID | ST3\_C\_OPT\_234 |  |
| :---- | ----- | ----- |
| **References** | \- ABNT NBR 25608, Clause 8.2. |  |
| **Statement** | The Application Catalog supports setting up a shortcut to a Bootstrap Application on the PRP home screen. |  |
| **Affected Test Artifacts** | **Test Assertion(s)** | **Test Case(s)** |
|  | \- [ST3\_C\_TA\_34500x\_](https://docs.google.com/document/d/1-NrC5C0FHh_mZAHdg-Wq9U9eRK_XPV960-3fFt0bfwg/edit?tab=t.0#heading=h.c0pmgh8ka57h)456001 | \- ST3\_C\_TC\_34500x\_456001\_001 |

A condicionalidade deve ser descrita na forma de tabela conforme os exemplos fictícios a seguir:

| ID | ST3\_F\_COND\_123 |  |
| :---- | :---- | ----- |
| **References** | ABNT NBR 25608, Clause X. |  |
| **Statement** | The RP supports simultaneous video playback. |  |
| **Affected Test Cases** | \- ST3\_F\_TC\_234\_345 |  |
|  |  |  |

| ID | ST3\_C\_COND\_123 |  |
| :---- | ----- | ----- |
| **References** | ABNT NBR 25608, Clause Xx. |  |
| **Statement** | The RP supports simultaneous video playback.A RP suporta a reprodução simultânea de vídeo. |  |
| **Affected Test Artifacts** | **Test Assertion(s)** | **Test Case(s)** |
|  | \- [ST3\_C\_TA\_23400x\_](https://docs.google.com/document/d/1-NrC5C0FHh_mZAHdg-Wq9U9eRK_XPV960-3fFt0bfwg/edit?tab=t.0#heading=h.c0pmgh8ka57h)345001 | \- ST3\_C\_TC\_23400x\_345001\_001 |

Para facilidade de acesso e visualização das ocorrências de opcionalidades e de condicionalidades, um documento à parte e único lista todas elas, sendo um para os testes funcionais e outro para os testes de cobertura.

#### 6.2.2.3. Descrição dos casos de teste de testes funcionais {#6.2.2.3.-descrição-dos-casos-de-teste-de-testes-funcionais}

Os casos de teste de testes funcionais devem ser apresentados na forma de tabela conforme o exemplo fictício a seguir:

| ID | ST3\_F\_TC\_001\_001 |
| :---- | :---- |
| **ID do grupo de funcionalidades** | ST3\_F\_G\_001 |
| **Objetivo** | Verificar se a primeira varredura de canais é executada na configuração inicial da PRP e se as Bootstrap Applications encontradas são apresentadas no Application Catalog. |
| **Obrigatoriedade** | Obrigatório |
| **Tipo de teste quanto à forma de execução** | Manual |
| **Pré-condição do receptor** | N/A |
| **Pré-condição do ambiente de teste** | N/A |
| **Artefatos de entrada** | ST3\_F\_PCAP\_001 (ST3\_BAMT\_001) ST3\_F\_PCAP\_002 (ST3\_BAMT\_002) |
| **Ações do testador** | 1\. Modular os PCAPs de entrada através de 2 canais distintos; 2\. Executar o reset de fábrica do receptor; 3\. Ligar o receptor; 4\. Na configuração inicial, executar a varredura de canais até o fim; 5\. Ainda na configuração inicial, configurar um perfil de telespectador; 6\. Terminar a configuração inicial; 7\. Entrar no Application Catalog. |
| **Resultados esperados** | 4\. A varredura de canais encontra as Bootstrap Applications dos 2 canais; 7\. As Bootstrap Applications encontradas são apresentadas no Application Catalog. |
| **Notas** | N/A |

O objetivo de cada campo e a forma de apresentar a respectiva informação são dados a seguir:

* ID: identificador do caso de teste de teste funcional;  
* Grupo de funcionalidades: ID do grupo de funcionalidades ao qual o caso de teste pertence (ver seção 3);  
* Objetivo: descrição da verificação pretendida pelo caso de teste. Ele deve ser específico para o caso de teste cobrindo todos os pontos tratados e deve começar com “Verificar se”;  
* Obrigatoriedade: indica se o caso de teste é de implementação obrigatória, opcional ou condicional pelo fabricante, com os valores “Obrigatório”, “Opcional” e “Condicional”, respectivamente. Se for opcional, o ID da opcionalidade deve ser apresentado entre parênteses e, se for condicional, o ID da condicionalidade deve ser apresentado entre parênteses;  
* Tipo de teste quanto à forma de execução: indica o tipo de teste com relação à forma de execução com um dos seguintes valores: “Manual”, “Manual auxiliado por aplicação” ou “Automático” (ver 4.2).  
* Pré-condição do receptor: lista em tópicos que indica o que precisa ser preparado no receptor anteriormente à execução do teste e que merece destaque dado o objetivo do caso de teste. Ele não deve conter informações óbvias ou que sejam amplamente conhecidas para o conjunto dos casos de teste (por exemplo: “O receptor deve estar ligado na tomada.”, “O receptor deve estar ligado ao modulador por sua entrada RF.” ou “O receptor deve estar com uma interface de rede ativa e conectada à Internet.”). Se o campo não for necessário, deve-se usar “N/A”;  
* Pré-condição do ambiente de teste: lista em tópicos que indica o que precisa ser preparado no ambiente de teste anteriormente à execução do teste e que merece destaque dado o objetivo do caso de teste. Ele não deve conter informações óbvias ou que sejam amplamente conhecidas para o conjunto dos casos de teste (por exemplo: “O servidor de mídias deve estar na mesma rede do receptor.”). Se o campo não for necessário, deve-se usar “N/A”;  
* Artefatos de entrada: conjunto dos artefatos de teste que são usados como entrada para o caso de teste, indicados por seus IDs e com as correspondências internas relevantes para o caso de teste entre parênteses;  
* Ações do testador: lista numerada de passos a serem seguidos pelo testador para executar o caso de teste depois de as pré-condições do receptor e do ambiente de teste serem atendidas;  
* Resultados esperados: lista dos resultados esperados a serem observados pelo testador com o número do passo correspondente na lista de ações do testador. Apenas os resultados parciais e final de relevância para o caso de teste devem ser listados;  
* Notas: lista em tópicos de observações a respeito do caso de teste que não caibam como informação nos campos anteriores. Se não houver, deve-se usar “N/A”.

Outros exemplos fictícios de descrição dos casos de teste de testes funcionais são:

| ID | ST3\_F\_TC\_001\_002 |
| :---- | :---- |
| **ID do grupo de funcionalidades** | ST3\_F\_G\_001 |
| **Objetivo** | Verificar se uma nova varredura de canais é executada quando o receptor está em standby e se as novas Bootstrap Applications encontradas são apresentadas no Application Catalog sem remover as Bootstrap Applications existentes. |
| **Obrigatoriedade** | Obrigatório |
| **Tipo de teste quanto à forma de execução** | Manual |
| **Pré-condição do receptor** | O receptor deve ter um canal sintonizado com Bootstrap Applications no Application Catalog; O receptor deve ter um canal não sintonizado; O receptor deve estar pronto para executar uma nova varredura de canais quando entrar em standby. |
| **Pré-condição do ambiente de teste** | N/A |
| **Artefatos de entrada** | ST3\_PCAP\_001 (ST3\_BAMT\_001) ST3\_PCAP\_003 (ST3\_BAMT\_003) |
| **Ações do testador** | 1\. Modular o PCAP de um canal sintonizado e com Bootstrap Applications no Application Catalog; 2\. Entrar no Application Catalog; 3\. Entrar nas Bootstrap Applications; 4\. No modulador, substituir o PCAP por aquele com Bootstrap Applications novas, utilizando um canal não sintonizado pelo receptor; 5\. Desligar o receptor; 6\. Aguardar a execução da varredura de canais em standby; 7\. Ligar o receptor e entrar no Application Catalog. |
| **Resultados esperados** | 3\. Os conteúdos audiovisuais das Bootstrap Applications são apresentados; 7\. As Bootstrap Applications novas são apresentadas juntamente com as Bootstrap Applications existentes anteriormente. |
| **Notas** | N/A |

| ID | ST3\_F\_TC\_001\_003 |
| :---- | :---- |
| **ID do grupo de funcionalidades** | ST3\_F\_G\_001 |
| **Objetivo** | Verificar se uma nova varredura de canais é executada quando o telespectador solicita a atualização das Bootstrap Applications e se as novas Bootstrap Applications encontradas são apresentadas no Application Catalog sem remover as Bootstrap Applications existentes. |
| **Obrigatoriedade** | Obrigatório |
| **Tipo de teste quanto à forma de execução** | Manual |
| **Pré-condição do receptor** | O receptor deve ter um canal sintonizado com Bootstrap Applications no Application Catalog. |
| **Pré-condição do ambiente de teste** | N/A |
| **Artefatos de entrada** | ST3\_PCAP\_001 (ST3\_BAMT\_001) ST3\_PCAP\_004 (ST3\_BAMT\_004) |
| **Ações do testador** | 1\. Modular o PCAP de um canal sintonizado e com Bootstrap Applications no Application Catalog; 2\. Entrar no Application Catalog; 3\. Entrar nas Bootstrap Applications; 4\. No modulador, substituir o PCAP por aquele com Bootstrap Applications novas, utilizando um canal não sintonizado pelo receptor; 5\. Executar a atualização das Bootstrap Applications como recurso do telespectador; 6\. Voltar ao Application Catalog. |
| **Resultados esperados** | 3\. Os conteúdos audiovisuais das Bootstrap Applications são apresentados; 5\. As novas Bootstrap Applications são encontradas; 6\. As Bootstrap Applications encontradas são apresentadas juntamente com a Bootstrap Applications existentes anteriormente. |
| **Notas** | N/A |

| ID | ST3\_F\_TC\_001\_004 |
| :---- | :---- |
| **ID do grupo de funcionalidades** | ST3\_F\_G\_001 |
| **Objetivo** | Verificar se o Application Catalog é acessível por meio do ícone da TV 3.0 na tela inicial da PRP ou por meio da função de controle remoto “TV 3.0” implementada como tecla física no controle remoto. |
| **Obrigatoriedade** | Obrigatório |
| **Tipo de teste quanto à forma de execução** | Manual |
| **Pré-condição do receptor** | N/A |
| **Pré-condição do ambiente de teste** | N/A |
| **Artefatos de entrada** | N/A |
| **Ações do testador** | 1\. Entrar na tela inicial da PRP; 2\. Selecionar o ícone da TV 3.0; 3\. Sair da TV 3.0 AoP; 4\. Pressionar no controle remoto a tecla da função de controle remoto “TV 3.0”. |
| **Resultados esperados** | 1\. O ícone da TV 3.0 está presente na tela inicial da PRP; 2\. O Application Catalog é apresentado; 4\. O Application Catalog é apresentado. |
| **Notas** | N/A |

A seção 7 apresenta o nome e a localização do documento com todo o conjunto de casos de teste dos testes funcionais próprios da suíte de testes. Esse documento deve conter o que for levantado pelas equipes designadas para a construção do material, depois de aprovado pelo SGT Suíte de Testes.

#### 6.2.2.4. Descrição das assertivas de teste de testes de cobertura {#6.2.2.4.-descrição-das-assertivas-de-teste-de-testes-de-cobertura}

As assertivas de teste de testes de cobertura devem ser apresentados em inglês, na forma de tabela conforme os exemplos fictícios a seguir:

| Test Assertion ID | ST3\_C\_TA\_004\_001 |
| :---- | :---- |
| **References** | ABNT NBR 25608, clauses 7.7, A.3.5, C.3.4 e C.6.7.1. |
| **Target** | RP attribute “manufacturer brand name” |
| **Normative statement** | Table 2 — Static platform capabilities or attributes  **Platform capability or attribute** **Attribute name** **Semantics** Manufacturer brand name manufacturer Name registered by the manufacturer that is assigned to a product or series of products that function as TV 3.0 receiver. It is recognizable by the viewer and used for the purpose of identification in the marketplace. It shall be the same as displayed in the product information menu of the PRP. The manufacturer  shall ensure the uniqueness of the receiverUUID for all devices identified with the same manufacturer brand name. Table A.18 — Environment variables related to platform capabilities and attributes **Variable** **Platform capability or attribute** **Value type** system.manufacturer Manufacturer brand name string Clause C.3.4 The response to this request shall contain the headers specific to TV 3.0 WebServices, including the server characteristics and additional information about the device. These shall have the following names: \- Server-BaseURL \- Server-SecureBaseURL \- Server-PairingMethods \- Device-BrandName \- Device-Model \- Device-FriendlyName (...) The format of the Server-PairingMethods header is described in C.4.3. The headers prefixed by "Device-" denote the platform attributes "manufacturer brand name", "model" and "friendly name", respectively (see 7.7). Table C.40 — Specification of the API for querying the platform’s features, capabilities and resources **Description:** It provides information for capabilities and attributes from the RP and specific to the TV 3.0 AoP (see 7.7). **Response example/format:** {     "platformCapabilities": {         ...,         "displayLayers": \[             {"type": "video", "w": \<w\_px\>, "h": \<h\_px\>},             {"type": "graphics", "w": \<w\_px\>, "h": \<h\_px\>},         \],     } } Where the platformCapabilities object contains all fields with same name and semantics defined in 7.7 (Table 2 and Table 3\)   (...)  |
| **Test Case IDs** | [ST3\_C\_TC\_004\_001\_001](#st3_c_tc_004_001_001) [ST3\_C\_TC\_004\_001\_002](#st3_c_tc_004_001_002) [ST3\_C\_TC\_004\_001\_003](#st3_c_tc_004_001_003) |

| Test Assertion ID | ST3\_C\_TA\_019\_001 |
| :---- | :---- |
| **References** | ABNT NBR 25608, clause 10.3.2. |
| **Target** | Minimum volatile memory size for Broadcaster Applications within the same DTV service context. |
| **Normative statement** | The minimum total size of the volatile memory that shall be available for Broadcaster Applications shall make it possible to accommodate audiovisual content corresponding to the minimum buffer size specified, GIF, JPEG and PNG images corresponding to the minimum decoding capacity specified and at least 20 MB more for the application code and other associated data. For 4K@60fps receiver profiles, as defined in ABNT NBR 25609, a minimum of 112 MB of total volatile memory shall be available for Broadcaster Applications. For 4K@120fps receiver profiles, as defined in ABNT NBR 25609, a minimum of 150 MB of total volatile memory shall be available for Broadcaster Applications. For 8K@60fps receiver profiles, as defined in ABNT NBR 25609, a minimum of 187 MB of total volatile memory shall be available for Broadcaster Applications.  |
| **Test Case IDs** | [ST3\_C\_TC\_019\_001\_001](#st3_c_tc_004_001_001) [ST3\_C\_TC\_019\_001\_002](#st3_c_tc_004_001_002) [ST3\_C\_TC\_019\_001\_003](#st3_c_tc_019_001_003) |

#### 6.2.2.5. Descrição dos casos de teste de testes de cobertura {#6.2.2.5.-descrição-dos-casos-de-teste-de-testes-de-cobertura}

Os casos de teste de testes de cobertura devem ser apresentados na forma de tabela conforme os exemplos fictícios a seguir:

| Test Case ID | ST3\_C\_TC\_004\_001\_001 |
| :---- | :---- |
| **Test Assertion ID** | [ST3\_C\_TA\_004\_001](#st3_c_ta_004_001) |
| **Objective** | Verify whether the RP attribute “manufacturer brand name” can be obtained by a TV 3.0 Ginga-NCL application through the NCL Components API environment variable system.manufacturer. |
| **Requirement level** | Mandatory |
| **Execution Type** | Manual |
| **Receiver Preconditions** | N/A |
| **Test Environment Preconditions** | N/A |
| **Test Case Dependencies** | N/A |
| **Input Artifacts** | ST3\_C\_3GNApp\_XXX |
| **Tester Actions** | 1\. Verify the manufacturer brand name in the PRP product information menu. 2\. Run the test Broadcaster Application. 3\. Verify the manufacturer brand name displayed on the screen. |
| **Expected Results** | 3\. The manufacturer brand name matches the one displayed in the PRP product information menu. |
| **Notes** | N/A |

| Test Case ID | ST3\_C\_TC\_004\_001\_002 |
| :---- | :---- |
| **Test Assertion ID** | [ST3\_C\_TA\_004\_001](#st3_c_ta_004_001) |
| **Objective** | Verify whether the Device-BrandName header in the response to the request sent to the URL specified by the LOCATION header in the response to the HTTP M-SEARCH method of the TV 3.0 WebServices discovery mechanism for non-local clients corresponds to the RP attribute “manufacturer brand name”. |
| **Requirement level** | Mandatory |
| **Execution Type** | Manual |
| **Receiver Preconditions** | N/A |
| **Test Environment Preconditions** | N/A |
| **Test Case Dependencies** | N/A |
| **Input Artifacts** | ST3\_C\_CompApp\_XXX |
| **Tester Actions** | 1\. Verify the manufacturer brand name in the PRP product information menu. 2\. Run the test Companion Application. 3\. Verify the manufacturer brand name displayed on the remote device screen. |
| **Expected Results** | 3\. The manufacturer brand name matches the one displayed in the PRP product information menu. |
| **Notes** | N/A |

| Test Case ID | ST3\_C\_TC\_004\_001\_003 |
| :---- | :---- |
| **Test Assertion ID** | [ST3\_C\_TA\_004\_001](#st3_c_ta_004_001) |
| **Objective** | Verify whether the RP attribute “manufacturer brand name” can be obtained through the TV 3.0 WebServices API for querying platform characteristics, capabilities, and resources. |
| **Requirement level** | Mandatory |
| **Execution Type** | Manual |
| **Receiver Preconditions** | N/A |
| **Test Environment Preconditions** | N/A |
| **Test Case Dependencies** | N/A |
| **Input Artifacts** | ST3\_C\_3GHApp\_XXX |
| **Tester Actions** | 1\. Verify the manufacturer brand name in the PRP product information menu. 2\. Run the test Broadcaster Application. 3\. Verify the manufacturer brand name displayed on the screen. |
| **Expected Results** | 3\. The manufacturer brand name matches the one displayed in the PRP product information menu. |
| **Notes** | N/A |

| Test Case ID | ST3\_C\_TC\_019\_001\_001 |
| :---- | :---- |
| **Test Assertion ID** | [ST3\_C\_TA\_019\_001](#st3_c_ta_019_001) |
| **Objective** | Verify whether a single Broadcaster Application within a DTV service context is capable of occupying at least 112 MB of volatile memory on a BDR-4K@60fps, STB-4K@60fps, or GTW-4K@60fps receiver profile. |
| **Requirement level** | Mandatory for the BDR-4K@60fps, STB-4K@60fps, and GTW-4K@60fps profiles. |
| **Execution Type** | Automatic |
| **Receiver Preconditions** | N/A |
| **Test Environment Preconditions** | N/A |
| **Test Case Dependencies** | N/A |
| **Input Artifacts** | ST3\_C\_3GHApp\_XXX |
| **Tester Actions** | 1\. Run the test Broadcaster Application as the only Broadcaster Application within a DTV service context. |
| **Expected Results** | 1\. The test case is successful. |
| **Notes** | N/A |

| Test Case ID | ST3\_C\_TC\_019\_001\_002 |
| :---- | :---- |
| **Test Assertion ID** | [ST3\_C\_TA\_019\_001](#st3_c_ta_019_001) |
| **Objective** | Verify whether a single Broadcaster Application within a DTV service context is capable of occupying at least 150 MB of volatile memory on a BDR-4K@120fps, STB-4K@120fps, or GTW-4K@120fps receiver profile. |
| **Requirement level** | Mandatory for the BDR-4K@120fps, STB-4K@120fps, and GTW-4K@120fps profiles. |
| **Execution Type** | Automatic |
| **Receiver Preconditions** | N/A |
| **Test Environment Preconditions** | N/A |
| **Test Case Dependencies** | N/A |
| **Input Artifacts** | ST3\_C\_3GHApp\_XXX |
| **Tester Actions** | 1\. Run the test Broadcaster Application as the only Broadcaster Application within a DTV service context. |
| **Expected Results** | 1\. The test case is successful. |
| **Notes** | N/A |

| Test Case ID | ST3\_C\_TC\_019\_001\_003 |
| :---- | :---- |
| **Test Assertion ID** | [ST3\_C\_TA\_019\_001](#st3_c_ta_019_001) |
| **Objective** | Verify whether a single Broadcaster Application within a DTV service context is capable of occupying at least 187 MB of volatile memory on a BDR-8K@60fps, STB-8K@60fps, or GTW-8K@60fps receiver profile. |
| **Requirement level** | Mandatory for the BDR-8K@60fps, STB-8K@60fps, and GTW-8K@60fps profiles. |
| **Execution Type** | Automatic |
| **Receiver Preconditions** | N/A |
| **Test Environment Preconditions** | N/A |
| **Test Case Dependencies** | N/A |
| **Input Artifacts** | ST3\_C\_3GHApp\_XXX |
| **Tester Actions** | 1\. Run the test Broadcaster Application as the only Broadcaster Application within a DTV service context. |
| **Expected Results** | 1\. The test case is successful. |
| **Notes** | N/A |

A seção 7 apresenta o nome e a localização da pasta que contém todo o conjunto de assertivas e casos de teste dos testes de cobertura próprios da suíte de testes. Essa pasta  deve conter o que for levantado pelas equipes designadas para a construção do material, depois de aprovado pelo SGT Suíte de Testes.

### 6.2.3. Casos de teste da CTA-5000-F {#6.2.3.-casos-de-teste-da-cta-5000-f}

Para os testes de cobertura, são considerados, além dos casos de teste próprios, aqueles da suíte de testes da CTA-5000-F, que é a norma adotada como referência principal para o suporte mínimo esperado do user agent da máquina de apresentação TV 3.0 Ginga-HTML5. Para a incorporação à suíte da TV 3.0, os artefatos de teste dessa suíte externa devem ser empacotados como Broadcaster Application do tipo TV 3.0 Ginga-HTML5.

## 6.3. Monomídias e multimídias {#6.3.-monomídias-e-multimídias}

### 6.3.1. Introdução {#6.3.1.-introdução}

Todas as monomídias e multimídias empregadas na suíte de testes devem ser devidamente identificadas e descritas. Depois de disponibilizadas como arquivos, elas devem ser reutilizadas ao máximo entre os diferentes artefatos de teste – sejam eles de testes funcionais ou de cobertura –, evitando-se a criação de uma quantidade desnecessariamente elevada desses artefatos.

### 6.3.2. Identificadores de monomídias e multimídias {#6.3.2.-identificadores-de-monomídias-e-multimídias}

Os identificadores de monomídias e multimídias são apresentados na tabela a seguir:

| Item identificável de monomídia ou multimídia | Identificador |
| :---- | :---- |
| Monomídia de áudio | ST3\_\<F/C\>\_AUDIO\_XXX |
| Monomídia de fonte | ST3\_\<F/C\>\_FONT\_XXX |
| Monomídia de imagem | ST3\_\<F/C\>\_IMAGE\_XXX |
| Monomídia de legendas | ST3\_\<F/C\>\_SUBTITLE\_XXX |
| Monomídia de texto | ST3\_\<F/C\>\_TEXT\_XXX |
| Monomídia de vídeo | ST3\_\<F/C\>\_VIDEO\_XXX |
| Multimídia de de áudio, vídeo e legendas | ST3\_\<F/C\>\_MMEDIA\_XXX |
| Multimídia de streaming adaptativo | ST3\_\<F/C\>\_HSTREAM\_XXX |

Para todos os casos, “\<F/C\>” indica se a monomídia ou multimídia pertence aos testes funcionais ou de cobertura e “XXX” é um valor numérico sequencial.

### 6.3.3. Descrição das monomídias e multimídias {#6.3.3.-descrição-das-monomídias-e-multimídias}

Todas as monomídias e multimídias devem ser descritas em detalhes segundo o seu tipo e conforme os exemplos fictícios dados nas tabelas a seguir, aplicáveis aos testes funcionais:

* Monomídia de fonte:

| ID da mídia | MIME type | Nome do arquivo | Nome da fonte |
| :---- | :---- | :---- | :---- |
| ST3\_F\_FONT\_001 | font/ttf | st3-f-font-001.ttf | Arial |

* Monomídia de texto:

| ID da mídia | MIME type | Conteúdo | Nome do arquivo | Character set |
| :---- | :---- | :---- | :---- | :---- |
| ST3\_F\_TEXT\_001 | text/plain | Texto aleatório com mais de 200 caracteres. | st3-f-text-001.txt | ISO/IEC 8859-1 |

* Monomídia de imagem:

| ID da mídia | MIME type | Conteúdo | Nome do arquivo | Tamanho/relação de aspecto | Amostragem | Bit depth | Colorimetria |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| ST3\_F\_IMAGE\_001 | image/jpeg | Paisagem colorida. | st3-f-image-001.jpg | 640 x 360 (16:9) | YCbCr 4:2:0 | 8-bit/componente | ITU-R BT.709 |

* Monomídia de vídeo:

| ID da mídia | MIME type | Conteúdo | Nome do arquivo | Duração | Overall bitrate mode | Codificação | Resolução/relação de aspecto | Scanning | Amostragem | Bit depth | Taxa de quadros | Video bitrate mode | Video bitrate | Colorimetria |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| ST3\_F\_VIDEO\_001 | video/mp4 | Cena com movimento e pessoas conversando. | st3-f-video-001.mp4 | 60 s | CBR | H.264/AVC HP @ 4.1 | 1920 x 1080 (16:9) | Progressivo | YCbCr 4:2:0 | 8-bit/componente | 59,94 fps | CBR | 20 Mbps | ITU-R BT.709 |

* Monomídia de áudio:

| ID da mídia | MIME type | Conteúdo | Nome do arquivo | Duração | Overall bitrate mode | Codificação | Taxa de amostragem | Bit depth | Multiplexação | Configuração de canal | Audio bitrate mode | Audio bitrate |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| ST3\_F\_AUDIO\_001 | audio/mp4 | Diálogo das pessoas conversando no ST3\_VIDEO\_001. | st3-f-audio-001.mp4 | 60 s | CBR | MPEG-4 AAC LC @ L2 | 48 kHz | 16-bit | LATM/LOAS | 2.0 | CBR | 192 kbps |

* Monomídia de legendas:

| ID da mídia | MIME type | Conteúdo | Nome do arquivo | Character set |
| :---- | :---- | :---- | :---- | :---- |
| ST3\_F\_SUBTITLE\_001 | application/ttml+xml | Legendas da cena de ST3\_F\_VIDEO\_001. | st3-f-subtitle-001.ttml | ISO/IEC 8859-1 |

* Multimídia de áudio, vídeo e legendas

| ID da mídia | Nome do arquivo | ID do vídeo | ID do áudio | ID das legendas |
| :---- | :---- | :---- | :---- | :---- |
| ST3\_F\_MMEDIA\_001 | st3-f-mmedia-001.mp4 | ST3\_F\_VIDEO\_001 | ST3\_F\_AUDIO\_001 | ST3\_F\_SUBTITLE\_001 |

* Multimídia de streaming adaptativo

| ID da mídia | Nome do arquivo | IDs do vídeos | IDs do áudios | ID das legendas | Protocolo |
| :---- | :---- | :---- | :---- | :---- | :---- |
| ST3\_F\_HSTREAM\_001 | st3-f-hstream-001.zip | ST3\_F\_VIDEO\_001 | ST3\_F\_AUDIO\_001 | ST3\_F\_SUBTITLE\_001 | DASH |
| ST3\_F\_HSTREAM\_002 | st3-f-hstream-002.zip | ST3\_F\_VIDEO\_001 | ST3\_F\_AUDIO\_001 | ST3\_F\_SUBTITLE\_001 | HLS |

A mesma descrição também é aplicável às monomídias e multimídias de testes de cobertura, com o devido ajuste dos identificadores e dos nomes dos arquivos associados.

### 6.3.4. Geração de monomídias e multimídias {#6.3.4.-geração-de-monomídias-e-multimídias}

As equipes designadas para a construção da suíte de testes devem gerar as monomídias e multimídias a serem utilizadas nos artefatos de testes que precisam delas, apresentando todo o detalhamento de como foram criadas ao SGT Suíte de Testes a fim de que este faça o registro na tabela de descrição correspondente.

Quando, para áudio, vídeo e legendas, essa geração demandar um conhecimento técnico específico ou uma ferramenta proprietária de difícil acesso, essas equipes devem apresentar uma solicitação ao SGT Suíte de Testes para que seja encaminhada ao GT Áudio, Vídeo e Legendas. Para isso, deve ser lançada uma issue no GitLab com um título que resuma bem o pedido e com uma descrição que contenha os seguintes campos:

* Conteúdo: descreve o conteúdo da monomídia ou multimídia a ser gerada caso ele não exista entre as monomídias ou multimídias já criadas ou apresenta “O mesmo de \<ID da monomídia ou multimídia\>” caso exista e o interesse na geração seja outro;  
* Parâmetros de codificação: indica os principais parâmetros de codificação a serem utilizados para a codificação do vídeo ou do áudio e que merecem destaque para o pedido de geração. Quando o campo não for aplicável, deve-se usar “N/A”.

## 6.4. Streams {#6.4.-streams}

### 6.4.1. Introdução {#6.4.1.-introdução}

Sempre que necessário as aplicações de teste devem ser introduzidas em streams no formato de TS ou PCAP conforme o tipo de transmissão relacionada, em TV 2.X ou TV 3.0, respectivamente.

Os documentos XML utilizados como metadados da Camada de Transporte para a geração dos PCAPs devem ser devidamente identificados e destacados em arquivos.

### 6.4.2. Identificadores relacionados aos streams {#6.4.2.-identificadores-relacionados-aos-streams}

Os identificadores relacionados aos streams são apresentados na tabela a seguir:

| Item identificável relacionado a stream | Identificador |
| :---- | :---- |
| Fluxo de transporte MPEG-TS | ST3\_\<F/C\>\_TS\_XXX |
| Captura de rede PCAP com STLTP | ST3\_\<F/C\>\_PCAP\_XXX |
| Documento XML de AEAT | ST3\_\<F/C\>\_AEAT\_XXX |
| Documento XML de BALD | ST3\_\<F/C\>\_BALD\_XXX |
| Documento XML de BAMT | ST3\_\<F/C\>\_BAMT\_XXX |
| Documento XML de Content do ESG | ST3\_\<F/C\>\_ESG\_CONTENT\_XXX |
| Documento XML de PRRD | ST3\_\<F/C\>\_PRRD\_XXX |
| Documento XML de Schedule do ESG | ST3\_\<F/C\>\_ESG\_SCHEDULE\_XXX |
| Documento XML de Service do ESG | ST3\_\<F/C\>\_ESG\_SERVICE\_XXX |

“\<F/C\>” indica se o item identificável pertence aos testes funcionais ou de cobertura e “XXX” é um valor numérico sequencial.

### 6.4.3. Manutenção dos streams {#6.4.3.-manutenção-dos-streams}

Quando um membro do SGT Suíte de Testes ou um desenvolvedor da suíte de testes identificar um erro em um stream anteriormente gerado e incorporado à suíte, para solicitar a correção, ele deve abrir uma issue no projeto “TV 3.0 Test Suite” do GitLab com um título que resuma bem a questão a ser tratada e uma descrição contendo as seguintes seções:

* Background: descreve o contexto da issue;  
* Issue(s): descreve brevemente o problema identificado a partir do confronto entre o contexto descrito em “Background” e o que foi considerado para o stream no seu estado corrente. Essa descrição deve ser feita preferencialmente em um único item (com o nome da seção “Issue”, no singular) ou alternativamente em mais de um item (com o nome da seção “Issues”, no plural) quando for interessante avaliar todos eles em conjunto;  
* Proposta de solução: descreve uma proposta para resolver o problema descrito em “Issue” ou “Issues” que o solicitante entenda como a melhor possível.

Cabe ao SGT Suíte de Testes revisar o pedido apresentado e autorizar o solicitante a gerar uma nova versão do stream conforme a proposta apresentada ou designar um membro do próprio subgrupo para fazê-lo.

## 6.5. Aplicações de teste {#6.5.-aplicações-de-teste}

### 6.5.1. Tipos de aplicação de teste {#6.5.1.-tipos-de-aplicação-de-teste}

Quanto à sua função básica para os casos de teste, as aplicações de teste dividem-se em 2 tipos. São eles:

* Aplicação de teste principal: aplicação que executa os casos de teste;  
* Aplicação de teste auxiliar: aplicação utilizada em conjunto com a aplicação de teste principal, servindo como alvo para os casos de teste. Uma aplicação de teste principal não pode ser utilizada como aplicação de teste auxiliar de uma outra aplicação de teste principal.

Além disso, em relação ao seu ambiente de execução, elas podem ser:

* Aplicação do tipo TV 3.0 Ginga-HTML5: aplicação Ginga para a máquina de apresentação TV 3.0 Ginga-HTML5;  
* Aplicação do tipo TV 3.0 Ginga-NCL: aplicação Ginga para a máquina de apresentação TV 3.0 Ginga-NCL;  
* Aplicação do tipo Ginga-HTML5: aplicação Ginga para a máquina de apresentação Ginga-HTML5, de TV 2.X;  
* Aplicação do tipo Ginga-NCL: aplicação Ginga para a máquina de apresentação Ginga-NCL, de TV 2.X;  
* Aplicação do tipo Companion Application: aplicação escrita em HTML5, JavaScript e CSS que serve como aplicação de cliente não-local para o Ginga CC WebServices ou TV 3.0 WebServices ou como referência para a aplicação de cliente local stand-alone do Ginga CC WebServices ou TV 3.0 WebServices nas linguagens próprias e configurações dos sistemas operacionais, cabendo aos fabricantes os ajustes necessários.

### 6.5.2. Script auxiliar de aplicação de teste principal {#6.5.2.-script-auxiliar-de-aplicação-de-teste-principal}

Uma aplicação de teste principal pode ter um script associado, que, sendo executado ao mesmo tempo, fornece à aplicação recursos externos além das aplicações de teste auxiliares. Esse script deve ser escrito em Python.

### 6.5.3. Identificadores relacionados às aplicações de teste {#6.5.3.-identificadores-relacionados-às-aplicações-de-teste}

Os identificadores relacionados às aplicações de teste são apresentados na tabela a seguir:

| Item identificável relacionado a aplicações de teste | Identificador |
| :---- | :---- |
| Aplicação de teste principal do tipo Ginga-HTML5 (TV 2.X) | ST3\_\<F/C\>\_2GHApp\_XXX |
| Aplicação de teste principal do tipo Ginga-NCL (TV 2.X) | ST3\_\<F/C\>\_2GNApp\_XXX |
| Aplicação de teste principal do tipo TV 3.0 Ginga-HTML5 | ST3\_\<F/C\>\_3GHApp\_XXX |
| Aplicação de teste principal do tipo TV 3.0 Ginga-NCL | ST3\_\<F/C\>\_3GNApp\_XXX |
| Aplicação de teste principal do tipo Companion Application | ST3\_\<F/C\>\_CompApp\_XXX |
| Aplicação de teste auxiliar | \<Identificador da aplicação de teste principal\>\_AUX\_XXX |
| Script auxiliar de aplicação de teste principal | \<Identificador da aplicação de teste principal\>\_SCRIPT |

“\<F/C\>” indica se o item identificável pertence aos testes funcionais ou de cobertura e “\<Identificador da aplicação de teste principal\>” indica o identificador da aplicação de teste principal com que a aplicação de teste auxiliar ou o script auxiliar estão relacionados. Além disso, “XXX” é um valor numérico sequencial.

### 6.5.4. Arquivo “README.md” da aplicação de teste principal {#6.5.4.-arquivo-“readme.md”-da-aplicação-de-teste-principal}

Cada aplicação de teste principal deve apresentar um arquivo “README.md” com as informações mais importantes dela e dos seus casos de teste. Para teste funcional, o conteúdo desse arquivo deve seguir o exemplo fictício a seguir:

\# ST3\_F\_3GHApp\_001

\#\# PCAP/TS, XMLs, monomedias/multimedias, auxiliary test applications and auxiliary script

| PCAP/TS ID | ST3\_F\_PCAP\_001 |
| :---- | :---- |
| XML IDs | \- ST3\_F\_BAMT\_001 \- ST3\_F\_BALD\_001 |
| Monomedia/multimedia IDs | \- ST3\_F\_IMAGE\_001 \- ST3\_F\_TEXT\_001 |
| Auxiliary test application IDs | \- ST3\_F\_3GHApp\_001\_AUX\_001 |
| Auxiliary script ID | ST3\_F\_3GHApp\_001\_SCRIPT |

\#\# Test cases

| Functionalities group ID | Test case ID |
| :---- | :---- |
| ST3\_F\_G\_001 | ST3\_F\_TC\_001\_001 |
|  | ST3\_F\_TC\_001\_002 |

Para a tabela de PCAP/TS, XMLs, monomídias/multimídias, aplicações de teste auxiliares e script auxiliar, quando o campo não for aplicável, deve-se usar “N/A”.

Para a aplicação de teste principal de teste de cobertura, o conteúdo deve seguir este outro exemplo fictício:

\# ST3\_C\_3GHApp\_001

\#\# PCAP/TS, XMLs, monomedias/multimedias, auxiliary test applications and auxiliary script

| PCAP/TS ID | ST3\_C\_PCAP\_001 |
| :---- | :---- |
| XML IDs | \- ST3\_C\_BAMT\_001 \- ST3\_C\_BALD\_002 |
| Monomedia/multimedia IDs | \- ST3\_C\_AUDIO\_001 |
| Auxiliary test application IDs | \- ST3\_C\_3GHApp\_001\_AUX\_001 |
| Auxiliary script ID | ST3\_C\_3GHApp\_001\_SCRIPT |

\#\# Test cases

| Functionality ID | Assertion ID | Test case ID |
| :---- | :---- | :---- |
| ST3\_C\_F\_001 | ST3\_C\_TA\_001\_001 | ST3\_C\_TC\_001\_001\_001 |
|  |  | ST3\_C\_TC\_001\_001\_002 |
|  | ST3\_C\_TA\_001\_002 | ST3\_C\_TC\_001\_002\_001 |
| ST3\_C\_F\_002 | ST3\_C\_TA\_002\_001 | ST3\_C\_TC\_002\_001\_001 |

### 6.5.5. Módulos comuns das aplicações de teste {#6.5.5.-módulos-comuns-das-aplicações-de-teste}

Para assegurar um bom reaproveitamento de código e, assim, facilitar a manutenção da suíte de testes, as aplicações de teste, sejam elas de testes funcionais ou de cobertura, principais ou auxiliares, devem utilizar os seguintes módulos comuns:

* AudioVideoPlayer: módulo que instancia o exibidor de áudio e vídeo do user agent da máquina de apresentação Ginga-HTML5 e que permite o controle da reprodução desse conteúdo. Esse módulo não se aplica ao Ginga-NCL.  
* ButtonsBox: módulo de UI que mostra como botões na tela as possíveis teclas de serem pressionadas pelo testador a cada passo da interação durante a execução da aplicação de teste.  
* GingaCCWebServices: módulo que trata as requisições ao Ginga CC WebServices, de TV 2.X, para aplicações que as utilizam como recurso acessório para as suas estratégias de teste. Esse módulo não deve ser usado para as aplicações de teste que têm o objetivo direto de verificar as APIs do Ginga CC WebServices;  
* InformationBox: módulo de UI que mostra na aplicação de teste o ID, as pré-condições do ambiente de teste e do receptor e as ações do testador;  
* NotificationBar: módulo de UI que mostra na parte inferior da tela uma barra com uma linha de mensagem a ser passada para o testador durante a execução dos casos de teste. Esse módulo pode mostrar quantas mensagens forem necessárias durante a execução da aplicação, mas sempre substituindo a anterior depois da primeira. Se não for utilizada, a barra não deve aparecer na aplicação;  
* ResultsBox: módulo de UI que mostra no lado direito da tela uma tabela com os casos de uso já executados e o resultado de cada um, podendo ser “Pass”, “Fail” ou “Skipped” (ver 6.4.3). Caso a lista de resultados não caiba na tela, o módulo deve dividi-la em páginas;  
* TV30WebServices: módulo que trata as requisições ao TV 3.0 WebServices para aplicações que as utilizam como recurso acessório para as suas estratégias de teste. Esse módulo não deve ser usado para as aplicações de teste que têm o objetivo direto de verificar as APIs do TV30WebServices.

Isso significa que as aplicações de teste não devem implementar internamente os recursos fornecidos por esses módulos, mas utilizá-los por meio de importação de código externo.

### 6.5.6. Arquivos de configuração do testador {#6.5.6.-arquivos-de-configuração-do-testador}

Naturalmente, as aplicações de teste utilizam valores de entrada para exercitar determinado recurso e esperam valores de saída correspondentes a essas entradas. Em geral, ambos devem ser definidos diretamente no código das aplicações que os utilizam. Entretanto, quando envolverem aspectos que não possam ser tratados pelos artefatos de teste — seja por dependerem de decisões específicas da implementação sob teste, seja por estarem relacionados ao ambiente de execução dos testes —, esses valores devem, excepcionalmente, ser segregados para a configuração do testador por meio de arquivos separados de código.

Nesses casos, toda variável que armazene tais valores deve ser acompanhada de um comentário no código que justifique a excepcionalidade e oriente claramente o testador quanto à forma de preenchimento.

### 6.5.7. Organização dos diretórios e arquivos {#6.5.7.-organização-dos-diretórios-e-arquivos}

Os arquivos e diretórios das aplicações de teste, sejam elas Broadcaster Applications ou Companion Applications, devem ser organizados em um único repositório Git de acordo com a seguinte estrutura:

/  
├── applications/  
├── common/  
│   ├── external-libs/  
│   │   ├── js/  
│   │   └── lua/  
│   └── modules/  
│       ├── audio-video-player/  
│       │   ├── css/  
│       │   └── js/  
│       ├── buttons-box/  
│       │   ├── css/  
│       │   ├── js/  
│       │   └── lua/  
│       ├── ginga-cc-webservices/  
│       │   ├── js/  
│       │   └── lua/  
│       ├── information-box/  
│       │   ├── css/  
│       │   ├── js/  
│       │   └── lua/  
│       ├── notification-bar/  
│       │   ├── css/  
│       │   ├── js/  
│       │   └── lua/  
│       ├── results-box/  
│       │   ├── css/  
│       │   ├── js/  
│       │   └── lua/  
│       └── tv30-webservices/  
│           ├── js/  
│           └── lua/  
├── configuration/  
│  ├── receiver-specific/  
│  │   ├── js/  
│  │   └── lua/  
│  └── test-environment/  
│      ├── js/  
│      └── lua/  
├── scripts/  
└── xmls/

Os nomes dos diretórios e arquivos devem ser formados por uma ou mais palavras em letras minúsculas, seguindo o "kebab-case" quando houver mais de uma palavra.

“applications” é o diretório que contém um subdiretório para cada aplicação de teste, com o seu código e ativos específicos, além do arquivo “README.md” quando aplicável. A organização interna desses subdiretórios deve respeitar os exemplos dados na tabela a seguir conforme o tipo de aplicação de teste:

| Tipo de aplicação de teste | Exemplo de estrutura de diretórios e arquivos |
| :---- | :---- |
| Aplicação de teste principal do tipo TV 3.0 Ginga-HTML5 | applications/ └── st3-f-3ghapp-001     ├── assets/     ├── css/     │   └── style.css     ├── index.html     ├── js/     │   └── main.js     └── README.md |
| Aplicação de teste principal do tipo TV 3.0 Ginga-NCL | applications/ └── st3-f-3gnapp-001     ├── assets/     ├── lua/     │   └── main.lua     ├── main.ncl     └── README.md |
| Aplicação de teste principal do tipo Ginga-HTML5 | applications/ └── st3-f-2ghapp-001     ├── assets/     ├── css/     │   └── style.css     ├── index.html     ├── js/     │   └── main.js     └── README.md |
| Aplicação de teste principal do tipo Ginga-NCL | applications/ └── st3-f-2gnapp-001     ├── assets/     ├── lua/     │   └── main.lua     ├── main.ncl     └── README.md |
| Aplicação de teste principal do tipo Companion Application | applications/ └── st3-f-compapp-001     ├── assets/     ├── css/     │   └── style.css     ├── index.html     ├── js/     │   └── main.js     └── README.md |
| Aplicação de teste auxiliar | applications/ └── st3-f-3gnapp-001-aux-001     ├── assets/     ├── lua/     │   └── main.lua     └── main.ncl |

Note que, para seguir o “kebab-case”, os IDs das aplicações de teste, que dão nome aos diretórios correspondentes, são transformados e que a aplicação de teste auxiliar não possui um arquivo “README.md”. Note também que o nome desse arquivo é a única exceção à regra de letras minúsculas e do “kebab-case”.

Para as aplicações de teste, o diretório “assets” deve seguir a estrutura deste exemplo:

assets/  
├── audios/  
│   └── st3-f-audio-001.mp4  
├── hstreams/  
│   └── st3-f-hstream-001.mpd  
├── images/  
│   └── st3-f-image-001.png  
├── fonts/  
│   └── st3-f-font-001.ttf  
├── texts/  
│   └── st3-f-text-001.txt  
└── videos/  
    └── st3-f-video-001.mp4

O diretório "configuration" contém os arquivos de configuração do testador, organizados em subdiretórios segundo o motivo da separação do código das aplicações, se por aspectos específicos da implementação do receptor (“receiver-specific”) ou devido ao ambiente de testes (“test-environment”).

O diretório “scripts” contém os scripts auxiliares das aplicações de teste principais e segue a estrutura do exemplo a seguir:

scripts/  
└── st3-f-3ghapp-001-script.py

O diretório “xmls” carrega os XMLs utilizados para a geração dos PCAPs. Eles são organizados conforme a estrutura do exemplo a seguir:

xmls/  
├── aeat/  
│   └── st3-f-aeat-001.xml  
├── bald/  
│   └── st3-f-bald-001.xml  
├── bamt/  
│   └── st3-f-bamt-001.xml  
├── esg/  
│   ├── st3-f-esg-content-001.xml  
│   ├── st3-f-esg-schedule-001.xml  
│   └── st3-f-esg-service-001.xml  
└── prrd/  
    └── st3-f-prrd-001.xml

Para todos os casos, os diretórios devem ser aplicados apenas se houver subdiretórios ou arquivos dentro deles.

### 6.5.8. Padrão de codificação {#6.5.8.-padrão-de-codificação}

#### 6.5.8.1. Introdução {#6.5.8.1.-introdução}

As aplicações de teste e o script auxiliar de aplicação de teste principal devem ser codificados nas suas linguagens de programação de forma a cumprir o padrão de codificação descrito a seguir.

#### 6.5.8.2. Regras gerais {#6.5.8.2.-regras-gerais}

Para todas as linguagens de programação, devem ser observadas as seguintes regras:

* Usar indentação com espaço e não com tabulação, aplicando 2 espaços por nível de indentação;  
* Usar palavras em inglês para nomes de variáveis, funções etc.;  
* Escrever os comentários no código em inglês.

#### 6.5.8.3. Regras comuns para HTML5 e NCL {#6.5.8.3.-regras-comuns-para-html5-e-ncl}

Para HTML5 e NCL, devem ser observadas as seguintes regras:

* Usar aspas duplas para delimitar os valores dos atributos;  
* Usar um elemento por linha.

#### 6.5.8.4. Regras comuns para JavaScript, Lua e Python {#6.5.8.4.-regras-comuns-para-javascript,-lua-e-python}

Para JavaScript, Lua e Python, devem ser observadas as seguintes regras:

* Organizar o código em seções nesta ordem: constantes, variáveis globais, funções principais, funções utilitárias e inicialização;  
* Usar uma instrução por linha;  
* Usar “UPPER\_SNAKE\_CASE” para as constantes no escopo global;  
* Não usar “números mágicos”, mas declarar constantes com nomes significativos;  
* Usar espaço para separar operadores (por exemplo, “=”, “+” e “-”).

#### 6.5.8.5. Regras específicas para CSS {#6.5.8.5.-regras-específicas-para-css}

Para CSS, devem ser observadas as seguintes regras:

* Usar “kebab-case” para IDs e nomes de classes;  
* Usar uma propriedade por linha;  
* Usar a chave de abertura na mesma linha do seletor e a de fechamento em uma nova linha após a última propriedade.

#### 6.5.8.6. Regras específicas para HTML5 {#6.5.8.6.-regras-específicas-para-html5}

Para HTML5, devem ser observadas as seguintes regras:

* Usar nomes de tags e atributos em letras minúsculas;  
* Não atribuir valor para atributos booleanos;  
* Usar “kebab-case” para os valores dos atributos “id” e “class”;  
* Para os atributos “id”, “class” e “src”, preservar esta ordem, mesmo que algum deles não seja aplicável;  
* Para elementos não vazios, usar a tag de fechamento explícita na forma “\</tag\>” e não a forma autossuficiente “/\>”;  
* Não usar CSS ou JavaScript inline.

#### 6.5.8.7. Regras específicas para JavaScript {#6.5.8.7.-regras-específicas-para-javascript}

Para JavaScript, devem ser observadas as seguintes regras:  
a

* Usar “camelCase” para variáveis e funções e “PascalCase” para classes;  
* Usar “const” quando o valor da variável não muda e “let” quando muda;  
* Usar aspas duplas para strings em vez de aspas simples;  
* Declarar as funções com “const” e na forma de arrow function e não como function declaration ou function expression;  
* Usar chaves em blocos de “if”, “for” e “while”, mesmo quando houver apenas uma instrução dentro deles;  
* Usar a chave de abertura na mesma linha da instrução que inicia o bloco (por exemplo, “if”, “for”, “while” ou “function”) e a de fechamento em uma nova linha após a última instrução do bloco;  
* Usar a comparação estrita (“===” ou “\!==”) em vez da comparação frouxa (“==” ou “\!=”);  
* Quando aplicável, usar “switch” em vez de múltiplos “if” ou uma sequência de “if”/“else if”/“else”;  
* Aplicar o “default” para o “switch”, mesmo que não haja instrução para ele.

#### 6.5.8.8. Regras específicas para Lua {#6.5.8.8.-regras-específicas-para-lua}

Para Lua, devem ser observadas as seguintes regras:

* Usar sempre “local”, mesmo para variáveis declaradas no escopo global;  
* Usar o “then” na mesma linha “if” ou do “elseif” e “do” na mesma linha do “for” ou do “while”;  
* Não definir instruções do bloco na mesma linha do “if”, “elseif”, “else”, “for”, “while” ou “repeat”;  
* Usar o “end” de fechamento do bloco (“if”, “for”, “while” ou “function”) em uma nova linha após a última instrução do bloco;  
* Quando aplicável, usar “if”/“elseif”/“else” em vez de múltiplos “if”.

#### 6.5.8.9. Regra específica para NCL {#6.5.8.9.-regra-específica-para-ncl}

Para NCL, deve ser observada a seguinte regra:

* Usar “camelCase” para IDs (atributo “id”) e nomes (atributo “name”) de elementos NCL.

### 6.5.9. Resultados esperados dos casos de teste {#6.5.9.-resultados-esperados-dos-casos-de-teste}

O resultados possíveis para os casos de teste nas aplicações de teste principais são:

* “Pass”: o resultado observado corresponde ao resultado esperado;  
* “Fail”: o resultado observado não corresponde ao resultado esperado;  
* “Skipped”: o resultado não foi observado porque o caso de teste foi dispensado pelo testador.

Isso significa que essas aplicações devem necessariamente utilizar um desses rótulos para exibir o resultado, apontando para o que foi efetivamente obtido no teste. Elas não devem levar em conta, por exemplo, a opcionalidade para indicá-la como resultado ou para tolerar um caso de falha, classificando-o como sucesso.

### 6.5.10. Criação, entrega e aprovação das aplicações de teste {#6.5.10.-criação,-entrega-e-aprovação-das-aplicações-de-teste}

As equipes designadas para a construção da suíte de testes devem criar as aplicações de teste da suíte observando todas as regras aplicáveis definidas nas subseções anteriores. Após fazer isso, para que essas aplicações sejam efetivamente incorporadas à suíte, as equipes devem abrir uma issue no projeto “TV 3.0 Test Suite” do GitLab, vinculando-a a um merge request com o código a ser acrescentado ou alterado.

Cabe ao SGT Suíte de Testes revisar o pedido apresentado, solicitando correções, adequações e melhorias se necessário, e aprová-lo, fazendo com que o código seja efetivamente integrado.

### 6.5.11. Manutenção das aplicações de teste {#6.5.11.-manutenção-das-aplicações-de-teste}

Quando um membro do SGT Suíte de Testes ou um desenvolvedor da suíte de testes identificar um erro em uma aplicação de teste armazenada no projeto “TV 3.0 Test Suite” do GitLab, para solicitar a correção, ele deve abrir uma issue nesse mesmo projeto com um título que resuma bem a questão a ser tratada e uma descrição contendo as seguintes seções:

* Background: descreve o contexto da issue, tipicamente apontando para o(s) trecho(s) da(s) norma(s) sobre o(s) qual(quais) a posição do solicitante se sustenta;  
* Issue(s): descreve brevemente o problema identificado a partir do confronto entre o contexto descrito em “Background” e o que foi considerado para a aplicação de teste no seu estado corrente. Essa descrição deve ser feita preferencialmente em um único item (com o nome da seção “Issue”, no singular) ou alternativamente em mais de um item (com o nome da seção “Issues”, no plural) quando for interessante avaliar todos eles em conjunto;  
* Proposta de solução: descreve uma proposta para resolver o problema descrito em “Issue” ou “Issues” que o solicitante entenda como a melhor possível. Essa descrição deve ser preferencialmente acompanhada de um merge request de alteração do código da aplicação.

Da mesma forma que para a entrega inicial das aplicações, cabe ao SGT Suíte de Testes revisar o pedido apresentado, solicitando correções, adequações e melhorias se necessário, e aprová-lo, fazendo com que o código seja efetivamente integrado.

## 6.5. Armazenamento dos artefatos de teste {#6.5.-armazenamento-dos-artefatos-de-teste}

A tabela a seguir mostra onde devem ser armazenados os artefatos de teste:

| Artefato de teste | Localização |
| :---- | :---- |
|  Monomídias e multimídias | [Google Drive do Fórum SBTVD \- Módulo Técnico \> GT Codificação de Aplicações \> SGT Suíte de Testes \> Suíte de Testes ABNT NBR 25608 \> Monomídias e Multimídias](https://drive.google.com/drive/folders/1SYeyOmNJ9KzMvHGtUYAJQSgskJqpIQch?usp=drive_link) |
| Streams | [Google Drive do Fórum SBTVD \- Módulo Técnico \> GT Codificação de Aplicações \> SGT Suíte de Testes \> Suíte de Testes ABNT NBR 25608 \> Streams](https://drive.google.com/drive/folders/1szHF2ocWhxxt2PGOSgYHPiAn0l0uq7XF?usp=drive_link) |
| Código das aplicações de teste, assets e arquivos de documentos XML para os streams | [GitLab do RePesq/UFJF \- projeto “TV3.0 Test Suite”](https://gitlab.repesq.ufjf.br/sbtvd-forum/technical-module/app-coding-wg/test-suite-swg/test-suite-25608/tv3.0-test-suite) |

# 7\. Documentação {#7.-documentação}

A documentação da suíte de testes é formada pelos seguintes documentos:

* “Manual para a construção e manutenção da suíte de testes da camada de Codificação de Aplicações da TV 3.0” (este documento);  
* [“Grupos de funcionalidades dos testes funcionais da suíte de testes da camada de Codificação de Aplicações da TV 3.0”](https://docs.google.com/document/d/1VO4QwINtFoFqWPPS-sO-eoYS3N_jNZOdcAgyQoEA074/edit?usp=sharing);  
* [“Casos de teste de testes funcionais da suíte de testes da camada de Codificação de Aplicações da TV 3.0”](https://docs.google.com/document/d/12Jqfw3egoDnNDNTwcuFRz1qAHbrxqDdLXpDZEOSbvWY/edit?usp=drive_link);  
* [D](https://docs.google.com/document/d/16tYq7nRHgPANFOzyootCW_AAynvC6f4zhjSoXEwYcyk/edit?usp=drive_link)ocumentos de especificação de assertivas e casos de testes de cobertura da suíte de testes de Codificação de Aplicações da TV 3.0 (pasta Google Drive).

Eles estão localizados em: [Google Drive do Fórum SBTVD \- Módulo Técnico \> GT Codificação de Aplicações \> SGT Suíte de Testes \> Suíte de Testes ABNT NBR 25608 \> Documentos](https://drive.google.com/drive/folders/1_jNKWnwwSAqbwdxse6fy-mo863mmPdFo?usp=drive_link). Além disso, adotam uma mesma regra de versionamento no formato “\<major\>.\<minor\>”, em que:

* “\<major\>” é um número inteiro maior ou igual a 1 que indica a versão inicial do documento (“1.0”) e toda mudança maior decorrente de uma reestruturação ampla da suíte de testes com impacto importante nesse documento;  
* “\<minor\>” é um número inteiro maior ou igual a 0 que indica a versão inicial de um “\<major\>” do documento (“X.0”) e toda mudança menor, como inclusão e modificação de assertivas e casos de teste, correções de inconsistências, esclarecimentos adicionais e ajustes editoriais.

Cada documento possui a sua própria versão e apresenta o histórico de versões com as datas e descrições das alterações feitas ao longo do tempo.

Assim como para os artefatos de teste, os documentos da suíte de teste também podem ser alvos de solicitações de correção e melhoria. Para isso, deve ser lançada uma issue no GitLab com um título que resuma bem o pedido e com uma descrição que contenha os seguintes campos:

* Issue: descreve brevemente o problema identificado no documento;  
* Proposta de solução: apresenta o texto a ser incluído ou alterado juntamente com a posição dessa edição no documento.

# 8\. Planejamento para a construção e entrega dos artefatos de teste {#8.-planejamento-para-a-construção-e-entrega-dos-artefatos-de-teste}

Para a construção dos testes funcionais, o incremento de complexidade e a eventual relação de dependência entre os grupos de funcionalidades devem ser considerados. Assim, na medida do possível, as diversas equipes envolvidas no desenvolvimento dos casos de teste, das aplicações de teste e dos demais artefatos de teste, bem como na revisão de todo esse material, devem garantir as entregas tendo em vista a seguinte ordem para os grupos de funcionalidades:

- ST3\_F\_G\_001;  
- ST3\_F\_G\_002;  
- ST3\_F\_G\_003;  
- ST3\_F\_G\_004;  
- ST3\_F\_G\_005;  
- ST3\_F\_G\_006;  
- ST3\_F\_G\_007;  
- ST3\_F\_G\_008;  
- ST3\_F\_G\_009;  
- ST3\_F\_G\_010;  
- ST3\_F\_G\_011;  
- ST3\_F\_G\_012;  
- ST3\_F\_G\_013;  
- ST3\_F\_G\_014;  
- ST3\_F\_G\_015;  
- ST3\_F\_G\_016.

Todos esses grupos devem ser tratados no projeto com a EAD.

Por sua vez, os testes de cobertura, próprios e da CTA-5000-F, devem ser tratados pelos grupos da RNP.

[image1]: <data:image/png;base64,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>