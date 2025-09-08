function capitalize(str) {
  if (typeof str == "string") return str.charAt(0).toUpperCase() + str.slice(1);
  else {
    return "Please enter a string";
  }
}

function reverse(str) {
  if (typeof str == "string") return str.split("").reverse().join("");
  else {
    return "Please enter a string";
  }
}

function contains(str, substr) {
  if (typeof str == "string") return str.includes(substr);
  else {
    return "Please enter a string";
  }
}

console.log(capitalize("string"));
console.log(reverse("string"));
console.log(contains("string", "str"));

console.log(capitalize(42));
console.log(reverse(42));
console.log(contains(42, 2));

module.exports = { capitalize, reverse, contains };