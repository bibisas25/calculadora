let display = document.getElementById("display");

function appendValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function calculate() {
    try {
        // Calculando a expressão usando o eval (embora, para maior segurança, evite usar em produção real)
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Erro";
    }
}