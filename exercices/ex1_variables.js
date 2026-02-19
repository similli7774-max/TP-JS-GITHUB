function infosEtudiant(nom, note) {
    const resultat = note >= 10 ? "Admis" : "Ajourné";
    return `${nom} : ${note}/20 → ${resultat}`;
}
console.log(infosEtudiant("Hiba", 14)); // Hiba : 14/20 → Admis
console.log(infosEtudiant("Ali", 9));   // Ali : 9/20 → Ajourné
console.log(infosEtudiant("Sophie", 10)); // Sophie : 10/20 → Admis
