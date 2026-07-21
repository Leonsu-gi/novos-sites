let a=document.getElementById('A');
let b=document.getElementById('B');
let resultado=document.getElementById('resultado');
let C =document.getElementById('C');
// exercicio 1
function operacao(){
    let soma= Number(a.value) + Number(b.value)
        
    if(soma<C.value){
       resultado.innerText= soma+ " e menor que " + C.value
    }
    else if(soma==C.value){
       resultado.innerText= soma +"  e igual " + C.value
    }
    else{
         resultado.innerText= soma +"  e maior " + C.value
    }
    a.value=""
    b.value=""
    C.value=""
}

// exercicio 2
function verificar(){
        let d=document.getElementById('D')
        let mostrar=document.getElementById('parimpar')
   //formula: paridade numero % 2 == 0 e par
   // impar: numer % 2 == 1 e impar 
    let sinal;
   if (d.value%2==0)
   {
        if(d.value<0)
        {
            mostrar.innerText= d.value+ " e um numero par negativo"
        }else{ 
        mostrar.innerText= d.value+  " e um numero par positivo "
        }
   }
   else{
        if(d.value<0)
        {
            mostrar.innerText= d.value+ " e um numero impar negativo"
        }else{ 
        mostrar.innerText= d.value+  " e um numero impar positivo "
        }        
   }
        d.value=""

     /*
     function verNum() {
  let num = Number(document.getElementById("num").value);

  let neg_pos;

  if (num > 0) {
    neg_pos = "positivo";
  } else {
    neg_pos = "negativo";
  }
  if (num % 2 == 0) {
    alert("é par e " + neg_pos);
  } else {
    alert("é impar e " + neg_pos);
  }
}
     
     */
}
  // exercicio 3
function somaV(){
        let x=document.getElementById('x').value;
        let y=document.getElementById('y').value;
        let resu=document.getElementById('resu')
        let soma
        let multi

        if(x==y){
            soma= Number(x)+Number(y)
           resu.innerText= ('o valor da soma e '+soma)             
        }
        else{
            multi= x*y
            resu.innerText=('o valor da multiplicacao e '+multi)
        }
            x.value=""
            y.value=""
}
 // eercicio 4
let g=document.getElementById('g');
        let res=document.getElementById('res');
        
function antesuce(){
         

        let ant= Number(g.value)-1;
        let suc= Number(g.value)+1;

        res.innerText= "o antecessor de "+g.value+ " é " +ant+ " e o sucessor é "+suc;

        g.value="";

}

// exercicio 5 
function salmin(){
    let ab=document.getElementById('salum').value;
    let ba=document.getElementById('sald').value;
    let c;
    let d=document.getElementById('salario')

    c=  Math.trunc(Number(ba)/ Number(ab)) ;

    d.innerText=  " Este funcionario ganha " +c+ " salarios minimo";

    ab.value="";
    ba.value="";
}
// exercicio 6
function reajuste(){
    let aa=document.getElementById('rea').value;
    let bb=document.getElementById('reajus');

    let cc= ((Number(aa)*(5))/100)+Number(aa);

    bb.innerText= " 5% de " +aa+ " equivale são " +cc;

    aa.value="";
}

// exercicio 7 nao resolvido
function valorLogic(){
    let logicum=document.getElementById('vlgum').value;
    let logicd=document.getElementById('vlgd').value;
    let vlmostr=document.getElementById('varlo');


           logicum =="verdadeiro" && 
           logicd =="verdadeiro" ? 
           vlmostr.innerText=`Os dois sao verdadeiros` :

           logicum =="falso" && 
           logicd =="falso" ? 
           vlmostr.innerText = `Os dois sao falsos` :

           vlmostr.innerText = `Os dois sao diferentes`

}

//  exercicio 8 ordem decrescente por resolver....
function descrescente(){
    let pri=document.getElementById('pri').value;
    let seg=document.getElementById('seg').value;
    let ter=document.getElementById('ter').value;
    let decre=document.getElementById('decre')

    if (pri>seg && seg>ter)
    { decre.innerText=pri+ " "+seg+ " "+ter}
    else{
        decre.innerText= ter+ " "+ seg+ " "+ter
    }
}

