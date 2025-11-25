console.log("Arquivo main.js realmente carregou!");

const form = document.querySelector('#form');

form.addEventListener('submit', function (event) {
    console.log("Submit disparou!");
    event.preventDefault();
    
    const inputPeso = event.target.querySelector('#peso');
    const inputAltura = event.target.querySelector('#altura');

    const peso = Number(inputPeso.value);
    const altura = Number(inputAltura.value);

    if (!peso) {
        setResultado('Peso inválido', false);
        return;
    }

    if (!altura) {
        setResultado('Altura inválida', false);
        return;
    }

    const imc = getImc(peso, altura);
    console.log("IMC calculado:", imc);

    const nivelImc = getNivelImc(imc);
    console.log("Nível IMC:", nivelImc);

    function getNivelImc(imc) {
        const nivel = [
            'Abaixo do peso',
            'Peso normal',
            'Sobrepeso',
            'Obesidade grau 1',
            'Obesidade grau 2',
            'Obesidade grau 3'
        ];

        if (imc >= 39.9) return nivel[5];
        if (imc >= 34.9) return nivel[4];
        if (imc >= 29.9) return nivel[3];
        if (imc >= 24.9) return nivel[2];
        if (imc >= 18.5) return nivel[1];
        return nivel[0];
    }

    function getImc(peso, altura) {
        return peso / (altura ** 2);  // ✅ corrigido
    }

    const resultado = document.querySelector('#resultado');
    resultado.innerHTML = `Seu IMC é <strong>${imc.toFixed(2)}</strong> (${nivelImc})`;

    function criaP() {
        const p = document.createElement('p');
        return p;
    }

    function setResultado(msg, isValid) {
        const resultado = document.querySelector("#resultado");
        resultado.innerHTML = '';

        const p = criaP();
        resultado.appendChild(p);
        p.innerHTML = msg;
    }
});
