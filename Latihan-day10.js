const menuMakanan = {
    data: [],
    nextId: 1,

    tambahBanyak: function(...makanan) {
        console.log(`Akan menambah ${makanan.length} makanan:`);

        makanan.forEach(item => {
            if (item && item.nama) {
                const menu = {
                    id: this.nextId++,
                    nama: item.nama,
                    harga: item.harga || 0,
                    tersedia: true
                };
                this.data.push(menu);
                console.log(`"${item.nama}" ditambahkan dengan harga Rp.${menu.harga}`);
            }
        });
    },

    lihat: function() {
        console.log("\n ===MENU MAKANAN ===");

        if (this.data.length === 0) {
            console.log("Belum ada menu.");
            return;
        }

        this.data.forEach((item, index) => {
            const { id, nama, harga, tersedia } = item; // DESTRUCTURING
            const status = tersedia ? "Tersedia" : "Tidak tersedia";
            console.log(`${index + 1}. [${id}] ${nama} - Rp.${harga} ${status}`);
        });
    },

    editHarga: function(updateData) {
        const index = this.data.findIndex(item => item.id === updateData.id);

        if (index === -1) {
            console.log(`Menu ID ${updateData.id} tidak ada!`);
            return;
        }

        this.data[index] = {
            ...this.data[index],
            harga: updateData.harga
        };
        console.log(`Harga menu ID ${updateData.id} berhasil diupdate!`);
    },

    hapusBanyak: function(...ids) {
        const dihapus = [];

        ids.forEach(id => {
            const index = this.data.findIndex(item => item.id === id);
            if (index !== -1) {
                const { nama } = this.data[index]; 
                this.data.splice(index, 1);
                dihapus.push(nama);
            }
        });
        
        dihapus.forEach(nama => {
          console.log(`${nama} dihapus!`);
        });
    },

    salinMenu: function(...salinId) {
        if (salinId.length === 0) {
            return [...this.data]; 
        }

        const dipilih = this.data.filter(item => salinId.includes(item.id));
        return [...dipilih]; 
    }
};


console.log("TESTING MENU MAKANAN");

menuMakanan.tambahBanyak(
    { nama: "Nasi Goreng", harga: 25000 },
    { nama: "Mie Ayam", harga: 20000 },
    { nama: "Es Teh", harga: 5000 },
    { nama: "Ayam Bakar", harga: 35000 }
);

menuMakanan.lihat();

menuMakanan.editHarga({ id: 1, harga: 28000 });
menuMakanan.editHarga({ id: 3, harga: 6000 });

menuMakanan.hapusBanyak(2, 4);

menuMakanan.lihat();

const menuBackup = menuMakanan.salinMenu(); 
const menuPilihan = menuMakanan.salinMenu(1, 3); 
//console.log("Backup semua menu:", menuBackup);
//console.log("Menu pilihan:", menuPilihan);
