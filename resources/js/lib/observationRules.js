// Rumus "dihitung app" dan pemeriksaan fisika untuk form observasi.
// Cermin dari App\Services\ObservationRules (server tetap penentu akhir);
// daftar aturan dikirim dari config/skp.php lewat props `aturanFisika`.

const angka = (v) => {
    if (v === null || v === undefined || v === '') return null;
    const n = Number(v);
    return Number.isFinite(n) ? n : null;
};

const format1 = (v, decimals = 1) => {
    const factor = Math.pow(10, decimals);
    const s = (Math.round(v * factor) / factor).toFixed(decimals);
    return s === '-0.0' || s === '-0' ? (decimals > 0 ? '0.0' : '0') : s;
};

// Nilai terpakai: AWS untuk parameter khusus AWS, selain itu manual.
export const nilaiTerpakai = (param, nilai) =>
    angka(param?.sumber === 'aws' ? nilai?.aws : nilai?.manual);

/**
 * Rumus psikrometrik (Tetens + Sprung) untuk menghitung Kelembapan Relatif (RH)
 * dari Suhu Bola Kering (TBK) dan Suhu Bola Basah (TBB).
 *
 * @param {number|null} tbk       Suhu Bola Kering (°C)
 * @param {number|null} tbb       Suhu Bola Basah (°C)
 * @param {number}      konstanta A×P: 0.8 untuk sangkar non-ventilasi (Stevenson),
 *                                0.671 untuk Assman (ventilasi paksa ≥2.5 m/s, A=0.000662, P≈1013 hPa)
 *                                Ref: WMO CIMO Guide (WMO-No. 8) Table 4.1; FAO Irrigation Paper No. 56
 */
export function hitungRh(tbk, tbb, konstanta = 0.8) {
    if (tbk === null || tbb === null || tbk === undefined || tbb === undefined || tbk === '' || tbb === '') return null;
    const k = Number(tbk);
    const b = Number(tbb);
    if (!Number.isFinite(k) || !Number.isFinite(b)) return null;
    if (b > k) return null; // TBB tidak boleh melebihi TBK
    if (k === b) return 100;
    const ewTbb = 6.1078 * Math.pow(10, (7.5 * b) / (237.3 + b));
    const ewTbk = 6.1078 * Math.pow(10, (7.5 * k) / (237.3 + k));
    const e = ewTbb - konstanta * (k - b);
    const rh = (e / ewTbk) * 100;
    return Math.max(0, Math.min(100, Math.round(rh)));
}

/**
 * RH khusus Psikrometer Assman (ventilasi paksa ≥2.5 m/s).
 * Konstanta A×P = 0.671 (A=0.000662, P≈1013 hPa).
 * Ref: WMO CIMO Guide (WMO-No. 8) Table 4.1; FAO No. 56 Annex 2.
 */
export function hitungRhAssman(tbk, tbb) {
    return hitungRh(tbk, tbb, 0.671);
}

/**
 * Hitung ulang field dihitung app. `values` keyed by parameter id.
 *   RH Psikrometer Sangkar & Assman (Tetens + Sprung)
 *   Selisih Tinggi Air = Sebelum − Dibaca
 *   T Rata Air = (T Air Maks + T Air Min) / 2
 *   Penguapan Open Pan = Selisih + CH Diukur
 *   Selisih Gunn-Bellani = Pembacaan I - Pembacaan II
 *   Intensitas Gunn-Bellani = Selisih × koefisien (20.8 kal/cm²)
 *   Penguapan Piche = Sekarang − Sebelum
 */
export function hitungUlang(values, byKode, koefDefault = 20.8) {
    const next = { ...values };
    const m = (kode) => {
        const v = angka(byKode[kode] ? next[byKode[kode].id]?.manual : null);
        // Special value BMKG (9999 = tidak diukur, 8888 = trace) tidak ikut dihitung
        return v === 9999 || v === 8888 ? null : v;
    };
    const set = (kode, hasil, decimals = 1) => {
        const p = byKode[kode];
        if (p) next[p.id] = { ...(next[p.id] || {}), manual: hasil === null ? '' : format1(hasil, decimals) };
    };

    // 1. Psikrometer Sangkar: RH
    const tbk = m('suhu_bola_kering');
    const tbb = m('suhu_bola_basah');
    const rhSangkar = hitungRh(tbk, tbb);
    set('rh_sangkar', rhSangkar, 0);

    // 2. Psikrometer Assman: RH — pakai konstanta Assman (ventilasi paksa, A×P = 0.671)
    // berbeda dari sangkar Stevenson non-ventilasi (A×P = 0.8).
    // Ref: WMO CIMO Guide (WMO-No. 8) Table 4.1
    [5, 10, 20, 50, 100, 150, 200].forEach((h) => {
        const atbk = m(`assman_tbk_${h}cm`);
        const atbb = m(`assman_tbb_${h}cm`);
        const arh = hitungRhAssman(atbk, atbb);
        set(`assman_rh_${h}cm`, arh, 0);
    });

    // 3. OP Penguapan
    const seb = m('tinggi_air_sebelum');
    const dib = m('tinggi_air_dibaca');
    const selisih = seb !== null && dib !== null ? seb - dib : null;
    set('selisih_tinggi_air', selisih);

    const tMaks = m('suhu_air_maks');
    const tMin = m('suhu_air_min');
    set('suhu_air_rata', tMaks !== null && tMin !== null ? (tMaks + tMin) / 2 : null);

    // Penguapan Open Pan = Selisih + CH Diukur.
    // Jika selisih negatif (air bertambah karena hujan) dan CH belum diisi, jangan set negatif.
    const ch = m('ch_diukur_openpan');
    if (selisih === null) {
        set('penguapan_openpan', null);
    } else if (selisih < 0 && ch === null) {
        set('penguapan_openpan', null);
    } else {
        set('penguapan_openpan', selisih + (ch ?? 0));
    }

    // 4. Gunn-Bellani
    // Intensitas = (Pembacaan I − Pembacaan II) × koefisien kalibrasi (default 20.8 kal/cm²).
    // Ref: Lampiran I Perka BMKG No. 4/2016; koefisien dapat diubah di Kelola Alat.
    // Catatan: 'gunn_bellani_skala' dan 'gunn_bellani_kemarin' tidak digunakan di stasiun ini;
    // perhitungan selalu dari selisih dua pembacaan tabung (baca_1 − baca_2).
    const gb1 = m('gunn_bellani_baca_1');
    const gb2 = m('gunn_bellani_baca_2');
    const gbSel = gb1 !== null && gb2 !== null ? gb1 - gb2 : null;
    set('gunn_bellani_selisih', gbSel);

    const koef = angka(byKode['gunn_bellani_intensitas']?.koefisien) || koefDefault;
    set('gunn_bellani_intensitas', gbSel !== null ? gbSel * koef : null);

    // 5. Piche
    const pSeb = m('piche_sebelum');
    const pSek = m('piche_sekarang');
    set('penguapan_piche', pSeb !== null && pSek !== null ? pSek - pSeb : null);

    return next;
}

