document.addEventListener("DOMContentLoaded", function () {
  // 1. Ambil elemen input dan output dari HTML
  const angkaPertamaInput = document.getElementById("angka-pertama");
  const angkaKeduaInput = document.getElementById("angka-kedua");
  const resultDisplay = document.getElementById("result-display");
  const buttons = document.querySelectorAll(".operator-btn");

  function displayResult(message) {
    // Mengubah warna teks menjadi merah untuk menekankan bahwa ini adalah error
    resultDisplay.style.color = "red";
    resultDisplay.textContent = message;
  }
  // Fungsi untuk menampilkan hasil atau pesan error
  function displayResult(value) {
    if (typeof value === "number" && !Number.isFinite(value)) {
      // Menangani kasus pembagian dengan nol (Infinity)
      resultDisplay.textContent = "Tidak bisa melakukan pembagian dengan nol !";
      return;
    }
    // Menampilkan hasil
    resultDisplay.textContent = value.toString();
  }

  // Fungsi utama untuk melakukan perhitungan
  function calculate(operator) {
    // Ambil nilai dari input dan konversi ke angka (float)
    const num1 = parseFloat(angkaPertamaInput.value);
    const num2 = parseFloat(angkaKeduaInput.value);

    // Validasi input
    if (isNaN(num1) || isNaN(num2)) {
      displayResult("Masukkan kedua angka.");
      return;
    }

    let result;

    // 2. Lakukan operasi berdasarkan operator yang dipilih
    switch (operator) {
      case "+":
        result = num1 + num2;
        break;
      case "-":
        result = num1 - num2;
        break;
      case "x":
        result = num1 * num2;
        break;
      case "/": // Simbol '/' digunakan untuk perhitungan pembagian
        result = num1 / num2;
        break;
      default:
        return;
    }

    // Tampilkan hasilnya
    displayResult(result);
  }

  // 3. Tambahkan Event Listener ke semua tombol operator
  buttons.forEach((button) => {
    button.addEventListener("click", function () {
      const operator = this.getAttribute("data-operator");

      // Lakukan perhitungan langsung saat operator diklik
      calculate(operator);

      // Berikan umpan balik visual (menambahkan kelas 'selected')
      buttons.forEach((btn) => btn.classList.remove("selected"));
      this.classList.add("selected");
    });
  });

  // 4. Reset display saat input diubah
  const inputFields = [angkaPertamaInput, angkaKeduaInput];
  inputFields.forEach((input) => {
    input.addEventListener("input", () => {
      buttons.forEach((btn) => btn.classList.remove("selected"));
      resultDisplay.textContent = ""; // Kosongkan hasil
    });
  });
});
