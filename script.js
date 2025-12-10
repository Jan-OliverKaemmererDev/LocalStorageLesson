let myData = ['Banana','not Banana', 'Apple'];

function init(){
    // localStorage.setItem("myFriend", "Tom"); // Mit setItem speichere ich etwas im Local Storage. Ich brauche ein key und einen vlue um etwas im localStorage zu speichern
    console.log(JSON.stringify(myData)); // Mit JSON.stringify mache ich aus einem Array einen String
    getFromLocalStorage();
    render()
}



function saveData(){
    let inputRef = document.getElementById('data_input');

    if(inputRef.value != ""){
        myData.push(inputRef.value);
    }

    saveToLocalStorage();

    render();
    inputRef.value = "";
}

// Den array myData im localStorage speichern:
function saveToLocalStorage(){
    localStorage.setItem("myData", JSON.stringify(myData)); // Mit setItem speichere ich etwas im Local Storage. Ich brauche ein key und einen vlue um etwas im localStorage zu speichern
                                // Ich benutze als value JSON.stringify um aus dem Array einen String zu machen
}

// Den array myData aus dem localStorage holen:
function getFromLocalStorage() {
                                // Mit getItem hole ich mir etwas aus dem localStorage. Ich brauche den key um den value zu bekommen
    let myArr = JSON.parse(localStorage.getItem("myData")); // Mit JSON.parse mache ich aus einem String wieder ein Array oder Objekt
    if (myArr == null) {
        return; // Wenn im localStorage noch nichts gespeichert ist, dann soll die Funktion hier enden
    }
    myData = myArr; // Den array myData mit dem aus dem localStorage überschreiben
}

// FAZIT:
// Die Daten werden gespeichert - Warum?:
// Wir machen getFromLocalStorage: Bedeutet, dass wir es aus dem localStorage mit dem key "myData" holen
// Danach parsen wir es mit JSON.parse, damit wir wieder ein Array bekommen
// Danach überschreiben wir den array myData mit dem aus dem localStorage
// Das getFromLocalStorage passiert wann?
// Bevor wir rendern, direkt am Anfang in der init Funktion. Die init haben wir im onload drin.
// Wenn das dann ausgeführt wurde, rendern wir das Ganze - dementsprechend zeigen wir das unten in der render Funktion an.
// Wenn wir etwas mit dem save button speichern, dann wird das in der Funktion saveData ausgelesen.
// Wir checken mit der if Abfrage, ob das input feld leer ist oder nicht
// Dann wird saveToLocalStorage aufgerufen, damit das im localStorage gespeichert wird
// Dann rendern wir das Ganze wieder neu, damit die neuen Daten auch angezeigt werden.


function render(){
    let contentRef = document.getElementById('content');
    contentRef.innerHTML = "";

    for (let index = 0; index < myData.length; index++) {
        contentRef.innerHTML += `<p>${myData[index]}</p>`
    }
}