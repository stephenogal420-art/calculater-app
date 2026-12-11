function appendValue(val) {
  document.getElementById("display").value += val;
}
function clearDisplay() {
  document.getElementById("display").value = "";
}
function deleteLast() {
  let d = document.getElementById("display");
  d.value = d.value.slice(0, -1);
}
function calculateResult() {
  let d = document.getElementById("display");
  try {
    d.value = eval(d.value);
  } catch {
    d.value = "Error";
  }
}