//Desafio Classificador de Nível de Herói - Atividade
let nomeHeroi = "Homem Aranha"
let nivelXpHeroi = 7200
let rankXp = ""

if (nivelXpHeroi <= 1000){
    rankXp = "Ferro"
}else if (nivelXpHeroi >= 1001 && nivelXpHeroi <= 2000){
    rankXp = "Bronze"
}else if (nivelXpHeroi >= 2001 && nivelXpHeroi <= 5000){
    rankXp = "Prata"
}else if (nivelXpHeroi >= 5001 && nivelXpHeroi <= 7000){
    rankXp = "Ouro"
}else if (nivelXpHeroi >= 7001 && nivelXpHeroi <= 8000){
    rankXp = "Platina"
}else if (nivelXpHeroi >= 8001 && nivelXpHeroi <= 9000){
    rankXp = "Ascendente"
}else if (nivelXpHeroi >= 9001 && nivelXpHeroi <= 10000){
    rankXp = "Imortal"
}else {
    rankXp = "Radiante"
}
console.log("O Herói de nome " + nomeHeroi + " está no nível de " + nivelXpHeroi + " de xp" + ", sendo assim, o " + nomeHeroi + " está no rank " + rankXp + " também.")

console.log("obrigado por participar do desafio, espero que tenha gostado e aprendido algo novo com ele. Até a próxima!")
