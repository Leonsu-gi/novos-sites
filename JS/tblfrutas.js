let nome=document.getElementById('nome');
let cor= document.getElementById('cor');
let sabor=document.getElementById('sabor')
let origem=document.getElementById('origem');
let table=document.querySelector('table')
let btnSalvar=document.getElementById('btnSalvar')
let btnAlterar=document.getElementById('btnAlterar')
let inputPes=document.getElementById('inputPesquisa')

let span = document.querySelector('span')

mostrarfrutas(buscarfrut()); 

function guafrutas(){

    if (buscarfrut() == null){
       localStorage.setItem("frutas", JSON.stringify([{id:Date.now(), 
                                                     nome:nome.value, 
                                                     cor:cor.value, 
                                                     sabor:sabor.value,
                                                     origem:origem.value}]))
    }
    else{
        let todasfrutas =buscarfrut();
                    todasfrutas.push({id:Date.now(), 
                                    nome:nome.value, 
                                     cor:cor.value, 
                                     sabor:sabor.value,
                                     origem:origem.value
                    })
                    localStorage.setItem("frutas", JSON.stringify(todasfrutas))
    }

mostrarfrutas(buscarfrut());
                    nome.value=""
                    cor.value=""
                    sabor.value=""
                    origem.value=""
    
}


function buscarfrut(){
    return JSON.parse(localStorage.getItem("frutas")) 

}

function mostrarfrutas(listafrutas){
    table.innerHTML='';
    table.innerHTML=`    
    <tr>
    <th>ID</th>
    <th>Nome</th>
    <th>Cor</th>
    <th>Sabor</th>
    <th>Origem</th>
    <th>Acao</th>
    <tr/>    
    `
    listafrutas.forEach((frutaactual) => {
        table.innerHTML+=`
        <tr onclick="selectiofrut('${frutaactual.id}', '${frutaactual.nome}', '${frutaactual.cor}', '${frutaactual.sabor}', '${frutaactual.origem}')">
            <td>${frutaactual.id}</td>
            <td>${frutaactual.nome}</td>
            <td>${frutaactual.cor}</td>
            <td>${frutaactual.sabor}</td>
            <td>${frutaactual.origem}</td>
            <td class="btnApagar" onclick=" event.stopPropagation(); apagarfrut(${frutaactual.id})">Apagar</td>
        </tr>    
          `
    });
}

function apagarfrut(id){
    let todasfrutas = buscarfrut()

    let novalista=todasfrutas.filter((frutaactual)=>(frutaactual.id !=id))
    localStorage.setItem("frutas", JSON.stringify(novalista))
    mostrarfrutas(buscarfrut())

     btnSalvar.classList.add('activo')
   
    btnAlterar.classList.add('inactivo')                   

    
}

function selectiofrut(idF, nomeF, corF, saborF, origemF){

    span.innerText="id: "+idF
    nome.value=nomeF
    cor.value=corF
    sabor.value=saborF
    origem.value=origemF

    btnSalvar.classList.add('inactivo')
    btnAlterar.classList.remove('inactivo')
    btnAlterar.classList.add('activo')   
}

function alterarF(){

    let todasfrutas=buscarfrut()
    let idFrut=span.innerText.replace('id: ', '')

    let frutAlvo=todasfrutas.find((frutaactual)=>frutaactual.id==idFrut)

    frutAlvo.nome =nome.value
    frutAlvo.cor =cor.value
    frutAlvo.sabor =sabor.value
    frutAlvo.origem =origem.value

    localStorage.setItem("frutas", JSON.stringify(todasfrutas))
    mostrarfrutas(buscarfrut())

    nome.value=""
    cor.value=""
    sabor.value=""
    origem.value=""
}

function pesquisarF(){
    let todasfrutas= buscarfrut()
    let termo=inputPesquisa.value.toUpperCase();

    let frutasFilt=todasfrutas.filter((frutaactual)=>
                                                (frutaactual.nome.toUpperCase().includes(termo)) ||
                                                (frutaactual.cor.toUpperCase().includes(termo)) ||
                                                (frutaactual.sabor.toUpperCase().includes(termo)) ||
                                                (frutaactual.origem.toUpperCase().includes(termo)) 
                                                )
 mostrarfrutas(frutasFilt)
}