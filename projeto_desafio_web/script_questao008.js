function validarAcesso(codigo, senha) {
    const codigoValido = "ABCD1234";
    const senhaValida = "1234";
  
    if (codigo === codigoValido && senha === senhaValida) {
      return "ACESSO PERMITIDO";
    } else {
      return "ACESSO NEGADO";
    }
  }
  
  // Exemplo:
  console.log(validarAcesso("ABCD1234", "1234")); // ACESSO PERMITIDO
  console.log(validarAcesso("XYZ", "1111"));      // ACESSO NEGADO
  