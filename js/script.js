//ARRAY
//è quel dato di js che mi permette di raggruppare elementi, numeri, stringhe ecc.. in un unica variabile con il qiale avrò la possibilità di poter prendere singolarmente un elemento interno a mio piacimento! ciò che non potrebbe mai avvenire in un variabile normale:
//Esempio:
                      //0        1          2
/* const students = ["Gabriele","Giovanni","Federico"]
console.log(students); */

//una volta definito questo come faccio poi a prendere singolarmente un elemento interno dell array che mi serve? da premettere che gli elementi all interno dell array sono definiti INDICI ed ognuno di loro ha un proprio numero identificativo! nel caso sopra i 3 nomi hanno ognuno un numero cronologico assegnato naturale partendo SEMPRE da 0 e poi 1,2,3,ecc..
//INDICE 0 = Gabriele - INDICE 1 = Giovanno - INDICE 2 = Federico.
//detto questo come faccio a selezionare un solo elemento all interno dell array? devo selezionare l indice corrispondente al elemento che voglio prendere, esempio:

/* const student1 = students[0];
console.log(student1); //e stamperò Gabriele

const student2 = students[1];
console.log(student2); //e stamperò Giovanni

const student3 = students[2];
console.log(student3); */ //e stamperò Federico

//posso anche modificare un elemento interno dell array così:

/* students[0] = "Gabriele Del Monaco";
console.log(students); */

//nella console e selezionando all array possiamo vedere che al suo interno c è una voce length il quale indica quanti elementi ci sono all interno dell array stesso! posso anche modificare questa cosa e renderla visibile esternamente e commentata, esempio:

/* console.log("Questo array è lungo", students.length); */

// è molto importante sapere quanti elementi ci sono all interno dell array! specie se alle volte ci sarà difficile aprire un array e verificrne tutti gli elementi, nello specifico l ultimo! perchè un array ci può arrivare anche estremamente lungo e quindi se io volessi scoprire quale elemento è l ultimo (iltimo indice [index]) di un array lunghissimo devo fare cosi:

/* const lastIndex = students.length - 1;
console.log(lastIndex); */
//ed in console avrò stampato esattamente l ultimo elemento compreso di 0! quindi se nell array ci sono 10 indici compreso lo 0, automaticamente facendo così verrà stampato 9 perchè verrà contato anche lo 0!

//se volessi invece selezionare il nome di un elemento e non l indice devo fare:

/* console.log("L'ultimo studente è", students[lastIndex]); */
//così facendo verra stampato l ultimo studente dell array!

//ESERCIZIO: Voglio stampare tutti gli studenti ad uno ad uno:
/* console.log(students[0]);
console.log(students[1]);
console.log(students[2]); */
//questa predisposizione a cosa ci fa pensare? ad un ciclo for! spesso utilizzaremo il ciclo for per gli array!

//convertendo tutto l array con il ciclo for avremo:
/* for (let i = 0; i < students.length; i++) {
    const curStudents = students [i];
    console.log(curStudents);
} */

//Altro esercizio: proviamo a stampare tutti gli studenti dall ultimo al primo: 
/* const lastIndex = students.length - 1;

for (let i = lastIndex; i >= 0; i--) {
    const curStudent = students[i];
    console.log(curStudent);
} */

//Se volessi aggiungere un elemento nuovo all array faccio così:

/* const students = ["Gabriele", "Giovanni", "Federico"]
students.push("Luciana");

console.log(students); */
//Ed avremo aggiunto un nuovo elemento alla fine dell array!

//ESERCIZIO 1 = Chiediamo all utente un numero e stampiamo l elemento che si trova nella posizione indicata dall utente all interno dell array.

/* const students = ["Gabriele", "Giovanni", "Federico", "Luciana"]
console.log(students);

const userIndex = parseInt(prompt("Scrivi un'indice numerico dello studente compreso tra 0 a 3"));
console.log(userIndex); */

//entriamo nelle condizioni:
/* if (userIndex < students.length && userIndex >= 0) {
    const student = students[userIndex];
    console.log(student);
} else {
    console.log("Il numero deve essere compreso tra 0 e 3!")
} */

//ALTRO ESERCIZIO: Chiediamo all utente un numero e stampiamo il numero dell utente e quello successivo.

/* const userNumber = parseInt(prompt("Dimmi un numero casuale"));
console.log(userNumber, userNumber + 1); */
//oppure:
/* console.log(userNumber);
console.log(userNumber+ 1); */

//ALTRO ESERCIZIO: Percorriamo l array con il ciclo for e per ogni singolo numero controllare se è pari o dispari.

const numbers = [10, 15, 2, 33, 55, 20, 22];
console.log(numbers);
for (let )
if ([numbers] % 2 === 0) {
    result = "è pari";
} else if ([numbers] % 3 === 0) {
    result = "è dispari";
    
}
