app.post("/triangulo", (req, res) => {
    const { a, b, c } = req.body;
    let tipo;
    if (a == b && b == c) tipo = "Equilátero";
    else if (a == b || b == c || a == c) tipo = "Isósceles";
    else tipo = "Escaleno";
    res.render("index", { resultado: `Triângulo ${tipo}` });
  });
  