# Plataforma Operacional do Casamento — Design

## Objetivo

Transformar o documento estático do casamento de Thaiany e Julio em uma aplicação web que centralize cronogramas, repertórios, orientações e contatos. O casal terá uma única conta administrativa para editar os dados. Cerimonialista e fornecedores acessarão visualizações privadas, sem login, por links exclusivos.

O projeto atende exclusivamente ao casamento de 17 de outubro de 2026. A primeira versão terá estrutura fixa: banda da igreja, DJ da casa e duas bandas da festa.

## Arquitetura

- **Frontend e backend:** Next.js com TypeScript.
- **Banco de dados e autenticação:** Supabase.
- **Hospedagem:** Vercel, priorizando o plano gratuito.
- **Administrador:** uma conta compartilhada pelo casal.
- **Visitantes:** links privados com identificadores longos, aleatórios e revogáveis.
- **Interface:** responsiva e orientada ao uso em celulares.

Os links privados funcionam como credenciais de leitura: qualquer pessoa com o endereço poderá abrir o módulo correspondente. Nenhuma operação de escrita será aceita a partir desses links.

## Perfis e permissões

### Casal

- Faz login no painel administrativo.
- Visualiza e edita todos os módulos.
- Acessa financeiro e dados bancários.
- Cria, revoga e copia links privados.
- Exporta qualquer módulo em PDF.

### Cerimonialista

- Visualiza o cronograma completo da igreja e da festa.
- Visualiza atrações, horários, contatos úteis e observações operacionais.
- Exporta o plano operacional em PDF.
- Não visualiza valores, pagamentos, conta bancária, PIX ou CPF/CNPJ.

### DJ e bandas

- Cada fornecedor possui um link próprio.
- Visualiza o cronograma geral necessário para sua atuação e apenas os detalhes do seu módulo.
- Visualiza horários, repertório, orientações e contatos úteis.
- Exporta seu conteúdo em PDF.
- Não visualiza financeiro nem os detalhes privados dos outros fornecedores.

## Módulos

### Painel administrativo

- Contagem regressiva para o casamento.
- Resumo de informações incompletas.
- Status de cada fornecedor.
- Atalhos para edição e exportação.
- Gestão dos links privados.

### Cronograma geral

Reúne igreja e festa em ordem cronológica. Cada ponto contém:

- título;
- data e horário;
- duração ou horário final;
- local;
- responsável;
- descrição;
- observações.

### Igreja

- Ordem e horários da cerimônia.
- Momentos do cortejo.
- Música, artista, link e observações por momento.
- Responsáveis e orientações.

### Festa

- Recepção, entrada dos noivos, danças, brinde, jantar, abertura da pista e encerramento.
- Horário, duração, responsável, música e observações por ponto.

### DJ

- Chegada, preparação, início, blocos, intervalos e encerramento.
- Momento, música, artista, link e observações.
- Músicas obrigatórias e proibidas.
- Instruções operacionais.

### Bandas

Cada uma das duas bandas da festa terá:

- nome e contato;
- chegada;
- montagem;
- passagem de som;
- horário de entrada;
- blocos e intervalos;
- encerramento;
- desmontagem e saída;
- repertório com momento, música, artista, link e observações;
- músicas obrigatórias e proibidas;
- instruções operacionais.

A banda da igreja seguirá a mesma estrutura musical, adaptada aos momentos da cerimônia.

### Contatos

Cada visualização mostrará somente os contatos necessários ao respectivo perfil. O cerimonialista verá todos os contatos operacionais.

### Central do Cerimonial

Ficha operacional completa, editada pelo casal e disponível no link privado do cerimonialista. Será organizada em blocos:

- dados do evento e canais de comunicação;
- confirmação dos locais;
- particularidades das relações familiares;
- integrantes do cortejo, incluindo pais, irmãos, avós, padrinhos, daminhas, pajens, demoiselles, responsáveis e contatos;
- ficha técnica, fornecedores e outros serviços;
- pré-cerimônia, making of, First Look e First Touch;
- entradas, ordem do cortejo, alianças e efeitos na saída da cerimônia;
- recepção, brinde, danças, buquê, lembranças e participações especiais;
- festa, troca de roupas, reservas de mesas e bebidas;
- programação musical;
- lista de fotos protocolares no altar e no bolo;
- ordem dos padrinhos da noiva e do noivo, com telefone, e-mail, parentesco e indicação de quem assinará no altar;
- observações livres.

