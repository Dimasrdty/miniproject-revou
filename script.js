// Fungsi Hitung
function hitung() {
    //deklarasi variable
    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);
    let operator = parseFloat(document.getElementById("operator").value);
    let hasil;

    // Cek kesalahan
    if (isNaN(num1) || isNaN(num2)) {
        hasil = "Harapan masukan angka yang benar (valid)";
    } else {
        if (operator === "+") {
            hasil = num1 + num2;
        } else if (operator === "-") {
            hasil = num1 - num2;
        } else if (operator === "*") {
            hasil = num1 * num2;
        } else if (operator === "/") {
          if (num2 === 0)
            hasil = "Kesalahan, Tidak bisa dibagi dengan Nol."
          } else {
            hasil = num1 / num2;
          }
     } else {
        hasil = "Operator tidak valid";
     }
    }

    document.getElementById("hasil").textContent = hasil;
}

// Fungsi Bersih
function bersih() {
    document.getElementById("fkalkulator").reset();
}