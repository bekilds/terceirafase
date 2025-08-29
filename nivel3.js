// NÍVEL 3


let nomePersonagem = "Donald";
let classe = "Guerreiro";
let nivel = 4;
let vidaAtual = 110;
let vidaMaxima = 130;
let experiencia = 350;
let ouro = 200;


let inventario = ["Poção de Vida Suprema", "Espada Flamejante", "Armadura de Ferro", "Capa Simples"];
let aliados = ["Mago Eldrin", "Guerreira Luna", "Arqueiro Vex"];
let inimigos = ["Ilusão de Sombras", "Sentinela de Pedra", "Guardião do Código"];
let tesouros = ["Cristal de Poder", "Escama Dragônica"];


console.log("🌪️ CAPÍTULO 1: O Chamado da Torre ");
console.log("Após a conquista do Castelo dos Arrays, " + nomePersonagem + " sente um novo chamado.");
console.log("A Torre da Orientação surge além das Colinas de Código, cercada por uma névoa lógica.");
console.log("Ali, diz a lenda, reside o Mestre dos Objetos, guardião da próxima era do conhecimento.");
console.log("Mas antes, Donald deve enfrentar as armadilhas mentais da torre...");


console.log("🎒 Inspecionando inventário mágico...");

for (let i = 0; i < inventario.length; i++) {
    let item = inventario[i];
    console.log("📦 Item " + (i + 1) + ": " + item);

    
    if (i === 0) {
        console.log("💖 Poção preparada para uso imediato.");
    } else if (item.includes("Flamejante")) {
        console.log("🔥 A lâmina emana calor, pronta para cortar o véu da realidade.");
    }
}


inventario.push("Elmo de Sabedoria"); 
let itemRemovido = inventario.pop(); 

console.log("➕ Item adicionado: Elmo de Sabedoria");
console.log("➖ Mas foi perdido: " + itemRemovido);
console.log("🎒 Inventário atual: " + inventario);


console.log("🧭 CAPÍTULO 2: Os Leais Companheiros de Jornada");

for (let aliado of aliados) {
    console.log("🤝 " + aliado + " permanece firme ao lado de " + nomePersonagem);

    if (aliado === "Mago Eldrin") {
        console.log("🔮 Eldrin conjura luz contra as ilusões da torre.");
    } else if (aliado === "Guerreira Luna") {
        console.log("🛡️ Luna bloqueia os ataques das Sentinelas com sua força bruta.");
    } else {
        console.log("🏹 Vex dispara flechas encantadas que desativam armadilhas lógicas.");
    }
}


console.log("⚔️ CAPÍTULO 3: O Enigma do Guardião do Código");

let danoRecebido = [];

for (let i = 0; i < inimigos.length; i++) {
    let inimigo = inimigos[i];
    let dano = Math.floor(Math.random() * 25) + 15;

    console.log("⚔️ Rodada " + (i + 1) + " - Inimigo: " + inimigo);
    console.log("💥 " + nomePersonagem + " desfere um golpe de " + dano + " de dano!");

    danoRecebido.push(dano);

  
    if (i === 1) {
        console.log("💎 Sentinela derrotada! Um Tesouro é revelado!");
        tesouros.push("Núcleo de Pedra Viva");
    } else if (i === 2) {
        console.log("📜 O Guardião do Código cai! Revela um Fragmento de Conhecimento!");
        tesouros.push("Fragmento do Objeto");
        experiencia += 150;
    }
}


let danoTotal = 0;
for (let i = 0; i < danoRecebido.length; i++) {
    danoTotal += danoRecebido[i];
}

console.log("📊 Dano Total Causado: " + danoTotal);
console.log("💰 Ouro restante: " + ouro + " | Experiência: " + experiencia);
console.log("🏆 Tesouros coletados: " + tesouros);

// EPÍLOGO 
console.log("");
console.log("👑  EPÍLOGO: O Guardião da Lógica ");
console.log("Donald e seus aliados enfrentaram a lógica viva da torre e triunfaram.");
console.log("O Guardião do Código deixou para trás mais que um fragmento: deixou um legado.");
console.log("Nos corredores da Torre, símbolos mágicos se alinham como propriedades de objetos.");
console.log("Chaves e valores dançam na mente de Donald, preparando-o para a próxima era.");
console.log("As palavras 'this' e 'constructor' ecoam em sua alma.");
console.log("Seu inventário pulsa com energia recém-descoberta, enquanto aliados compartilham seu triunfo.");
console.log("Tesouros agora não são apenas materiais — são ideias codificadas.");
console.log("No horizonte, Donald vê a próxima etapa: o Reino da Programação Orientada a Objetos.");
console.log("⚡ Uma nova aventura se aproxima — mais complexa, mais poderosa, mais épica.");
console.log("🏁 Donald agora não é só um guerreiro, mas um Construtor de Mundos Lógicos.");
console.log("🎯 FIM DO NÍVEL 3 | AGUARDE FUTURAS AVENTURAS NA ACADEMIA DOS CÓDIGOS! 🧩");