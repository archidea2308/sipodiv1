let GURU_DATA = JSON.parse(localStorage.getItem('guruData')) || [];

if (GURU_DATA.length === 0) {
  GURU_DATA = [
    {
      id: 'g-001',
      nip: '198501012010011001',
      nama: 'Budi Santoso',
      email: 'budi@smkn1.sch.id',
      sekolah: 'SMKN 1 Kota X',
      mapel: 'RPL',
      statusProfil: 'Terverifikasi',
      sertifikat: [
        { id: 's-001', nama: 'AWS Academy', tahun: '2023', file: 'aws.pdf', status: 'Terverifikasi' },
        { id: 's-002', nama: 'Diklat Kurikulum Merdeka', tahun: '2024', file: 'kurikulum.pdf', status: 'Menunggu' }
      ]
    }
  ];
}

function saveGuruData() {
  localStorage.setItem('guruData', JSON.stringify(GURU_DATA));
}

function getGuruByEmail(email) {
  return GURU_DATA.find(g => g.email === email);
}