"use strict";
const $ = (s) => document.querySelector(s);

// 1. Menu thu gon theo kich thuoc man hinh
function datMenu(mo) {
    const menu = $("#menu");
    const nutMenu = $("#nut-menu");

    // Desktop: menu luon hien thi, khong can nut mo menu
    if (window.innerWidth >= 1024) {
        menu.classList.remove("mo");
        nutMenu.setAttribute("aria-expanded", "false");
        return;
    }

    // Mobile va Tablet
    menu.classList.toggle("mo", mo);
    nutMenu.textContent = mo ? "Đóng menu" : "Mở menu";
    nutMenu.setAttribute("aria-expanded", mo);
}

// Bam nut de mo hoac dong menu
$("#nut-menu").addEventListener("click", () => {
    const dangMo = $("#menu").classList.contains("mo");
    datMenu(!dangMo);
});

// Bam lien ket thi dong menu
document.querySelectorAll("#menu a").forEach((a) =>
    a.addEventListener("click", () => datMenu(false))
);

// Khi thay doi kich thuoc man hinh
window.addEventListener("resize", () => {
    if (window.innerWidth >= 1024) {
        datMenu(false);
    }
});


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
    $("#ht-ten").textContent = duAn.querySelector("h3").textContent;
    $("#ht-noidung").innerHTML = duAn.querySelector("template").innerHTML;
    $("#hop-thoai").showModal();
}

document.querySelectorAll(".xem").forEach((n) =>
    n.addEventListener("click", () => moChiTiet(n.closest(".du-an")))
);

$("#ht-dong").addEventListener("click", () =>
    $("#hop-thoai").close()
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

    $("#tb-tieude").textContent = hopLe ? "✅ Thành công" : "⚠️ Chưa gửi được";
    $("#tb-noidung").textContent = hopLe
        ? "Dữ liệu đã nhập hợp lệ."
        : "Vui lòng kiểm tra lại các ô đang báo lỗi.";
    $("#thongbao-noi").showModal();
}

$("#bieu-mau").addEventListener("submit", guiBieuMau);

$("#bieu-mau").addEventListener("input", () =>
    $("#thongbao").textContent = ""
);


// 5. Giao dien sang/toi
function datGiaoDien(sang) {
    document.body.classList.toggle("sang", sang);

    $("#nut-giaodien").textContent = sang
        ? "🌙"
        : "🔅";
}

function doiGiaoDien() {
    const sang = !document.body.classList.contains("sang");

    datGiaoDien(sang);

    localStorage.setItem("giaodien", sang ? "sang" : "toi");
}

$("#nut-giaodien").addEventListener("click", doiGiaoDien);

// Lay giao dien da luu
datGiaoDien(localStorage.getItem("giaodien") === "sang");


// 6. Ve dau trang va nam hien tai
$("#len-dau").addEventListener("click", () =>
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    })
);

$("#nam").textContent = new Date().getFullYear();
