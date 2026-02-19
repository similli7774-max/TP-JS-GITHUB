const notes = [12, 8, 15, 10, 7];
const moyenne = notes.reduce((sum, note) => sum + note, 0) / notes.length;
const meilleureNote = Math.max(...notes);
const nombreAdmis = notes.filter(note => note >= 10).length;
console.log("Résumé des notes :");
console.log("Notes :", notes);
console.log("Moyenne :", moyenne.toFixed(2));
console.log("Meilleure note :", meilleureNote);
console.log("Nombre de notes >= 10 :", nombreAdmis);