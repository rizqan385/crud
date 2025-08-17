import { Sequelize } from "sequelize"; // sama aja kaya yang ada didatabase.js yang udah lu buat                                                                        


import db from '../config/database.js'; // nah lu liat di db tadi ada export, nah ini bisa kepanggil karna lu export tadi

const {DataTypes} = Sequelize; // const {datatypes} kaya yang lu tau sequelize itu library, datatypes itu objek dari si sequelize ini atau simple nya anak nya si sequelize nah fungsi nya itu buat ambil properti dari datatypes dari library sequelize dan nyimpen ke variable lokal yaitu datatypes(inti nya datatypes ini buat ngemudahin lu ngebuat table user yang harus nya lu harus Sequelize.DataTypes lu jadi tinggal Data.Types gitu)

// struktur table user
const User = db.define('user', {
    name: DataTypes.STRING,
    email: DataTypes.STRING,
    gender: DataTypes.STRING
}, {
    freezeTableName: true,
});

export default User;
(async () => {
    await db.sync();
})();

// gua ga perlu jelasin const user lu semua dh pada tau fungsi nya buat apa, (db.define) ini koneksi buat database yang lu udah buat sebelum nya yang fungsi nya itu buat koneksi ke database, ('user') ya ini cuman nama tabel aja, {name: datatypes.STRING dll} ini itu struktur tabel yang lu buat yang tipe data nya itu string, {frezzeTableName : true;} nah ini fungsi nya supaya table user ga keganti "emang bisa keganti?"  nah bos kalo lu make library sequelize dia suka ngeganti nama table lu jadi users bukan user makanya kudu make frezzeTableName tuh, dibagian export lu pada harus nya udah tau lah fungsi nya buat apaan.

// (async () => {
//    await db.sync();
// })();  
 // kode diatas penjelasan nya rada rumit cuman gua coba jelasin pake bahasa gua biar lu lu pada mudah paham, asynchronu/async dipake biar lu bisa pake fungsi await yang udah gua jelasin dicontroller, nah kodingan async ini itu pake model IIFE(Immediately Invoked Function Expression) singkat nya ini fungsi digunain supaya kode cuman jalan sekali ga berkali kali  "maksud nya gimana bang?" jadi gini pas lu masuk ke tampilan lu dia itu ngeload database elu nah supaya ngeload database nya ga berkali kali pake lah fungsi IIFE tadi supaya ngeload database nya cukup sekali aja dan satu lagi supaya kode yang lu punya itu langsung jalan tanpa harus lu suruh atau langsung terdefinisi lah, lu bisa research lebih dalem kalo mau tau secara rinci nya

// lanjut ke await db.sync ini itu method dari sequelize biar sinkron antara model lu sama database lu gua pecah disini, (db) dia itu buat koneksi ke database elu, (.sync) itu method biar dia sinkron sama database elu, ada beberapa perilaku yang ada di db.sync nah kode yang lu pake itu fungsi nya ketika ga ada database maka dia akan buatin lu database tapi kalo lu udah ada database maka dia ga bakalan ngapus database lu yang udah ada, kalo mau tau perilaku yang lain lu bisa research lebih dalem

// "kok async digabung sama sync bukan nya ga bisa?" bisa bisa aja asal kode lu itu tetep sinkron luar dalem dua fungsi itu bisa dipake secara berbarengan asal logika lu jalan, lagian yang dipake itu db.sync yang fungsi nya berbeda sama sync biasa.
// moga lu paham ama penjelasan gua dah