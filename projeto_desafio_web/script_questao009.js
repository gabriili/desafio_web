function calcularVenda(produto, valorCompra) {
    let valorVenda;
  
    if (valorCompra < 10) {
      valorVenda = valorCompra * 1.7;
    } else if (valorCompra <= 30) {
      valorVenda = valorCompra * 1.5;
    } else if (valorCompra <= 50) {
      valorVenda = valorCompra * 1.4;
    } else {
      valorVenda = valorCompra * 1.3;
    }
  
    return `${produto} - Valor da venda: R$${valorVenda.toFixed(2)}`;
  }
  
  // Exemplo:
  console.log(calcularVenda("Caneta", 8));   // Caneta - Valor da venda: R$13.60
  console.log(calcularVenda("Caderno", 25)); // Caderno - Valor da venda: R$37.50
  