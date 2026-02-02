let tongphanhoi = 0
let khieunainang = 0
let khieunaitrungbinh = 0
let khieunainhe = 0
let dexuat = 0
let phanhoitichcuc = 0
while (true) {
    let tieptuc = prompt("Có khiếu nại/phản hồi mới từ bạn đọc không? (có/không)")
        .trim()
        .toLowerCase()

    while (tieptuc !== "có" && tieptuc !== "không") {
        tieptuc = prompt("Nhập lại (có/không)")
            .trim()
            .toLowerCase()
    }
    if (tieptuc === "không") {
        console.log("Kết thúc ca làm việc")
        break
    }
    tongphanhoi++
    let tenbandoc
    do {
        tenbandoc = prompt("Nhập tên bạn đọc (không được để trống)")
    } while (!tenbandoc || tenbandoc.trim() === "")

    let mathe = prompt("Nhập mã thẻ bạn đọc (có thể để trống)")
    let loaiphanhoi = +prompt(`
        Nhập loại phản hồi:
        1 - Phàn nàn / Khiếu nại
        2 - Đề xuất cải thiện
        3 - Phản hồi tích cực
    `)
    while (loaiphanhoi !== 1 && loaiphanhoi !== 2 && loaiphanhoi !== 3) {
        loaiphanhoi = +prompt("Nhập lại loại phản hồi (1 / 2 / 3)")
    }
    let mucdo 
    if (loaiphanhoi === 1) {
        mucdo = +prompt(`
            Nhập mức độ nghiêm trọng:
            1 - Nhẹ
            2 - Trung bình
            3 - Nghiêm trọng
        `)
        while (mucdo !== 1 && mucdo !== 2 && mucdo !== 3) {
            mucdo = +prompt("Nhập lại mức độ (1 / 2 / 3)")
        }
    }
    let noidung = prompt("Nhập nội dung ngắn gọn")
    if (loaiphanhoi === 1 && mucdo === 3) {
        console.log("→ Chuyển ngay lãnh đạo - Khiếu nại nghiêm trọng")
        khieunainang++

    } else if (loaiphanhoi === 1 && mucdo === 2) {
        console.log("→ Ghi nhận, sẽ xử lý trong ngày - Khiếu nại trung bình")
        khieunaitrungbinh++

    } else if (loaiphanhoi === 1 && mucdo === 1) {
        console.log("→ Xử lý ngay tại quầy - Khiếu nại nhẹ")
        khieunainhe++

    } else if (loaiphanhoi === 2) {
        console.log("→ Cảm ơn! Đề xuất đã được ghi nhận")
        dexuat++

    } else if (loaiphanhoi === 3) {
        console.log("→ Cảm ơn bạn đã phản hồi tích cực!")
        phanhoitichcuc++
    }
}
console.log(`
Tong so phan hoi/khieu nai da xu ly: ${tongphanhoi}
So khieu nai nghiem trong (muc 3): ${khieunainang}
So khieu nai trung binh (muc 2): ${khieunaitrungbinh}
So khieu nai nhe (muc 1): ${khieunainhe}
So de xuat cai thien: ${dexuat}
So phan hoi tich cuc: ${phanhoitichcuc}
`)
