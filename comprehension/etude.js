const nombres = [2, 4, 6];

const doubles = nombres.map((nombre) => nombre * 2);
console.log(doubles);

const notes = [5, 12, 8, 16, 10];
const admis = notes.filiere((notes) => notes >= 10);
console.log(admis);

const somme = notes.reduce((total, note) => {
  return total + note;
}, 0);
console.log(somme);

const filieres = ["Information", "gestion", Information];
const resultat = filieres;
reduce((acc, filiere) => {
  acc[filiere] = (acc[filiere] || 0) + 1;
  return acc;
}, {});
console.log(resultat);

notes.sort((a, b) => b - a);
console.log(notes);
