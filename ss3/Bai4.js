let dot = 0
let sachmat = 0
let sachhet = 0
let sachtonkho = 0
while (true) {
    let choice
    do {
        choice = prompt("Nhập lại tiếp tục kiểm kê sách tiếp theo? (có/không)").trim().toLowerCase()
    } while (choice != "có" && choice != "không")
    if (choice == "không") {
        console.log("kết thúc");
        break;
    }
    if (choice == "có") {
        dot++
        console.log(`Lần ${dot}`);
        let nam1 = prompt("Nhập tên bạn đọc");
        let name2 = prompt("Nhập tên sách");
        let number1 = +prompt("Số lượng thực tế đang có trong kho (số nguyên ≥ 0)");
        while (number1 < 0) {
            number1 = +prompt("Nhập lại số lượng thực tế đang có trong kho (số nguyên ≥ 0)");
        }
        let status = +prompt(
            "Nhập tình trạng sách:\n" +
            "1 - Bình thường (có thể cho mượn)\n" +
            "2 - Mất"
        );
        while (status !== 1 && status !== 2) {
            status = +prompt("Nhập lại tình trạng (1 hoặc 2)");
        }
        if (status == 2) {
            console.log("Sách mất");
            sachmat++
        } else if (status === 1 && number1 === 0) {
            console.log(" Sách hết hàng");
            sachhet++;

        } else if (status === 1 && number1 >= 10) {
            console.log(" Sách tồn kho nhiều");
            sachtonkho++;

        } else if (status === 1 && number1 >= 1 && number1 <= 9) {
            console.log(" Sách tồn kho bình thường");
            sachtonkho++;
        }
    }
}
console.log(`
    Tổng số sách đã kiểm kê : ${dot} cuốn
    Số sách mất:   ${sachmat} cuốn
    Số sách hết hàng:  ${sachhet} cuốn
    `);

