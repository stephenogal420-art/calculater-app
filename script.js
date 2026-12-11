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
    let original = d.value;
    // % means divide by 100, so 50% becomes 50/100
    let fixed = original.replace(/%/g, "/100");
    let answer = eval(fixed);
    d.value = answer;
    // Add to history
    let li = document.createElement("li");
    li.textContent = original + " = " + answer;
    document.getElementById("history").prepend(li);
  } catch {
    d.value = "Error";
  }
}
function clearHistory() {
  document.getElementById("history").innerHTML = "";
}