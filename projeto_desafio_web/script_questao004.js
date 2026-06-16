app.post("/notas", (req, res) => {
    const { nome, n1, n2, n3 } = req.body;
    const media = (parseFloat(n1) + parseFloat(n2) + parseFloat(n3)) / 3;
    const status = media >= 6 ? "Aprovado" : "Reprovado";
    res.render("index", { resultado: `${nome}: Média ${media} - ${status}` });
  });
  