let contador = 0
let input= document.getElementById('inputTarefa');
let btn=document.getElementById('add');
let main=document.getElementById('areaLista')
let p=document.querySelector('p')

function addtarefa()
{
    let valorinput=input.value;
    if(input.value=="")
    {
        p.innerText="Por favor, insira a tarefa!"
    }
    else
    {
        ((valorinput!=="") || (valorinput!==null) || (valorinput!==undefined) );
     contador++
    let novoitem=` <div id="${contador}" class="item">
                 <div class="item-icone">
                    <i class="bi bi-circle"></i>
                 </div>
                <div class="item-nome">
                    ${valorinput}
                </div>
                <div class="item-botao">
                  <button class="delete" onclick="deletar(${contador})"><i class="bi bi-trash"> Delete</i></button>
                </div>
           </div> `

    main.innerHTML+=novoitem;
    input.value = "";
    p.innerText=""
    input.focus();
    }
}

function deletar(id){
    var tarefa=document.getElementById(id);
    tarefa.remove();

}

input.addEventListener("keyup", function(event){
    if (event.keyCode === 13){
        event.preventDefault();
        btn.click();
    }
})