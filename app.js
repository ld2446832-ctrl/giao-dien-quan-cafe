// Sự kiện Onload
window.onload = function() {
    const now = new Date();
    document.getElementById("live-clock").innerHTML = "🕒 " + now.toLocaleString('vi-VN');
};

// 1. Máy tính 4 phép tính
function runCalculator() {
    let a = parseFloat(document.getElementById("numA").value);
    let b = parseFloat(document.getElementById("numB").value);
    let op = document.getElementById("calcOp").value;
    let res = document.getElementById("resCalc");

    if (isNaN(a) || isNaN(b)) { res.innerHTML = "Nhập thiếu số!"; return; }
    let k = 0;
    if (op === "+") k = a + b;
    else if (op === "-") k = a - b;
    else if (op === "*") k = a * b;
    else if (op === "/") { if(b===0){res.innerHTML="Lỗi chia cho 0!"; return;} k = a / b; }
    res.innerHTML = k.toLocaleString();
}

// 2. Xử lý đặt hàng (Tính tiền theo số lượng từng món)
function processOrder() {
    let name = document.getElementById("custName").value;
    let inputs = document.getElementsByClassName("item-qty");
    let billBox = document.getElementById("billResult");
    let err = document.getElementById("errName");

    if (name.trim() === "") {
        err.innerHTML = "⚠️ Linh ơi, nhập tên khách đã nhé!";
        return;
    } else { err.innerHTML = ""; }

    let total = 0;
    let rowHTML = "";

    // Duyệt qua tất cả ô nhập số lượng
    for (let i = 0; i < inputs.length; i++) {
        let qty = parseInt(inputs[i].value);
        if (qty > 0) {
            let mName = inputs[i].getAttribute("data-n");
            let mPrice = parseInt(inputs[i].getAttribute("data-p"));
            let subTotal = qty * mPrice;
            total += subTotal;
            
            rowHTML += `
                <tr>
                    <td>${mName}</td>
                    <td align="center">${qty}</td>
                    <td align="right">${subTotal.toLocaleString()}đ</td>
                </tr>`;
        }
    }

    if (rowHTML === "") {
        alert("Linh ơi, hãy chọn số lượng món bạn muốn đặt nhé!");
        return;
    }

    let discount = total * 0.05;
    let finalPay = total - discount;

    billBox.style.display = "block";
    billBox.innerHTML = `
        <div style="text-align: center; border-bottom: 2px solid #6f4e37;">
            <h2>BIÊN LAI CHI TIẾT</h2>
            <p><b>LINH’S CHILL CORNER</b></p>
        </div>
        <p>👤 <b>Khách hàng:</b> ${name}</p>
        <table class="bill-table">
            <thead>
                <tr><th>Tên món</th><th style="text-align:center">SL</th><th style="text-align:right">Thành tiền</th></tr>
            </thead>
            <tbody>${rowHTML}</tbody>
        </table>
        <div style="text-align: right; line-height: 1.8;">
            <p>Tổng tiền món: ${total.toLocaleString()} VNĐ</p>
            <p>Ưu đãi online (5%): -${discount.toLocaleString()} VNĐ</p>
            <p style="font-size: 1.5em; color: #c0392b;"><b>THANH TOÁN: ${finalPay.toLocaleString()} VNĐ</b></p>
        </div>
        <div style="text-align: center; margin-top: 20px;">
            <button type="button" class="btn-print" onclick="window.print()" style="background:#3498db; color:white; padding:10px 20px; border:none; border-radius:5px; cursor:pointer; font-weight:bold;">🖨️ IN HÓA ĐƠN</button>
        </div>
    `;
    billBox.scrollIntoView({ behavior: 'smooth' });
}
