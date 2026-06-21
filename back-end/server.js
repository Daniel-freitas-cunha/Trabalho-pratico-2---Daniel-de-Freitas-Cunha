// back-end/server.js
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

const CLIENTES_FILE = path.join(__dirname, 'clientes.json');
const TRANSACOES_FILE = path.join(__dirname, 'transacoes.json');

// Função corrigida para tratar arquivos totalmente em branco/vazios sem quebrar
const lerDados = (arquivo) => {
    try {
        if (!fs.existsSync(arquivo)) {
            fs.writeFileSync(arquivo, JSON.stringify([]));
            return [];
        }
        const conteudo = fs.readFileSync(arquivo, 'utf-8');
        if (!conteudo || conteudo.trim() === "") {
            fs.writeFileSync(arquivo, JSON.stringify([]));
            return [];
        }
        return JSON.parse(conteudo);
    } catch (error) {
        fs.writeFileSync(arquivo, JSON.stringify([]));
        return [];
    }
};

const salvarDados = (arquivo, dados) => {
    fs.writeFileSync(arquivo, JSON.stringify(dados, null, 2));
};

// ================= ROTAS DE CLIENTES =================

// Listar todos os clientes
app.get('/api/clientes', (req, res) => {
    res.json(lerDados(CLIENTES_FILE));
});

// Cadastrar Cliente
app.post('/api/clientes', (req, res) => {
    try {
        const clientes = lerDados(CLIENTES_FILE);
        const novoCliente = {
            id: Date.now().toString(),
            nome: req.body.nome,
            cpf: req.body.cpf,
            email: req.body.email,
            saldo: 0 
        };
        clientes.push(novoCliente);
        salvarDados(CLIENTES_FILE, clientes);
        res.status(201).json({ sucesso: true, ...novoCliente });
    } catch (error) {
        res.status(500).json({ sucesso: false, erro: error.message });
    }
});

// Editar Cliente
app.put('/api/clientes/:id', (req, res) => {
    try {
        const clientes = lerDados(CLIENTES_FILE);
        const index = clientes.findIndex(c => c.id === req.params.id);
        if (index === -1) return res.status(404).json({ erro: 'Cliente não encontrado' });

        clientes[index].nome = req.body.nome;
        clientes[index].cpf = req.body.cpf;
        clientes[index].email = req.body.email;

        salvarDados(CLIENTES_FILE, clientes);
        res.json({ sucesso: true, ...clientes[index] });
    } catch (error) {
        res.status(500).json({ sucesso: false, erro: error.message });
    }
});

// Excluir Cliente
app.delete('/api/clientes/:id', (req, res) => {
    let clientes = lerDados(CLIENTES_FILE);
    clientes = clientes.filter(c => c.id !== req.params.id);
    salvarDados(CLIENTES_FILE, clientes);
    res.json({ mensagem: 'Cliente removido com sucesso' });
});


// ================= ROTAS DE TRANSAÇÕES =================

// Listar todas as transações
app.get('/api/transacoes', (req, res) => {
    res.json(lerDados(TRANSACOES_FILE));
});

// Criar Transação
app.post('/api/transacoes', (req, res) => {
    const clientes = lerDados(CLIENTES_FILE);
    const transacoes = lerDados(TRANSACOES_FILE);

    const { clienteId, tipo, valor, descricao } = req.body;
    const indexCliente = clientes.findIndex(c => c.id === clienteId);

    if (indexCliente === -1) return res.status(404).json({ erro: 'Cliente não encontrado' });
    
    const valorNum = parseFloat(valor);

    if (tipo === 'Pagamento' && clientes[indexCliente].saldo < valorNum) {
        return res.status(400).json({ erro: 'Saldo insuficiente para realizar este pagamento' });
    }

    if (tipo === 'Recarga') {
        clientes[indexCliente].saldo += valorNum;
    } else if (tipo === 'Pagamento') {
        clientes[indexCliente].saldo -= valorNum;
    }

    const novaTransacao = {
        id: Date.now().toString(),
        clienteId,
        clienteNome: clientes[indexCliente].nome,
        tipo,
        valor: valorNum,
        descricao,
        data: new Date().toLocaleDateString('pt-BR')
    };

    transacoes.push(novaTransacao);
    
    salvarDados(CLIENTES_FILE, clientes);
    salvarDados(TRANSACOES_FILE, transacoes);

    res.status(201).json(novaTransacao);
});

// Inicia o Servidor
app.listen(3000, () => {
    console.log('Back-end rodando com sucesso em http://localhost:3000');
});