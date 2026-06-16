app.post("/combustivel", (req, res) => {
    const { distancia, consumo, preco } = req.body;
    const litros = distancia / consumo;
    const custo = litros * preco;
    res.render("index", { resultado: `Litros: ${litros} | Custo: R$${custo}` });
  });
  