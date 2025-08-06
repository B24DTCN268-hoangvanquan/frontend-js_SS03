function add(a: number | string, b: number | string): any {
  let num1 = Number(a);
  let num2 = Number(b);

  if (isNaN(num1) || isNaN(num2)) {
    return "Không hợp lệ";
  }
  return num1 + num2;
}
function subtract(a: number | string, b: number | string): any {
  let num1 = Number(a);
  let num2 = Number(b);

  if (isNaN(num1) || isNaN(num2)) {
    return "Không hợp lệ";
  }
  return num1 - num2;
}
function multiply(a: number | string, b: number | string): any {
  let num1 = Number(a);
  let num2 = Number(b);

  if (isNaN(num1) || isNaN(num2)) {
    return "Không hợp lệ";
  }
  return num1 * num2;
}
function divide(a: number | string, b: number | string): any {
  let num1 = Number(a);
  let num2 = Number(b);

  if (isNaN(num1) || isNaN(num2) || num2 === 0) {
    return "Không hợp lệ";
  }
  return num1 / num2;
}
//kiểm tra kết quả
console.log("Cộng:", add("5", 3));       // 8
console.log("Trừ:", subtract("10", "4")); // 6
console.log("Nhân:", multiply(2, "3"));   // 6
console.log("Chia:", divide(8, "2"));     // 4
console.log("Chia lỗi:", divide(8, "a")); // lỗi