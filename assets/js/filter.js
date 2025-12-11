function filterGuru() {
  const nama = document.getElementById('searchNama')?.value.toLowerCase() || '';
  const sekolah = document.getElementById('filterSekolah')?.value || '';
  const mapel = document.getElementById('filterMapel')?.value || '';

  const hasil = GURU_DATA.filter(guru => 
    guru.statusProfil === 'Terverifikasi' &&
    guru.nama.toLowerCase().includes(nama) &&
    (sekolah === '' || guru.sekolah === sekolah) &&
    (mapel === '' || guru.mapel === mapel)
  ).map(g => ({
    ...g,
    sertifikat: g.sertifikat.filter(s => s.status === 'Terverifikasi')
  }));

  const container = document.getElementById('hasilPencarian');
  if (!container) return;

  container.innerHTML = hasil.length ? 
    hasil.map(g => `
      <div class="bg-white rounded-xl shadow hover:shadow-md transition p-5 border-l-4 border-green-500">
        <div class="flex items-start">
          <div class="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
            <i class="fa fa-user text-blue-600"></i>
          </div>
          <div class="ml-4">
            <h3 class="font-bold text-lg text-gray-800">${g.nama}</h3>
            <p class="text-gray-600">${g.sekolah}</p>
            <p class="text-sm text-gray-500"><i class="fa fa-book mr-1"></i>${g.mapel}</p>
            <div class="mt-2 flex flex-wrap gap-1">
              ${g.sertifikat.map(s => `<span class="px-2 py-1 bg-green-100 text-green-800 rounded text-xs">${s.status}</span>`).join('')}
            </div>
            <p class="mt-2 text-sm">
              <i class="fa fa-certificate mr-1 text-amber-500"></i> ${g.sertifikat.length} sertifikat <span class="text-xs text-green-600">(terverifikasi)</span>
            </p>
          </div>
        </div>
      </div>
    `).join('') :
    `<div class="col-span-3 text-center py-10">
      <i class="fa fa-check-circle text-gray-400 text-4xl mb-3"></i>
      <p class="text-gray-500">Tidak ada guru terverifikasi ditemukan.</p>
    </div>`;
}