app.post("/media", (req, res) => {
    const { n1, n2, n3 } = req.body;
    const media = (parseInt(n1) + parseInt(n2) + parseInt(n3)) / 3;
    res.render("index", { resultado: `Média: ${media}` });
  });
  