class Email3262 {
  kirim3262(penerima, pesan) {
    console.log(`[Email] Ke ${penerima}@mail.com: ${pesan}`);
  }
}

class SMS3262 {
  kirim3262(penerima, pesan) {
    const terpotong = pesan.length > 20 ? pesan.substring(0, 20) + "..." : pesan;
    console.log(`[SMS] Ke ${penerima}: ${terpotong}`);
  }
}

class Push3262 {
  kirim3262(penerima, pesan) {
    console.log(`[Push] ${penerima} -> ${pesan.toUpperCase()}`);
  }
}

class NotifikasiFactory3262 {
  buat3262(jenis) {
    switch (jenis.toLowerCase().trim()) {
      case "email":
        return new Email3262();
      case "sms":
        return new SMS3262();
      case "push":
        return new Push3262();
      default:
        throw new Error(`Jenis notifikasi "${jenis}" tidak dikenal`);
    }
  }
}

const factory = new NotifikasiFactory3262();
["email", " SMS ", "Push"].forEach((j) =>
  factory.buat3262(j).kirim3262("andi", "Tagihan Anda jatuh tempo besok")
);

try {
  factory.buat3262("fax");
} catch (e) {
  console.log("Error:", e.message);
}
console.log(factory.buat3262("EMAIL") instanceof Email3262);