let dot = 0
let ycbtc = 0
let dtc = 0
let cxd = 0
while (true) {
    let choice = prompt("Có yêu cầu đặt mượn trước mới không? (có/không)").trim().toLowerCase()
    while (choice !== "có" && choice !== "không") {
        choice = prompt("Nhập lại có yêu cầu đặt mượn trước mới không? (có/không)").trim().toLowerCase()
    }
    if (choice === "không") {
        console.log("kết thúc ca");
        break;
    }
    if (choice === "có") {
        dot++
        console.log(`Laanf ${dot}`);
        let name1 = prompt("Nhập tên bạn đọc")
        let card = prompt("Nhập mã sách")
        let name2 = prompt("Nhập tên sách")
        let time = +prompt("Số ngày dự kiến chờ (người dùng ước lượng, số nguyên ≥ 1)")
        while (time < 1) {
            time = +prompt("Nhập lại số ngày dự kiến chờ (người dùng ước lượng, số nguyên ≥ 1)")
        }
        let prioritize = +prompt(`
            Nhập số
            1 = Sinh viên bình thường 
            2 = Giảng viên/Nghiên cứu sinh 
            3 = Nhân viên thư viện / Đặc cách
            `)
        while (prioritize !== 1 && prioritize !== 2 && prioritize !== 3) {
            prioritize = prompt("Nhập lại số")
        }
        if (time > 45){
            console.log("Từ chối: Thời gian chờ quá lâu (>45 ngày)");
            ycbtc++
        }else if(prioritize === 3){
            console.log("Đặt trước thành công - Ưu tiên đặc cách cao nhất");
            dtc++
        }else if(prioritize === 2 && time <= 30){
            console.log("Đặt trước thành công - Ưu tiên giảng viên/nghiên cứu");
            dtc++
        }else if(prioritize === 1 && time <= 21){
            console.log("Đặt trước thành công");
            dtc++
        }else{
            console.log("Đặt trước tạm thời - Chờ xét duyệt thêm");  
            cxd++          
        }
    }
}
console.log(`
    Tổng số yêu cầu đã xử lý : ${dot}
    Số yêu cầu được đặt trước thành công : ${dtc}
    Số yêu cầu bị từ chối : ${ycbtc}
    Số yêu cầu chờ xét duyệt : ${cxd}
    `);
