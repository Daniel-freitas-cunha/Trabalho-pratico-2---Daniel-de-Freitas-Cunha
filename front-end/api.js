// front-end/api.js
const API_BASE = 'http://localhost:3000/api';

const api = {
    async buscarClientes() {
        const r = await fetch(`${API_BASE}/clientes`);
        return r.json();
    },
    async salvarCliente(cliente) {
        const url = cliente.id ? `${API_BASE}/clientes/${cliente.id}` : `${API_BASE}/clientes`;
        const method = cliente.id ? 'PUT' : 'POST';
        const r = await fetch(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(cliente)
        });
        
        if (!r.ok) {
            throw new Error("Erro na requisição do servidor");
        }
        return r.json();
    },
    async deletarCliente(id) {
        const r = await fetch(`${API_BASE}/clientes/${id}`, { method: 'DELETE' });
        return r.json();
    },
    async buscarTransacoes() {
        const r = await fetch(`${API_BASE}/transacoes`);
        return r.json();
    },
    async realizarTransacao(transacao) {
        const r = await fetch(`${API_BASE}/transacoes`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(transacao)
        });
        return r;
    }
};