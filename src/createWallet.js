// Impostanto as dependências necessárias
const bip32 = require('bip32');
const bip39 = require('bip39');
const bitcoin = require('bitcoinjs-lib');

// Definir a rede Bitcoin (mainnet ou testnet)
const network = bitcoin.networks.testnet; // Para testnet

// Derivação de carteiras HD
const path = "m/49'/1'/0'/0/0"; // Caminho de derivação BIP44 para testnet

let mnmonic = bip39.generateMnemonic(); // Gerar uma nova frase mnemônica
const seed = bip39.mnemonicToSeedSync(mnmonic); // Converter a frase mnemônica em uma semente
let root = bip32.fromSeed(seed, network); // Criar a raiz da carteira HD a partir da semente

// Cirando uma conta HD
let account = root.derivePath(path); // Derivar a conta (Pub-Pri) usando o caminho especificado
let node = account.derive(0).derive(0); // Nó final da carteira HD

// Endereço da Carteira
let btcAddress = bitcoin.payments.p2wpkh({
     pubkey: node.publicKey, 
     network: network, 
    }).address

console.log("Carteira Gerada");
console.log("Endereço Bitcoin: ", btcAddress);
console.log("Chave Privada (WIF): ", node.toWIF());
console.log("Seed: ", mnmonic);
