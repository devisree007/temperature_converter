function convert() {
  let temp = parseFloat(document.getElementById("tempInput").value);
  let unit = document.getElementById("unit").value;
  let result;

  if(unit === "CtoF") {
    result = (temp * 9/5) + 32 + " °F";
  } else {
    result = (temp - 32) * 5/9 + " °C";
  }

  document.getElementById("result").innerText = "Result: " + result;
}