O painel destacará perguntas ainda sem resposta e apresentará o progresso de preenchimento da ficha. O cerimonialista poderá exportar toda a Central do Cerimonial em um único PDF operacional.

### Financeiro

- Valores, entradas, saldos e vencimentos.
- Dados bancários.
- Acesso exclusivo do casal.
- Nunca incluído em links privados ou PDFs operacionais.

## Exportação em PDF

Cada módulo terá um botão próprio de exportação. O documento será gerado com os dados mais recentes e incluirá:

- logo T/J;
- nomes do casal e data do casamento;
- nome do fornecedor ou perfil;
- data e horário da geração;
- cronograma geral da festa relevante ao fornecedor;
- horários específicos da atração;
- repertório;
- observações e instruções;
- contatos úteis.

O PDF das bandas e do DJ não exibirá os detalhes dos demais fornecedores. O PDF do cerimonialista reunirá todo o plano operacional da igreja e da festa, sem dados financeiros. Campos não preenchidos serão omitidos, em vez de aparecerem em branco.

O PDF da Central do Cerimonial também incluirá a ficha operacional, os integrantes do cortejo, a lista de fotos protocolares e o checklist de pendências. Telefones e e-mails pessoais serão incluídos apenas nesse documento e na área administrativa.

## Identidade visual

- Logo T/J com ramos como marca principal.
- Fundo marfim e verde-oliva como cores-base.
- Azul aquarelado e dourado suave como cores de apoio.
- Imagem em aquarela da santa como destaque da capa e do módulo da igreja.
- Tipografia elegante, com alta legibilidade em telas pequenas.
- Uso moderado das imagens para preservar desempenho e clareza.
- A mesma identidade será aplicada aos PDFs.

## Fluxo de dados

1. O casal autentica-se no painel.
2. O painel carrega os dados do Supabase.
3. O casal altera e salva um módulo.
4. O servidor valida e persiste a alteração.
5. Os links privados passam a apresentar os dados atualizados.
6. Ao exportar, o sistema monta o PDF usando somente os dados permitidos para aquele perfil.

## Validação e erros

- Campos obrigatórios e horários inválidos serão destacados antes do envio.
- Links de música aceitarão URLs válidas de serviços como YouTube ou Spotify.
- Falhas ao salvar serão informadas sem apagar o conteúdo digitado.
- Links inexistentes ou revogados apresentarão uma página neutra de acesso indisponível.
- Informações incompletas aparecerão como pendências no painel administrativo.
- Campos vazios não serão apresentados nas páginas públicas ou nos PDFs.

## Segurança

- Apenas sessões autenticadas poderão alterar dados.
- As consultas públicas serão limitadas ao escopo do identificador privado.
- Dados financeiros serão consultados somente em rotas administrativas autenticadas.
- Dados pessoais de familiares, padrinhos e crianças serão limitados à área administrativa e ao link privado do cerimonialista.
- Identificadores privados não serão sequenciais nem previsíveis.
- Um identificador revogado deixará de conceder acesso imediatamente.
- O banco aplicará políticas de acesso para impedir leitura ou escrita fora do perfil permitido.

## Testes e critérios de aceite

- A conta do casal consegue entrar, sair, editar e salvar.
- Usuários não autenticados não conseguem alterar dados.
- Cada link privado mostra somente o módulo autorizado.
- Um fornecedor não consegue obter dados de outro fornecedor alterando a URL.
- O cerimonialista não recebe dados financeiros.
- O cerimonialista visualiza a ficha operacional completa, enquanto DJ e bandas não recebem dados pessoais do cortejo.
- Links revogados deixam de funcionar.
- PDFs refletem os dados atuais e respeitam as mesmas permissões da página.
- PDFs incluem cronograma, horários, repertório e contatos previstos.
- O PDF da Central do Cerimonial inclui ficha, cortejo, fotos protocolares e pendências.
- Layout e PDFs funcionam em celular e desktop.
- Erros de validação e persistência são apresentados sem perda do formulário.

## Fora do escopo inicial

- Contas individuais para cerimonialista e fornecedores.
- Aplicativo nativo para celular.
- Notificações por WhatsApp ou e-mail.
- Gestão de múltiplos casamentos.
- Cadastro dinâmico de novas atrações.
- Edição pelos fornecedores.

