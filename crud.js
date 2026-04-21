//Yapilacak functinlar

let isim=document.getElementById('ad');
let fiat =document.getElementById('fiat');
let vergi =document.getElementById('vergi');
let reklam =document.getElementById('reklam');
let total=document.getElementById('total');
let sayi=document.getElementById('sayi');
let katagori=document.getElementById('katagori');
let indirim=document.getElementById('indirim');
let subment =document.getElementById('subment');
let mode='create';
//console.log(isim,fiat,vergi,reklam,total,sayi,katagori,indirim)
//toplama git 
function fiatHesabi(){
    if(fiat.value != ''){
        let toplama=(+fiat.value+ +vergi.value+ +reklam.value)
        -+indirim.value;
        total.innerHTML= toplama;
       total.style.background='#040';
    }else{
        total.innerHTML='';
        total.style.background='brown';
    }
}
//localstorage de kaydet
let tpf;
let dataPro;
if(localStorage.hazine !=null){
    dataPro= JSON.parse(localStorage.hazine)
}else{
    dataPro=[];
}


subment.onclick=function(){
    let yenPro={
            isim:isim.value.toLowerCase(),
            fiat:fiat.value,
        vergi:vergi.value,
        reklam:reklam.value,
        indirim:indirim.value,
        total:total.innerHTML,
        sayi:sayi.value,
        katagori:katagori.value.toLowerCase(),
    }


    if(mode==='create'){
        if(yenPro.sayi >1){
            for(let i=0;i<yenPro.sayi ;i++){
                dataPro.push(yenPro);
            }
           
        } else{
            dataPro.push(yenPro);
        }
      }else{
      dataPro[tpf]=yenPro;
       mode='create';
       sayi.style.display='block';
       subment.innerHTML='Create';
     
       }
      


      
   
    
 

  localStorage.setItem('hazine', JSON.stringify(dataPro))
  clearData()
  showData()


}







//clear inputs

function clearData(){
    isim.value='';
   fiat.value='';
 vergi.value='';
  reklam.value='';
indirim.value='';
total.innerHTML='';
  sayi.value='';
   katagori.value='';
}
















//Read 
function showData(){
    fiatHesabi()
let table='';
 for(let i=0;i < dataPro.length;i++){
    table+=`
    <tr>
       <td>${i+1}</td>
       <td>${dataPro[i].isim}</td>
       <td>${dataPro[i].fiat}</td>
       <td>${dataPro[i].vergi}</td>
       <td>${dataPro[i].reklam}</td>
       <td>${dataPro[i].indirim}</td>
       <td>${dataPro[i].total}</td>
       <td>${dataPro[i].sayi}</td>
       <td>${dataPro[i].katagori}</td>
       <td><button id="update" onclick='update(${i})'>Update</button></td>
       <td><button onclick=deleteData(${i}) id="delete">Delete</button></td>
    </tr>
  
`

   
 }

document.getElementById('tbody').innerHTML=table;
//deleteAll btn
let btnDelete=document.getElementById('deleteAll');

if(dataPro.length > 0 ){
btnDelete.innerHTML=`<button onclick='deleteAll()'>DeleteAll(${dataPro.length})</button>`;
}else{
    btnDelete.innerHTML='';
}
}
showData()





//delete
function deleteData(i){
dataPro.splice(i,1);
localStorage.hazine=JSON.stringify(dataPro);
showData()
}


//deleteAll
function deleteAll(){
    localStorage.clear();
   dataPro.splice(0);
   showData()
}



//uptate

function update(i){
    isim.value=dataPro[i].isim;
    fiat.value=dataPro[i].fiat;
    vergi.value=dataPro[i].vergi;
    indirim.value=dataPro[i].indirim;
  reklam.value=dataPro[i].reklam;
  katagori.value=dataPro[i].katagori;
  fiatHesabi();
  sayi.style.display='none';
  subment.innerHTML='Update';
  mode='update';
  tpf=i;
  scroll({
    top:0,
    behavior:"smooth",
  })
}







//search
let searchMood='title';
let ara=document.getElementById('ara');
function getSearchMood(id){

    if(id==='btAra'){
        searchMood='title';
        ara.placeholder='Isim ile Ara';
    }else{
        searchMood='catagory';
        ara.placeholder='katagori ile Ara';
    }
 ara.focus();
 ara.value='';
 showData();
}


 function searchData(value){
    let table='';
    if(searchMood =='title'){

for(let i=0;i<dataPro.length;i++){

    if(dataPro[i].isim.includes(value.toLowerCase())){
        table+=`
        <tr>
           <td>${i}</td>
           <td>${dataPro[i].isim}</td>
           <td>${dataPro[i].fiat}</td>
           <td>${dataPro[i].vergi}</td>
           <td>${dataPro[i].reklam}</td>
           <td>${dataPro[i].indirim}</td>
           <td>${dataPro[i].total}</td>
           <td>${dataPro[i].sayi}</td>
           <td>${dataPro[i].katagori}</td>
           <td><button id="update" onclick='update(${i})'>Update</button></td>
           <td><button onclick=deleteData(${i}) id="delete">Delete</button></td>
        </tr>
      
    `


    }
}
    }else{
        for(let i=0;i<dataPro.length;i++){
            if(dataPro[i].katagori.includes(value.toLowerCase())){
                table+=`
                <tr>
                   <td>${i}</td>
                   <td>${dataPro[i].isim}</td>
                   <td>${dataPro[i].fiat}</td>
                   <td>${dataPro[i].vergi}</td>
                   <td>${dataPro[i].reklam}</td>
                   <td>${dataPro[i].indirim}</td>
                   <td>${dataPro[i].total}</td>
                   <td>${dataPro[i].sayi}</td>
                   <td>${dataPro[i].katagori}</td>
                   <td><button id="update" onclick='update(${i})'>Update</button></td>
                   <td><button onclick=deleteData(${i}) id="delete">Delete</button></td>
                </tr>
              
            `
        
        
            }
        }
    }
    document.getElementById('tbody').innerHTML=table;
 }

//clen date /temiz bilgi