// exercicio 9
function IndMacorp(){
    let peso=document.getElementById('peso').value;
    let altura=document.getElementById('altura').value;
    let most_imc=document.getElementById('most_imc')

    let imc= Number(peso)/Number(altura*altura);
    
    
    if (imc<18.6)
        {
            most_imc.innerText= " estas a baixo do peso "+imc
    }
     else if (imc>18.5 && imc<25){
        most_imc.innerText=" peso normal "+imc;
    }
     else if (imc>24.9 && imc<30)
        { most_imc.innerText="esta levemente a cima do peso "+imc}
      else if (imc>29.9 && imc<35)
        {most_imc.innerText=" esta com obesidade do I grau "+imc}
       else if (imc>34.9 && imc<40)
        {most_imc.innerText="esta com obesidade do II grau(severa) "+imc}
       else if (imc>40)
        {most_imc.innerText="esta com obesidade do nivel III (morbida) " +imc}
}
//exercicio 10
function calcmedia(){
    let pnota=document.getElementById('pnota').value;
    let snota=document.getElementById('snota').value;
    let tnota=document.getElementById('tnota').value
    let media=document.getElementById('media');

    let med= (Number(pnota)+Number(snota)+Number(tnota))/3;

    media.innerText= " A media das notas digitadas e "+med;

}

//exercicio 11
function calcmediaq(){
    let aluno=document.getElementById('aluno').value;
    let pn=document.getElementById('pn').value;
    let sn=document.getElementById('sn').value;
    let tn=document.getElementById('tn').value;
    let qn=document.getElementById('qn').value;
    let mediaq=document.getElementById('mediaq')

    

    let somedia=(Number(pn)+Number(sn)+Number(tn)+Number(qn))/4;

    if (somedia>6)
    {
        mediaq.innerText= aluno+ " aprovou com "+somedia+" valores";
    }
    else{
         mediaq.innerText= aluno+ " reprovou com "+somedia+" valores";
    }
}
 // exercicio 13
function maiidade(){
 let nomid=document.getElementById('nomid').value;
 let idnom=document.getElementById('idnom').value
 let mosidmai=document.getElementById('mosidmai')

 if(idnom>17)
 {
    mosidmai.innerText=nomid+ " tem " +idnom+" sendo assim é maior de idade"
 }
 else{
     mosidmai.innerText=nomid+ " tem " +idnom+" sendo assim é menor de idade"
 }



 

}
 // exercicio 14 em producao
function trocav(){
    let tum=document.getElementById('tum').value;
    let tdois=document.getElementById('tdois').value;
    let tumtdois=document.getElementById('troca')

    tumtdois.innerText= tum+  " " +tdois
}

// exercicio 15 nao resolvido
function pessonasc(){








}

//exercicio 16
function triangulo(){
    let tri=document.getElementById('tri').value
    let tria=document.getElementById('tria').value
    let trian=document.getElementById('trian').value

    let triangu=document.getElementById('triang');

    if(tri==tria && tri==trian)
    {
        triang.innerText= "Triangulo equilatero"
    }
    else if(tri!=tria && tri==trian)
    {
        triang.innerText= "Triangulo isosceles"
    }
    else {  triang.innerText= "Triangulo escaleno"}

}

//exercicio 17
function celsus(){
    
    let fa=document.getElementById('fa').value
  
    let mos_cel=document.getElementById('mos_cel')
    let ce=Math.trunc(5*(Number(fa)-32)/9)

    mos_cel.innerText= fa+" fahrenheit e igual a "+ce    

}

//exercicio 20
function tabuada(){
    let tab=Number(document.getElementById('tab').value);
    let tabua=document.getElementById('tabua')
    let resultado;

    for (i=10; i>tab; i++ )
    {
        tabua.innerText+=`${tab} X ${i} = ${tab*i} `     
    }
}

