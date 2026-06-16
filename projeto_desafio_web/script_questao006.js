app.post("/imc", (req, res) => {
    const { nome, peso, altura } = req.body;
    const imc = peso / (altura * altura);
    let risco;
    if (imc < 20) risco = "Abaixo do peso";
    else if (imc <= 25) risco = "Normal";
    else if (imc <= 30) risco = "Excesso de peso";
    else if (imc <= 35) risco = "Obesidade";
    else risco = "Obesidade mórbida";
    res.render("index", { resultado: `${nome}: IMC ${imc.toFixed(2)} - ${risco}` });
  });
  