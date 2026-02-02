let number
do {
    number = +prompt("Nhập số lượt mượn(Vui lòng nhập sô nguyên dương)")
} while (number <= 0)
let sum = 0
for (let i = 1; i <= number; i++) {
    console.log(`Lượt mượn thứ : ${i}`)
    let name1 = prompt("Nhập tên người mượn")
    let name2 = prompt("Nhập tên sách")
    let number2 = prompt("Nhập số ngày mượn")
    while (number2 < 1 || number2 > 30) {
        console.log("số ngày mượn phải lớn hơn 1 hoặc nhỏ hơn 30");
    }
    if (number2 > 14) {
        console.log("Cảnh báo: Thời gian mượn vượt quy định (tối đa 14 ngày)");
    } else {
        console.log("Mượn thành công");
        sum+=1
    }
}
console.log(`Tổng số lượt mượn : ${sum}`);
