function validarNome(nome) {
  if (!nome || nome.trim().length < 3) return false;
  return true;
}
 
function validarCPF(cpf) {
  var nums = cpf.replace(/\D/g, "");
  if (nums.length !== 11) return false;
  if (/^(\d)\1{10}$/.test(nums)) return false;
 
  var soma = 0;
  for (var i = 0; i < 9; i++) soma += parseInt(nums[i]) * (10 - i);
  var d1 = 11 - (soma % 11);
  if (d1 >= 10) d1 = 0;
  if (d1 !== parseInt(nums[9])) return false;
 
  soma = 0;
  for (var i = 0; i < 10; i++) soma += parseInt(nums[i]) * (11 - i);
  var d2 = 11 - (soma % 11);
  if (d2 >= 10) d2 = 0;
  if (d2 !== parseInt(nums[10])) return false;
 
  return true;
}
 
function validarEmail(email) {
  if (!email) return false;
  var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}
 
function validarData(data) {
  if (!data) return false;
  var d = new Date(data);
  if (isNaN(d.getTime())) return false;
  if (d > new Date()) return false;
  return true;
}
 
function validarTelefone(telefone) {
  var nums = telefone.replace(/\D/g, "");
  if (nums.length < 10 || nums.length > 11) return false;
  return true;
}