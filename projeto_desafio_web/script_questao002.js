app.post("/parede", (req, res) => {
    const { largura, altura } = req.body;
    const area = largura * altura;
    const tinta = area / 2;
    res.render("index", { resultado: `Área: ${area} m² | Tinta: ${tinta} L` });
  });
  