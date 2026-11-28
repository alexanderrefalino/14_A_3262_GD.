const AppConfig3262 = (function () {
  let instance;
  let jumlahAkses = 0;

  function init3262() {
    console.log("Konfigurasi dibuat (hanya sekali)");
    const settings = { tema: "terang", bahasa: "id" };

    return {
      set3262(key, value) {
        settings[key] = value;
      },
      get3262(key) {
        return key in settings ? settings[key] : "tidak ada";
      },
      getAll3262() {
        return { ...settings };
      },
    };
  }

  return {
    getInstance3262() {
      jumlahAkses++;
      if (!instance) {
        instance = init3262();
      }
      return instance;
    },
    getJumlahAkses3262() {
      return jumlahAkses;
    },
  };
})();

console.log("Sebelum getInstance, jumlah akses:", AppConfig3262.getJumlahAkses3262());
const a = AppConfig3262.getInstance3262();
const b = AppConfig3262.getInstance3262();
console.log("a === b ?", a === b);

a.set3262("tema", "gelap");
b.set3262("fontSize", 14);
console.log(b.get3262("tema"));
console.log(a.get3262("warna"));

const salinan = a.getAll3262();
salinan.tema = "diubah-dari-luar";
console.log(a.getAll3262());
console.log("Jumlah akses:", AppConfig3262.getJumlahAkses3262());