PROJETO VELOPAY

Links: Wireframe: https://www.figma.com/design/mfGjROpzTRRAurWqMVlpue/Sem-t%C3%ADtulo?node-id=0-1&t=FAcSOXp4hfSNQrwH-0

Link do vídeo pratico no Youtube: 
https://www.youtube.com/watch?v=mL3-qurH7uE


O Problema e a Solução
•	O Problema: Quando criamos carteiras digitais ou sistemas de crédito, deixar as regras de saldo apenas no front-end (no navegador) é perigoso. Sem uma checagem firme no servidor, o sistema fica aberto a furos de caixa, como permitir que uma pessoa gaste um dinheiro que ela não tem na conta.
•	A Solução (VeloPay): O VeloPay resolve isso usando a arquitetura de API REST, onde todas as decisões financeiras são tomadas pelo back-end. O sistema junta um Dashboard de indicadores, uma tela para gerenciar clientes (CRUD completo) e uma aba de movimentações. Se alguém tentar fazer um pagamento com valor maior do que o saldo atual, o back-end bloqueia o registro na hora e avisa a tela para mostrar o erro, protegendo o caixa.

Como o Sistema foi Construído

A ideia foi fazer um sistema leve e direto, sem usar frameworks pesados ou complicados no front-end:
•	Front-end: Feito com HTML5 e CSS3 nativos (usando Bootstrap 5 para dar um tapa no visual e deixar tudo alinhado). Usamos JavaScript com Fetch API para enviar e receber os dados do servidor em tempo real, sem precisar ficar atualizando a página.
•	Back-end: Servidor em Node.js usando Express para gerenciar as rotas e CORS para permitir a comunicação segura com o front-end.
•	Banco de Dados (Persistência): Como banco de dados simulado, usamos arquivos locais em formato JSON (clientes.json e transacoes.json), manipulados de forma automática pelo módulo FS do Node.

Rotas do Servidor (API)
Método	Rota / Endpoint	O que faz no sistema
GET	/api/clientes	Puxa a lista de todos os clientes cadastrados e os saldos deles.
POST	/api/clientes	Cadastra um cliente novo e começa o saldo dele zerado (R$ 0,00).
PUT	/api/clientes/:id	Edita o Nome, CPF ou E-mail de um cliente que já existe.
DELETE	/api/clientes/:id	Apaga um cliente do sistema para sempre.
GET	/api/transacoes	Puxa o histórico de todas as recargas e pagamentos feitos.
POST	/api/transacoes	Valida o saldo e processa a Recarga ou o Pagamento.

Testes Realizados 
Rodamos todos os testes na máquina local para garantir que os critérios fossem atendidos:
•	O CRUD de clientes funcionou sem erros: cadastrar, listar, editar e deletar estão respondendo e mostrando os alertas na tela.
•	Os filtros de busca estão funcionando juntos: dá para filtrar a tabela digitando o nome e o CPF ao mesmo tempo.
•	A regra de negócio principal funcionou: quando tentamos simular um pagamento maior que o saldo, o sistema barrou a operação, mandou o erro e mostrou o pop-up de saldo insuficiente.
