  import { Sequelize } from "sequelize"; // ngambil class sequelize(library buat bikin koneksi database)

  const db  = new Sequelize('crud_verdi', 'root', '', {
    host: 'localhost',
    dialect: 'mysql',
  }); // db itu variable nya, "crud_verdi"(itu nama database lu nanti nya dimysql), "root"(itu username default disetiap mysql) ""(kosong karna default nya gitu harus nya itu isi nya password), host : 'localhost'(berarti jalan nya dilocal lu istilah nya dilaptop lu doang tuh kodingan jalan), dialect : 'mysql'(database yang dipake berarti mysql, sql tuh ada banyak jenis ada postgree sqlite sama mssql, kalo yang gua liat si mysql free jadi ya kebanyakan make mysql beda ama yang laen kudu berbayar)

  export default db; // nah ini fungsi export itu biar bisa dipake dimana aja dikodingan(nih kodingan ga mandek disini bisa dipake di controller model dll nah biar bisa kepake harus diexport)