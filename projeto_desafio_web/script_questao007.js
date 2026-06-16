function divisivelPor3e7(numero) {
    if (numero % 3 === 0 && numero % 7 === 0) {
      return `${numero} é divisível por 3 e 7`;
    } else {
      return `${numero} NÃO é divisível por 3 e 7`;
    }
  }
  
  // Exemplo:
  console.log(divisivelPor3e7(21)); // 21 é divisível por 3 e 7
  