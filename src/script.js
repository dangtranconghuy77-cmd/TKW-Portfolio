"use strict";
const lay = (s) => document.querySelector(s);

// 1. Menu thu gon (man hinh lon da co CSS lo)
function datMenu(mo) {
    lay("#menu").classList.toggle("mo", mo);
    lay("#nut-menu").textContent = mo ? "Đóng menu" : "Mở menu";
    lay("#nut-menu").setAttribute("aria-expanded", mo);
}

// Bam nut de mo hoac dong menu
lay("#nut-menu").addEventListener("click", () => {
    const dangMo = lay("#menu").classList.contains("mo");
    datMenu(!dangMo);
});

// Bam lien ket thi dong menu
document.querySelectorAll("#menu a").forEach((a) =>
    a.addEventListener("click", () => datMenu(false))
);

// 2. Loc du an
function locDuAn(nut) {
    const nhom = nut.dataset.loc;

    document.querySelectorAll(".loc").forEach((n) =>
        n.classList.toggle("chon", n === nut)
    );

    document.querySelectorAll(".du-an").forEach((d) =>
        d.classList.toggle("an", nhom !== "tatca" && d.dataset.nhom !== nhom)
    );
}

document.querySelectorAll(".loc").forEach((n) =>
    n.addEventListener("click", () => locDuAn(n))
);


// 3. Chi tiet du an
function moChiTiet(duAn) {
    lay("#ht-ten").textContent = duAn.querySelector("h3").textContent;
    lay("#ht-noidung").textContent = "";
    lay("#ht-noidung").appendChild(duAn.querySelector("template").content.cloneNode(true));
    lay("#hop-thoai").showModal();
    lay("#hop-thoai").scrollTop = 0;
}

document.querySelectorAll(".xem").forEach((n) =>
    n.addEventListener("click", () => moChiTiet(n.closest(".du-an")))
);

lay("#ht-dong").addEventListener("click", () =>
    lay("#hop-thoai").close()
);


// 4. Kiem tra bieu mau
function kiemTraO(o) {
    const v = o.value.trim();
    let loi = "";

    if (v === "") {
        loi = "Vui lòng không để trống.";
    }
    else if (o.id === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
        loi = "Email chưa đúng định dạng.";
    }
    else if (o.id === "chude" && v.length < 5) {
        loi = "Chủ đề cần ít nhất 5 ký tự.";
    }
    else if (o.id === "noidung" && v.length < 20) {
        loi = "Nội dung cần ít nhất 20 ký tự.";
    }

    o.nextElementSibling.textContent = loi;

    return loi === "";
}

function guiBieuMau(e) {
    e.preventDefault();

    let hopLe = true;

    document.querySelectorAll("#bieu-mau input, #bieu-mau textarea").forEach((o) => {
        if (!kiemTraO(o)) {
            hopLe = false;
        }
    });

    lay("#tb-tieude").textContent = hopLe ? "✅ Dữ liệu hợp lệ" : "⚠️ Dữ liệu chưa hợp lệ";
    lay("#tb-noidung").textContent = hopLe
        ? "Dữ liệu đã nhập hợp lệ. Đây là biểu mẫu mô phỏng, thông tin chưa được gửi."
        : "Vui lòng kiểm tra lại các ô đang báo lỗi.";
    lay("#thongbao-noi").showModal();
}

lay("#bieu-mau").addEventListener("submit", guiBieuMau);

// Go lai thi xoa loi cua o do
document.querySelectorAll("#bieu-mau input, #bieu-mau textarea").forEach((o) =>
    o.addEventListener("input", () => o.nextElementSibling.textContent = "")
);


// 5. Giao dien sang/toi
function datGiaoDien(sang) {
    document.body.classList.toggle("sang", sang);

    lay("#nut-giaodien").textContent = sang
        ? "🌙"
        : "🔅";
}

function doiGiaoDien() {
    const sang = !document.body.classList.contains("sang");

    datGiaoDien(sang);

    localStorage.setItem("giaodien", sang ? "sang" : "toi");
}

lay("#nut-giaodien").addEventListener("click", doiGiaoDien);

// Lay giao dien da luu
datGiaoDien(localStorage.getItem("giaodien") === "sang");


// 6. Ve dau trang va nam hien tai
lay("#len-dau").addEventListener("click", () =>
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    })
);

lay("#nam").textContent = new Date().getFullYear();