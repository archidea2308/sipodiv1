// assets/js/pdf-generator.js
// Hanya aktif jika jspdf dimuat

function generatePDF() {
  if (typeof window.jsPDF === 'undefined' && typeof window.jspdf === 'undefined') {
    alert('❌ jsPDF belum dimuat.\nUnduh file `lib/jspdf.umd.js` dari:\nhttps://unpkg.com/jspdf@2.5.1/dist/jspdf.umd.js');
    return;
  }

  const { jsPDF } = window.jspdf || window;
  try {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.width;

    let y = 20;
    doc.setFontSize(20);
    doc.setTextColor(30, 64, 175);
    doc.text('PORTOFOLIO KOMPETENSI', pageWidth / 2, y, { align: 'center' });
    y += 10;

    const user = JSON.parse(localStorage.getItem('currentUser'));
    const guru = getGuruByEmail(user.email);
    if (!guru) throw new Error('Guru tidak ditemukan');

    const nama = `${guru.nama}${guru.gelar ? ', ' + guru.gelar : ''}`;
    doc.setFontSize(16);
    doc.setTextColor(0, 0, 0);
    doc.text(nama, 20, y);
    y += 8;
    doc.setFontSize(12);
    doc.text(`${guru.sekolah} • ${guru.mapel}`, 20, y);
    y += 10;

    // Data diri
    doc.setFont('helvetica', 'bold');
    doc.text('Data Diri', 20, y);
    y += 7;
    doc.setFont('helvetica', 'normal');
    const fields = [
      `NIP: ${guru.nip}`,
      `Email: ${guru.email}`,
      `No. HP: ${guru.noHp || '-'}`,
      `Alamat: ${guru.alamat || '-'}`
    ];
    fields.forEach(f => {
      if (y > 270) { doc.addPage(); y = 20; }
      doc.text(f, 25, y);
      y += 6;
    });
    y += 5;

    // Sertifikat terverifikasi
    const sert = guru.sertifikat.filter(s => s.status === 'Terverifikasi');
    doc.setFont('helvetica', 'bold');
    doc.text(`Sertifikat Terverifikasi (${sert.length})`, 20, y);
    y += 7;
    doc.setFont('helvetica', 'normal');

    if (sert.length === 0) {
      doc.setTextColor(100, 100, 100);
      doc.text('Belum ada sertifikat yang terverifikasi.', 25, y);
    } else {
      sert.forEach((s, i) => {
        if (y > 270) { doc.addPage(); y = 20; }
        doc.text(`${i+1}. ${s.nama}`, 25, y);
        y += 5;
        doc.setFontSize(10);
        doc.setTextColor(100, 100, 100);
        doc.text(`${s.tahun} • ${s.file}`, 30, y);
        y += 7;
        doc.setFontSize(12);
        doc.setTextColor(0, 0, 0);
      });
    }

    doc.save(`Portofolio_${guru.nama.replace(/\s+/g, '_')}.pdf`);
  } catch (e) {
    alert(`❌ Gagal generate PDF:\n${e.message}`);
  }
}