let btn = document.getElementById("pris");
let castka = document.getElementById("celkova_castka");

btn.onclick = () =>{
   let num = Number(prompt("Kolik hodláte vhodit?"));
   let aktualni = Number(castka.innerText);
   castka.innerText = num + aktualni;

   castka.innerText += " Kč";
};