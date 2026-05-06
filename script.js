// SmartDigital Logic
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');
    const display = document.getElementById('displayData');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Mengambil nilai input
        const namaValue = document.getElementById('nama').value;
        const emailValue = document.getElementById('email').value;

        // Menampilkan data ke elemen hasil
        display.innerHTML = `
            <div class="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-600 animate-fade-in">
                <h4 class="text-xs uppercase font-bold text-gray-400 mb-2">Data Pendaftar Terbaru:</h4>
                <p class="text-lg"><strong>Nama:</strong> ${namaValue}</p>
                <p class="text-lg"><strong>Email:</strong> ${emailValue}</p>
                <p class="text-green-600 text-sm mt-3 font-semibold">
                    <i class="fas fa-check-circle"></i> Berhasil dikirim secara lokal.
                </p>
            </div>
        `;

        // Reset form setelah kirim
        form.reset();
    });
});
