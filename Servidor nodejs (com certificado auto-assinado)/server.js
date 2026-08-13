const https = require('https');
const fs = require('fs');

// carregar chaves geradas pelo openssl
const options = {
    key: fs.readFileSync('chavePrivada.key'),
    cert: fs.readFileSync('certificado.crt')
};

// criação so servidor HTTPS
const server = https.createServer(options, (req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end('<h1>Servidr HTTPS local com Certificado Funcionando!</h1>');
});

const PORT = 8443;
server.listen(PORT, () => {
    console.log(`Servidor HTTPS rodando: https://localhost:8443`);
});