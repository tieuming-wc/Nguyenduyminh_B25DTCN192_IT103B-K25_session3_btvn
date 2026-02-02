let dot = 0;
while (true) {
  let choice = prompt("Có yêu cầu gia hạn mới không? (có/không)");
  if (choice == "không") {
    console.log("Kết thúc chương trình");
    break;
  }
  if (choice == "có") {
    dot++;
    console.log(`Gia hạn lần ${dot}`);
    let nam1 = prompt("Nhập tên bạn đọc");
    let name2 = prompt("Nhập tên sách");
    let number1 = +prompt("Số ngày đã mượn hiện tại (số nguyên ≥ 1)");
    while (number1 < 1) {
      number1 = +prompt("Nhập lại số ngày mượn hiện tại(số nguyên ≥ 1)");
    }
    let number2 = +prompt("Số ngày muốn gia hạn thêm (số nguyên ≥ 1)");
    while (number2 < 1) {
      number2 = +prompt("Nhập lại số ngày muốn gia hạn thêm (số nguyên ≥ 1)");
    }
    let sum = number1 + number2;
    if (sum > 60) {
      console.log("Không được gia hạn: Tổng thời gian vượt quá 60 ngày tối đa");
    } else if (number1 > 45) {
      console.log("Không được gia hạn: Đã mượn quá lâu (>45 ngày)");
    } else {
      console.log("Gia hạn thành công");
    }
  }
}
