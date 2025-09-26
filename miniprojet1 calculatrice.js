const prompt = require('prompt-sync')();
let A 
let B 
let result
let i 
let TAB =[]
let quit 
  function add(num1,num2) {
                      A = Number(prompt("entrer A :  "))
                      B = Number(prompt("entrer B :  "))
                     result = A + B
                     console.log(`la somme de ${A} et ${B} = ${result} `) 
                     TAB.push(`la somme de ${A} et ${B} = ${result} `)
                     }

  function sous (num1,num2) { 
                      A = Number(prompt("entrer A :  "))
                      B = Number(prompt("entrer B :  "))
                     result = A - B
                     console.log(`la soustraction de ${A} et ${B} = ${result} `)
                     TAB.push(`la soustraction de ${A} et ${B} = ${result} `)
                           }

  function mult (num1,num2) {
                      A = Number(prompt("entrer A :  "))
                      B = Number(prompt("entrer B :  "))
                     result = A * B
                     console.log(`la multiplication de ${A} et ${B} = ${result} `)
                     TAB.push(`la multiplication de ${A} et ${B} = ${result} `)
                             }

  function  div (num1,num2) {
                      A = Number(prompt("entrer A :  "))
                      B = Number(prompt("entrer B :  "))
                      if (B!==0) {
                                      result = A / B
                                      console.log(`la division  de ${A} sur ${B} = ${result} `)
                                      TAB.push(`la division  de ${A} sur ${B} = ${result} `)
                                     }
                        else {
                              console.log ("en peut pas diviser sur 0 , B doit etre defirrent de 0 ")
                              TAB.push("en peut pas diviser sur 0 , B doit etre defirrent de 0 ")                              
                            }

                             }
   function puiss (num1,num2) {
                             A = Number(prompt("entrer A :  "))
                             B = Number(prompt("entrer B :  "))
                            result = A ** B
                            console.log(`la soustraction de ${A} et ${B} = ${result} `)
                            TAB.push(`la soustraction de ${A} et ${B} = ${result} `)
                              }
    
    function racineq(num1) {
                            A = Number(prompt("entrer A :  "))
                            result = Math.sqrt(A)
                            console.log(`la racine carre  de ${A} = ${result} `)
                            TAB.push(`la racine carre  de ${A} = ${result} `)  
                            }
    
    function fator(num1) {
                        A = Number(prompt("entrer A :  "))
                        let result = 1;
                        for (let i = 1; i <= A; i++) {
                        result = result * i;
                            }
                        console.log(`le factorielle de ${A}  = ${result} `)
                        TAB.push(`le factorielle de ${A}  = ${result} `)
                        }

    do{ 
    console.log("entrer + = addition - = soustraction  * = multiplication / = Division  ** = Puissance v = racine carre ! = Factorielle H = historique  Q = quiter   ")
    quit = prompt("choisire un symbole pour l'oberation voulu : ")
                      if (quit== "+" ) {
                              add (A,B)
                                       }
                       else if(quit== "-"){
                               sous (A,B)
                                          }
                        else if(quit== "*"){
                                mult (A,B)       
                                          }
                        else if(quit== "/"){
                                div (A,B)
                                          }
                        else if(quit== "**"){
                                puiss (A,B)
                                          } 
                        else if(quit== "v"){
                                racineq(A)
                                          }   
                        else if(quit== "!"){
                                fator(A)
                                          } 
                        else if (quit== "H") {
                                             console.log(TAB)
                                              }
                        else if (quit== "Q") {
                                             console.log("merci")
                                              }                             
                        else {
                            console.log(`entrer un Symbol valide`)
                              }
                            
                                                                         

     }while(quit!=="Q")
    


      
