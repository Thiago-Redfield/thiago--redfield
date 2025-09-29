function calculadoraIMC() {

    var peso = Number(window.document.getElementById("txtpeso").value)
    var altura = Number(window.document.getElementById("txtaltura").value)
    var txtimc = window.document.getElementById("txtimc")
    var txtresultado = window.document.getElementById("txtresultado")
    var classificacao = ""

 
    var imc = peso / (altura * altura)

    if (imc < 18.5) {
        classificacao = "Baixo peso"
    } else if (imc < 25) {
        classificacao = "Peso Normal"
    } else if (imc < 30) {
        classificacao = "Sobrepeso"
    } else if (imc < 35) {
        classificacao = "Obesidade grau I"
    } else if (imc < 40) {
        classificacao = "Obesidade grau II"
    } else {
        classificacao = "Obesidade grau III"
    }

    txtresultado.value = `IMC: ${imc.toFixed(2)} - ${classificacao}`    
}
function limparCampos() {
    document.getElementById("txtpeso").value = ""
    document.getElementById("txtaltura").value = ""
    document.getElementById("txtresultado").value = ""
}
