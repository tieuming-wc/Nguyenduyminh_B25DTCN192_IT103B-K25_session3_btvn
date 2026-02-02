let number
do {
    number = +prompt("Hôm nay có bao nhiêu lượt trả sách? ( nhập số nguyên dương )")
} while (number <= 0 || number != Math.floor(number))
let sum2 = 0
let name1 = ""
let name2 = ""
for (let i = 1; i <= number; i++) {
    console.log(`Lượt trả thứ : ${i}`)
    name1 = prompt("Nhập tên người mượn")
    name2 = prompt("Nhập tên sách")
    let number2
    do {
        number2 = +prompt("Số ngày mượn thức tế (phải là số nguyên ≥ 1)")
    } while (number2 < 1 || number2 !== Math.floor(number2))
    if (number2 <= 14) {
        console.log("Trả đúng hạn");
    } else if (number2 <= 21) {     
        console.log("Trả muộn nhẹ - Phạt nhắc nhở");
    } else {
        console.log("Quá hạn nghiêm trọn - Cần ghi biên bản phạt");
        sum2++
    }
}
console.log(`
    Tổng số lượng sách trả : ${number}
    Số lượng trả muộn : ${sum2}
    `);
