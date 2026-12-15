//activas la funcion de cambiar la hora cada segundo
function loadDoc(){
    //creas una conexion javascript con php para recibir unos datos
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange= function() {
        if(this.readyState == 4 && this.status == 200) {
            //si se reciben los datos correctamente, se imprime ese resultado
            document.getElementById("hora").innerHTML = 
                    "Hora en el servidor: " + this.responseText;
        }
    };
    //envias los datos y esperas respuesta
    xhttp.open("GET","hora_servidor3.php",true);
    xhttp.send();
    return false;
}
//muestra la hora al instante sin esperar el primer segundo
loadDoc();
setInterval(loadDoc,1000);