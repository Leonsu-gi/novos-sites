function verificar(){
 let data=new Date();
 let ano=data.getFullYear();
 let fano=document.getElementById('txtano');
 let res=document.querySelector('div#res')
 let info=document.getElementById('info')

 if (fano.value.length==0 || fano.value>ano)
 {
   info.style.color='red';
   info.style.textAlign='center';
   info.innerText="[ERRO!] Insira o ano de nascimento e tente novamente."
    
 }
 else{
           let fsex=document.getElementsByName('radsx');
           let idade= ano - Number(fano.value);
           let genero= "";
           let img= document.createElement('img')
           img.setAttribute('src', 'IMG')

           if(fsex[0].checked){
            genero= 'Homem';
             if(idade>=0 && idade<=10)
                { 
                    img.setAttribute('src', '../IMG/foto-cria-masc.jpg')
                }
                else if( idade<21)
                {
                    img.setAttribute('src', '../IMG/foto-jov-masc.jpg')
                }
                else if( idade<50)
                {
                    img.setAttribute('src', '../IMG/foto-adul-masc.jpg')
                }
                else{
                    img.setAttribute('src','../IMG/foto-idos-masc.jpg')
                }
           } 
           else if(fsex[1].checked)
           {
             genero='Mulher'
             if(idade>=0 && idade <=10)
             {
                img.setAttribute('src', '../IMG/foto-cria-fem.jpg')
             }
             else if(idade<21)
             {
                img.setAttribute('src', '../IMG/foto-jov-fem.jpg' )
             }
             else if(idade<50)
             {
                img.setAttribute('src', '../IMG/foto-adul-fem.jpg')
             }
             else{
                img.setAttribute('src', '../IMG/foto-adul-fem.jpg')
             }
           }
           info.innerText=""
           res.style.textAlign='center'
           res.innerHTML=`Detetamos ${genero} com ${idade} anos      "<br>"`
        res.appendChild(img)
        
           
 }

}