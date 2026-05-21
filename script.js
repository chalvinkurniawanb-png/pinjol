function hitungPinjaman() {

  const jumlah =
    parseInt(document.getElementById("jumlah").value);

  const tenor =
    parseInt(document.getElementById("tenor").value);

  // bunga 10%
  const bunga = jumlah * 0.10;

  const totalBayar = jumlah + bunga;

  const cicilan = totalBayar / tenor;

  document.getElementById("totalBayar")
    .innerText =
    "Rp " + totalBayar.toLocaleString();

  document.getElementById("cicilan")
    .innerText =
    "Rp " + Math.round(cicilan).toLocaleString();
}