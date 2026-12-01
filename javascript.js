let cislo = 10
console.log(cislo)
if (cislo > 11)
{
    console.log("cislo je vetsi nez 10")
}


let cislo1 = Number(prompt("Zadejte první číslo"));
let cislo2 = Number(prompt("Zadejte druhé číslo"));
let operace = prompt("Zadejte +, -, * nebo /");
if (operace == "+") {
   console.log(cislo1 + cislo2);
}
if (operace == "-") {
   console.log(cislo1 - cislo2);
}
if (operace == "*") {
   console.log(cislo1 * cislo2);
}
if (operace == "/") {
   console.log(cislo1 / cislo2);
}
 