const fmtBatas = (min, max, satuan) => {
    const u = satuan ? ` ${satuan}` : '';
    const f = (x) => String(Number(x));
    if (min !== null && min !== undefined && max !== null && max !== undefined) return `${f(min)}–${f(max)}${u}`;
    if (min !== null && min !== undefined) return `minimal ${f(min)}${u}`;
    return `maksimal ${f(max)}${u}`;
};

/**
 * Pelanggaran aturan fisika untuk parameter yang tampil. Nilai kosong dilewati.
 * @returns {{ pesan: string[], perParam: Record<number, string> }}
 */
export function periksa(values, params, aturan = {}) {
    const pesan = [];
    const perParam = {};
    const byKode = {};
    params.forEach((p) => { byKode[p.kode] = p; });
    const tambah = (param, teks) => {
        pesan.push(teks);
        if (param && !perParam[param.id]) perParam[param.id] = teks;
    };

    // 1. Batas wajar (manual: batas parameter; AWS: batas per kolom AWS)
    params.forEach((p) => {
        if (!['number', 'integer'].includes(p.tipe_input) || p.sifat === 'dihitung_app' || !p.is_active) return;
        ['manual', 'aws'].forEach((sumber) => {
            const raw = values[p.id]?.[sumber];
            if (raw === null || raw === undefined || raw === '') return;
            // Lewati special value BMKG (9999 = tidak diukur, 8888 = curah hujan tidak terukur / trace)
            if (raw === '9999' || raw === '8888' || Number(raw) === 9999 || Number(raw) === 8888) return;

            const v = angka(raw);
            const nama = p.label + (sumber === 'aws' ? ` (AWS ${p.kode_aws})` : '');
            if (v === null) return tambah(p, `${nama} harus berupa angka.`);
            if (p.tipe_input === 'integer' && sumber === 'manual' && !Number.isInteger(v)) {
                return tambah(p, `${nama} harus bilangan bulat.`);
            }
            const [min, max] = sumber === 'manual'
                ? [angka(p.batas_min), angka(p.batas_max)]
                : (aturan.batas_aws?.[p.kode_aws] ?? [null, null]);
            if ((min !== null && v < min) || (max !== null && v > max)) {
                tambah(p, `${nama} = ${raw} di luar batas wajar (${fmtBatas(min, max, p.satuan)}).`);
            }
        });
    });

    const nilai = (kode) => {
        const val = byKode[kode] ? nilaiTerpakai(byKode[kode], values[byKode[kode].id]) : null;
        if (val === 9999 || val === 8888) return null;
        return val;
    };

    // 2. TBB <= TBK, Min <= Maks
    (aturan.tidak_lebih_dari || []).forEach(([bawah, atas, teks]) => {
        const b = nilai(bawah);
        const a = nilai(atas);
        if (b !== null && a !== null && b > a) tambah(byKode[bawah], `${teks} (${b} > ${a})`);
    });

    // 3. Bacaan sekarang >= Sebelum (counter, Piche, Gunn-Bellani)
    Object.entries(aturan.sebelum || {}).forEach(([kodeSebelum, kodeSumber]) => {
        if ((aturan.sebelum_boleh_turun || []).includes(kodeSumber)) return;
        const seb = nilai(kodeSebelum);
        const sek = nilai(kodeSumber);
        if (seb !== null && sek !== null && sek < seb) {
            tambah(
                byKode[kodeSumber],
                `${byKode[kodeSumber]?.label || kodeSumber} (${sek}) lebih kecil dari ${byKode[kodeSebelum]?.label || kodeSebelum} (${seb}). `
                + 'Jika alat direset atau diisi ulang, tekan "Ubah" pada field Sebelum dan sesuaikan nilainya.',
            );
        }
    });

    // 4. Hasil hitung yang tidak mungkin negatif
    Object.entries(aturan.tidak_negatif || {}).forEach(([kode, teks]) => {
        const v = nilai(kode);
        if (v !== null && v < 0) tambah(byKode[kode], `${teks} (hasil ${v})`);
    });

    return { pesan, perParam };
}
