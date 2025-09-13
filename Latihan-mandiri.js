// Destructuring array
let angka = [1, 2, 3, 4]
let [a, b, c, d] = angka;
console.log("Hasil destruc array: " + c);

// Destructuring object
let mobil = {
    merk: "BMW",
    tahun: "2024",
};

let {merk, tahun} = mobil;
console.log("Hasil destruc object: " + merk);

// Spread array
let nilai = [60, 70, 80, 90]
console.log(...nilai)

// gabungkan 2 array dengan rest
let alat = ["Tang", "Kunci pas", "Obeng"]
let alat2 = ["Baut", "Bor", ...alat]
console.log(alat2);

// Rest object
function nilaiSiswa(...parameter) {
    return parameter
}

console.log(nilaiSiswa(25, 31, 65, 82, 52));

// Buat function yang menerima banyak argumen angka dan mengembalikan jumlahnya menggunakan rest
function jumlahAngka(...parameter) {
    return parameter
}
console.log(jumlahAngka(1, 2, 3, 4, 5, 6, 7, 8, 9, 10));

// Buat program yang menerima data siswa dari object, lalu pisahkan nilai tertentu dan manipulasi data lainnya:
let siswa = {
    nama: "Bagas Prambudi", 
    umur: 25,
    nilai: [60, 70, 80, 90],
    alamat: "Kalimantan",
    hobi: "Berenang",
    wali: "Agus",
}

// Pisahkan nilai tertentu (60, 70, 80, 90) dan manipulasi data lainnya
let nilaiTertentu = siswa.nilai.filter(function (value) {
    return value > 70;
});

console.log("Nilai tertentu: " + nilaiTertentu);
siswa.nilai = nilaiTertentu;
console.log("Data siswa setelah manipulasi: " + siswa.nilai);

