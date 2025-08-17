import User from '../models/UserModel.js'; // ya fungsi import tuh kebalikan export, kalo import tuh dia lebih ke ngambil kodingan dri luar, model nya sama kaya image bener kata parel, nah import user(user itu sebagai perwakilan dikodingan ini parel keren)

export const getUsers = async (req, res) => {
    try {
        const response = await User.findAll();
        res.status(200).json(response);
    } catch (error) {
        console.error(error.message);
    }
} 

// nah disini ada export nih file bisa dipake dimana aja kek gitu export, const getUsers(ngebuat variable yang nama nya getUsers) getUsers ini fungsi nya buat ngecontrol(karna ini kan dicontroller) mvc(model, view, control) biar kode lu tuh bersih singkat nya gitu, async (req, res) => (nah bos dia tuh make arrow function (=>) ini tuh nama nya arrow function, dia tuh bisa jadi lebih singkat nah disitu juga ada async biar dia bisa make fungsi asynchronus contoh nya ngerequest ke server lain, jadi gini ler asynchronus itu proses yang bisa ngerjain perintah sekaligus tanpa nunggu salah satu kelar arti nya semua perintah kerja berbarengan, req itu fungsi nya buat ngerequest dari si client atau si user lah nah, res itu ngeresponse dari si data buat ke user ini tuh nama nya api A.P.I mek bukan api, simple nya req mesen res hidangan nya.


// disitu ada yang nama nya try(try selalu dipake berbarengan sama catch fungsi si try ini tuh buat nyoba kemungkinan pahit nya makanya ditaro diawal biasa nyaa ditaro ke kode yang resiko eror nya tuh gede), (const response) ya gampang keterlaluan kalo ga tau, (await) await itu salah satu fungsi asynchronus dia tuh dipake buat nentuin data pasti tapi harus nunggu sampai selesai kalo ga pake await dan cuman asynchronus semua perintah jalan tapi data itu ga pasti kapan selesai nya dan didata bakalan pending dulu makanya kudu pake await, (User.findAll();) nah bos ini tuh salah satu fungsi dari libary yang lu pake sequelize jadi ler dia itu ngambil semua data dari table user yang ada disql lu



// (res.status)kaya yang elu tau res ini fungsi nya buat nyedian hidangan ke si user, (200) walaupun cuman angka ini tuh nandai kalo sukses, jadi ada beberapa angka kaya 201(itu arti ya data berhasil dibuat), ada 400 bad request(salah request), 404(data ga bisa ditemukan), 500(internal server error), .json(response) dia ini berfungsi buat ngasih user/client data dalam bentuk json/array biasa nya buat frontend 


// (catch (error)) fungsi dia buat nangkep error yang bakalan terjadi, nah disitu ada (console.error(error.message)) fungsi dia pas ada error lu bisa ngecek console error nya ada dimana, cara ngecek console(klick kanan->inspect->console)