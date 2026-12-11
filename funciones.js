function sumar() {
    var xhttp = new XMLHttpRequest();
            xhttp.onreadystatechange = function() {
            if (this.readyState == 4 && this.status == 200) {
                    document.getElementById("resul").innerHTML ="El resultado es:    "+this.responseText;
            }
    };
    var num1 = document.getElementById("num1").value;
    var num2 = document.getElementById("num2").value;
    xhttp.open("POST", "sumaSRV.php", true);
    xhttp.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
    var params="num1=" + num1 + "&num2=" + num2;
    xhttp.send(params);
    return false;
}