const pubsub3262 = (function () {
  const topics = {};
  let uid = 0;

  return {
    subscribe3262(topic, func) {
      const token = ++uid;
      if (!topics[topic]) {
        topics[topic] = [];
      }
      topics[topic].push({ token, func });
      return token;
    },
    unsubscribe3262(token) {
      let dihapus = false;
      for (const topic in topics) {
        const sebelum = topics[topic].length;
        topics[topic] = topics[topic].filter((s) => s.token !== token);
        if (topics[topic].length < sebelum) {
          dihapus = true;
        }
      }
      return dihapus;
    },
    publish3262(topic, data) {
      if (!topics[topic]) return 0;
      topics[topic].forEach((s) => s.func(topic, data));
      return topics[topic].length;
    },
  };
})();

const tAni = pubsub3262.subscribe3262("olahraga", (t, d) => console.log(`Ani menerima [${t}]: ${d}`));
const tBudi = pubsub3262.subscribe3262("olahraga", (t, d) => console.log(`Budi menerima [${t}]: ${d}`));
const tCitra = pubsub3262.subscribe3262("teknologi", (t, d) => console.log(`Citra menerima [${t}]: ${d}`));

console.log("Terkirim ke:", pubsub3262.publish3262("olahraga", "Indonesia menang 2-0"));
console.log("Terkirim ke:", pubsub3262.publish3262("teknologi", "Rilis Node.js terbaru"));
console.log("Unsubscribe Budi:", pubsub3262.unsubscribe3262(tBudi));
console.log("Terkirim ke:", pubsub3262.publish3262("olahraga", "Final digelar besok"));
console.log("Terkirim ke:", pubsub3262.publish3262("kuliner", "Resep baru"));
console.log("Unsubscribe Budi lagi:", pubsub3262.unsubscribe3262(tBudi));