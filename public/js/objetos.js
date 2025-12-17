//declarar un objeto

var persona={
    nombres:"CAMERON VICTORIA",
    apellidos: "DIAZ CAIZALUISA",
    edad:22,
    es_profesor:false,
    estatura:1.58

};
//acceder a los datos
//console.log(persona["nombres"]);
//console.log(persona.nombres);
var datos_persona=document.getElementById('datos_persona');
datos_persona.innerHTML=`
    LA PERSONA SE LLAMA ${persona.nombres} ${persona.apellidos} y su edad es ${persona.edad} y menciona que ${persona.es_profesor?'si':'no'} es profesor, y su estatura es ${persona.estatura}
`;

var txt_nombres=document.getElementById('txt_nombres');
txt_nombres.value=persona.nombres;

var txt_apellidos=document.getElementById('txt_apellidos');
txt_apellidos.value=persona.apellidos;

var txt_edad=document.getElementById('txt_edad');
txt_edad.value=persona.edad;

var select_es_profesor=document.getElementById('select_es_profesor');
if(persona.es_profesor){
    select_es_profesor.value='SI';
}else{
    select_es_profesor.value='NO';
}

var txt_estatura=document.getElementById('txt_estatura');
txt_estatura.value=persona.estatura;

var check_mayor_edad = document.getElementById('check_mayor_edad');
if (persona.edad>=18) {
    check_mayor_edad.checked = true;
}else{
    check_mayor_edad.checked = false;
}

var btn_actualizar=document.getElementById('btn_actualizar');
btn_actualizar.addEventListener('click',function(e){
    var btn_actualizar=document.getElementById('btn_actualizar');
    persona.nombres=txt_nombres.value;
    persona.apellidos=txt_apellidos.value;
    persona.edad=parseInt(txt_edad.value);
    persona.estatura=parseFloat(txt_estatura.value);
    persona.es_profesor=(select_es_profesor.value=='SI');
    check_mayor_edad.checked=persona.edad>=18;

     datos_persona.innerHTML= `
        LA PERSONA SE LLAMA ${persona.nombres} ${persona.apellidos} y su edad es ${persona.edad} y menciona que ${persona.es_profesor?'si':'no'} es profesor, y su estatura es ${persona.estatura}
    `;

})

