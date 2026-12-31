
const bieuMauThem = document.getElementById("bieuMauThem");
const oNhapViec = document.getElementById("oNhapViec");
const danhSachViec = document.getElementById("danhSachViec");
const thongBaoTrong = document.getElementById("thongBaoTrong");
const soViecConLai = document.getElementById("soViecConLai");

window.addEventListener("DOMContentLoaded",function (){
  const danhSachDaLuu = JSON.parse(localStorage.getItem("danhSachCongViec") || "[]");
  danhSachDaLuu.forEach(function(tenviec){
    themViec(tenviec);
  })
  capNhatTrangThai();
})
function capNhatTrangThai() {
  const cacODanhDau = document.querySelectorAll(".oDanhDau");
  let conLai = 0;

  for (let i = 0; i < cacODanhDau.length; i++) {
    if (cacODanhDau[i].checked === false) {
      conLai++;
    }
  }

  soViecConLai.textContent = "Còn " + conLai + " việc";

  if (cacODanhDau.length === 0) {
    thongBaoTrong.hidden = false;
  } else {
    thongBaoTrong.hidden = true;
  }
}


function themViec(tenViec) {
  const dongViec = document.createElement("li");
  dongViec.classList.add("viecCanLam");

  const oDanhDau = document.createElement("input");
  oDanhDau.type = "checkbox";
  oDanhDau.classList.add("oDanhDau");
  oDanhDau.setAttribute("aria-label", "Đánh dấu hoàn thành");

  const noiDung = document.createElement("span");
  noiDung.classList.add("noiDung");
  noiDung.textContent = tenViec;

  const nutXoa = document.createElement("button");
  nutXoa.type = "button";
  nutXoa.classList.add("nutXoa");
  nutXoa.setAttribute("aria-label", "Xóa việc");
  nutXoa.textContent = "×";

  dongViec.append(oDanhDau, noiDung, nutXoa);
  danhSachViec.append(dongViec);
}


bieuMauThem.addEventListener("submit", function (event) {
  event.preventDefault(); 

  const tenViec = oNhapViec.value.trim();

  if (tenViec === "") {
    return;
  }

  themViec(tenViec);
  luuDanhSachViec();
  oNhapViec.value = "";
  oNhapViec.focus();
  capNhatTrangThai();

});


danhSachViec.addEventListener("click", function (event) {
  if (event.target.classList.contains("nutXoa")) {
    event.target.parentElement.remove();
    luuDanhSachViec();
    capNhatTrangThai();
  }
});

danhSachViec.addEventListener("change", function () {
  capNhatTrangThai();
});

capNhatTrangThai();

function luuDanhSachViec(){
  const danhSach =[];
  danhSachViec.querySelectorAll("li").forEach(function(item){
    if (!item.classList.contains("viecMau")){
      danhSach.push(item.querySelector(".noiDung").textContent);
    }
  });
  localStorage.setItem("danhSachCongViec",JSON.stringify(danhSach));
}
