let solannhap = 0
let dangnhapthanhcong = false
while (solannhap < 3) {
    let matkhau = prompt("Nhập mật khẩu đăng nhập:")

    if (matkhau === "admin123") {
        console.log("Đăng nhập thành công")
        dangnhapthanhcong = true
        break
    } else {
        solannhap++
        console.log(`Sai mật khẩu (${solannhap}/3)`)
    }
}

if (!dangnhapthanhcong) {
    console.log("Hệ thống bị khóa")
} else {
    while (true) {
        let menu = prompt(`
===== MENU =====
1. Nhập lô sách mới
2. Vẽ sơ đồ kệ sách
3. Thoát
Chọn chức năng (1-3):
        `)
        if (menu === "1") {
            let soluong = +prompt("Bạn muốn nhập bao nhiêu cuốn sách?")
            let tongtien = 0
            for (let i = 1; i <= soluong; i++) {
                let giatien = +prompt(`Nhập giá tiền cuốn sách thứ ${i}`)
                if (giatien <= 0) {
                    console.log("Giá tiền không hợp lệ, bỏ qua cuốn này")
                    continue
                }
                tongtien += giatien
            } 
            console.log(`Tổng giá trị nhập kho đợt này là: ${tongtien}`)
        }
        else if (menu === "2") {
            for (let khu = 1; khu <= 3; khu++) {
                for (let ke = 1; ke <= 5; ke++) {
                    if (khu === 2 && ke === 3) {
                        console.log("Khu vực 2 - Kệ 3 (Đang sửa chữa)")
                        continue
                    }
                    console.log(`Khu vực ${khu} - Kệ ${ke}`)
                }
            }
        }
        else if (menu === "3") {
            console.log("Hẹn gặp lại!")
            break
        }
        else {
            console.log("Lựa chọn không hợp lệ, vui lòng nhập lại")
        }
    }
}
