document.getElementById("cpf").addEventListener("input", function () {
  var v = this.value.replace(/\D/g, "").slice(0, 11);
  if (v.length > 9) v = v.replace(/(\d{3})(\d{3})(\d{3})(\d{0,2})/, "$1.$2.$3-$4");
  else if (v.length > 6) v = v.replace(/(\d{3})(\d{3})(\d{0,3})/, "$1.$2.$3");
  else if (v.length > 3) v = v.replace(/(\d{3})(\d{0,3})/, "$1.$2");
  this.value = v;
});
 
document.getElementById("telefone").addEventListener("input", function () {
  var v = this.value.replace(/\D/g, "").slice(0, 11);
  if (v.length > 10) v = v.replace(/(\d{2})(\d{5})(\d{4})/, "($1) $2-$3");
  else if (v.length > 6) v = v.replace(/(\d{2})(\d{4,5})(\d{0,4})/, "($1) $2-$3");
  else if (v.length > 2) v = v.replace(/(\d{2})(\d{0,5})/, "($1) $2");
  this.value = v;
});
 
function cadastrar() {
  ["erroNome","erroCpf","erroEmail","erroData","erroTelefone"].forEach(function(id){
    document.getElementById(id).textContent = "";
  });
 
  var nome     = document.getElementById("nome").value;
  var cpf      = document.getElementById("cpf").value;
  var email    = document.getElementById("email").value;
  var dataNasc = document.getElementById("dataNasc").value;
  var telefone = document.getElementById("telefone").value;
  var genero   = document.getElementById("genero").value;
  var valido   = true;
 
  if (!validarNome(nome))         { document.getElementById("erroNome").textContent = "Nome obrigatório (mínimo 3 caracteres)."; valido = false; }
  if (!validarCPF(cpf))           { document.getElementById("erroCpf").textContent = "CPF inválido."; valido = false; }
  if (!validarEmail(email))       { document.getElementById("erroEmail").textContent = "E-mail inválido."; valido = false; }
  if (!validarData(dataNasc))     { document.getElementById("erroData").textContent = "Data inválida."; valido = false; }
  if (!validarTelefone(telefone)) { document.getElementById("erroTelefone").textContent = "Telefone inválido."; valido = false; }
 
  if (!valido) return;
 
  document.getElementById("corpo").innerHTML +=
    "<tr><td>" + nome + "</td><td>" + cpf + "</td><td>" + email + "</td><td>" +
    dataNasc.split("-").reverse().join("/") + "</td><td>" + telefone + "</td><td>" + (genero || "—") + "</td></tr>";
 
  document.getElementById("tabela").style.display = "table";
  document.getElementById("formulario").reset();
  alert("Cadastrado com sucesso!");
}
 
function calcularJurosSimples(valor, taxa) {
  if (isNaN(valor) || isNaN(taxa) || valor < 0 || taxa < 0) return null;
  return valor + (valor * taxa / 100);
}
 
function calcularJuros() {
  var valor = parseFloat(document.getElementById("valorConta").value);
  var taxa  = parseFloat(document.getElementById("taxaJuros").value);
  var div   = document.getElementById("resultadoJuros");
 
  if (isNaN(valor) || isNaN(taxa) || valor < 0 || taxa < 0) {
    div.style.display = "block";
    div.textContent = "Informe valores válidos e não negativos.";
    return;
  }
 
  var juros      = valor * taxa / 100;
  var valorFinal = valor + juros;
 
  div.style.display = "block";
  div.innerHTML =
    "Valor da conta: R$ " + valor.toFixed(2) + "<br>" +
    "Juros (" + taxa + "%): R$ " + juros.toFixed(2) + "<br>" +
    "<strong>Valor final: R$ " + valorFinal.toFixed(2) + "</strong>";
}
 
var _passou = 0, _falhou = 0, _log = "";
 
function _teste(desc, resultado, esperado) {
  if (resultado === esperado) { _log += "OK  " + desc + "\n"; _passou++; }
  else { _log += "FALHOU  " + desc + " (esperado: " + esperado + ", recebido: " + resultado + ")\n"; _falhou++; }
}
 
function _reset() { _passou = 0; _falhou = 0; _log = ""; }
 
function _exibir() {
  _log += "\n------------------------------\n";
  _log += _passou + " passaram, " + _falhou + " falharam.\n";
  var div = document.getElementById("resultadoTestes");
  div.style.display = "block";
  div.textContent = _log;
}
 
function executarTesteUnitario() {
  _reset();
  _log += "=== TESTE UNITÁRIO: calcularJurosSimples ===\n\n";
  _teste("1000 + 10% = 1100",      calcularJurosSimples(1000, 10),  1100);
  _teste("500  + 20% = 600",       calcularJurosSimples(500,  20),  600);
  _teste("200  + 0%  = 200",       calcularJurosSimples(200,   0),  200);
  _teste("0    + 50% = 0",         calcularJurosSimples(0,    50),  0);
  _teste("100  +100% = 200",       calcularJurosSimples(100, 100),  200);
  _teste("Valor negativo = null",  calcularJurosSimples(-10,  10),  null);
  _teste("Taxa negativa  = null",  calcularJurosSimples(100,  -5),  null);
  _exibir();
}
 
function executarTesteComponente() {
  _reset();
  _log += "=== TESTE DE COMPONENTE: interface da calculadora ===\n\n";
 
  _teste("Input #valorConta existe",   !!document.getElementById("valorConta"),     true);
  _teste("Input #taxaJuros existe",    !!document.getElementById("taxaJuros"),      true);
  _teste("Div #resultadoJuros existe", !!document.getElementById("resultadoJuros"), true);
  _teste("valorConta tipo number",     document.getElementById("valorConta").type,  "number");
  _teste("taxaJuros tipo number",      document.getElementById("taxaJuros").type,   "number");
 
  document.getElementById("valorConta").value = "1000";
  document.getElementById("taxaJuros").value  = "10";
  calcularJuros();
  var t = document.getElementById("resultadoJuros").textContent;
  _teste("Resultado contém 1100",  t.includes("1100"), true);
  _teste("Resultado está visível", document.getElementById("resultadoJuros").style.display !== "none", true);
 
  document.getElementById("valorConta").value = "";
  document.getElementById("taxaJuros").value  = "";
  calcularJuros();
  _teste("Aviso para campos vazios", document.getElementById("resultadoJuros").textContent.includes("válidos"), true);
 
  document.getElementById("valorConta").value = "";
  document.getElementById("taxaJuros").value  = "";
  document.getElementById("resultadoJuros").style.display = "none";
 
  _exibir();
}