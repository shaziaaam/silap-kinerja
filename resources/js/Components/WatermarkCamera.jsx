import React, { useRef, useState, useEffect } from 'react';
import { Camera, RefreshCw, Upload, CheckCircle, Zap, AlertTriangle, Image as ImageIcon } from 'lucide-react';

const DEFAULT_GEOTAG = {
    peta_aktif: true,
    tile_url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    zoom: 16,
    atribusi: '© OpenStreetMap',
    alamat_aktif: true,
    alamat_url: 'https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=18&accept-language=id&lat={lat}&lon={lng}',
};

/**
 * Alasan lokasi tidak didapat, dari kode galat Geolocation (1 ditolak, 2 tidak tersedia, 3 waktu habis).
 * Dipakai untuk tulisan di foto agar penyelia tahu penyebab sebenarnya.
 */
function teksAlasanGps(alasan) {
    switch (alasan) {
        case 1: return 'Izin lokasi ditolak untuk situs ini';
        case 2: return 'Layanan lokasi perangkat mati atau tidak tersedia';
        case 3: return 'Sinyal GPS belum didapat (waktu habis)';
        case 'tidak_didukung': return 'Browser tidak mendukung lokasi';
        default: return 'Lokasi tidak bisa dibaca dari perangkat';
    }
}

/**
 * Fetch the slippy-map tiles covering a square around (lat, lng) and compose them
 * into an off-screen canvas. Returns null when tiles are unreachable so capture is
 * never blocked by the network.
 */
async function buatThumbnailPeta({ lat, lng, zoom, tileUrl, size = 256, timeoutMs = 4000 }) {
    const TILE = 256;
    const n = Math.pow(2, zoom);
    const latRad = (lat * Math.PI) / 180;
    const px = ((lng + 180) / 360) * n * TILE;
    const py = ((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * n * TILE;

    const left = px - size / 2;
    const top = py - size / 2;
    const x0 = Math.floor(left / TILE);
    const x1 = Math.floor((left + size - 1) / TILE);
    const y0 = Math.floor(top / TILE);
    const y1 = Math.floor((top + size - 1) / TILE);

    const muat = (url) => new Promise((resolve) => {
        const img = new Image();
        const timer = setTimeout(() => resolve(null), timeoutMs);
        img.crossOrigin = 'anonymous';
        img.onload = () => { clearTimeout(timer); resolve(img); };
        img.onerror = () => { clearTimeout(timer); resolve(null); };
        img.src = url;
    });

    const permintaan = [];
    for (let tx = x0; tx <= x1; tx++) {
        for (let ty = y0; ty <= y1; ty++) {
            const url = tileUrl
                .replace('{z}', zoom)
                .replace('{x}', ((tx % n) + n) % n)
                .replace('{y}', ty);
            permintaan.push(muat(url).then(img => ({ img, tx, ty })));
        }
    }

    const hasil = await Promise.all(permintaan);
    if (!hasil.some(t => t.img)) return null;

    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#e5e7eb';
    ctx.fillRect(0, 0, size, size);

    hasil.forEach(({ img, tx, ty }) => {
        if (img) ctx.drawImage(img, tx * TILE - left, ty * TILE - top, TILE, TILE);
    });

    // Marker at the exact position, which is the centre of the crop.
    const c = size / 2;
    ctx.beginPath();
    ctx.arc(c, c, 7, 0, Math.PI * 2);
    ctx.fillStyle = '#dc2626';
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#ffffff';
    ctx.stroke();

    return canvas;
}

/**
 * Reverse-geocode coordinates into a place name ("Semarang, Jawa Tengah, Indonesia")
 * and a full address, like common geotag cameras. Returns null when offline.
 */
async function cariAlamat({ lat, lng, url, timeoutMs = 5000 }) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
        const res = await fetch(url.replace('{lat}', lat.toFixed(6)).replace('{lng}', lng.toFixed(6)), { signal: ctrl.signal });
        if (!res.ok) return null;
        const data = await res.json();
        const a = data.address || {};
        const kota = a.city || a.town || a.municipality || a.county || a.village || a.suburb;
        const judul = [kota, a.state, a.country].filter(Boolean).join(', ');
        // Street-level address only, without shop or building names
        const lengkap = [a.road, a.village || a.suburb || a.neighbourhood, a.city_district, kota, a.state, a.postcode, a.country]
            .filter((v, i, arr) => v && arr.indexOf(v) === i)
            .join(', ');
        return judul ? { judul, lengkap } : null;
    } catch {
        return null;
    } finally {
        clearTimeout(timer);
    }
}

/**
 * Google Plus Code (Open Location Code), 10 digits (~14 m), e.g. "6P5G2CJ4+QQ".
 * Computed offline; integer maths in 1/8000-degree units avoids float drift.
 */
function plusCode(lat, lng) {
    const A = '23456789CFGHJMPQRVWX';
    let la = Math.floor((Math.min(Math.max(lat, -90), 90 - 1e-9) + 90) * 8000);
    let lo = Math.floor((((lng + 180) % 360 + 360) % 360) * 8000);
    let code = '';
    for (const div of [160000, 8000, 400, 20, 1]) {
        const dLa = Math.floor(la / div);
        const dLo = Math.floor(lo / div);
        la -= dLa * div;
        lo -= dLo * div;
        code += A[dLa] + A[dLo];
        if (code.length === 8) code += '+';
    }
    return code;
}

/** Split text into at most `maxLines` lines that fit `maxWidth`, ellipsizing the last. */
function bungkusTeks(ctx, teks, maxWidth, maxLines) {
    if (ctx.measureText(teks).width <= maxWidth) return [teks];
    const kata = teks.split(/\s+/);
    const baris = [];
    let cur = '';
    let terpotong = false;
    for (const k of kata) {
        const coba = cur ? `${cur} ${k}` : k;
        if (ctx.measureText(coba).width <= maxWidth || !cur) {
            cur = coba;
        } else {
            baris.push(cur);
            cur = k;
            if (baris.length === maxLines) { terpotong = true; break; }
        }
    }
    if (!terpotong && cur) baris.push(cur);
    if (terpotong || ctx.measureText(baris[baris.length - 1]).width > maxWidth) {
        let akhir = baris[maxLines - 1];
        while (akhir && ctx.measureText(`${akhir}…`).width > maxWidth) akhir = akhir.slice(0, -1);
        baris[maxLines - 1] = `${akhir}…`;
    }
    return baris;
}

export default function WatermarkCamera({ onCapture, geotag }) {
    const konfGeotag = { ...DEFAULT_GEOTAG, ...(geotag || {}) };
    const atribusiPeta = konfGeotag.atribusi;
    const mapCanvasRef = useRef(null);
    const videoRef = useRef(null);
    const canvasRef = useRef(null);
    const [isCameraActive, setIsCameraActive] = useState(false);
    const [capturedImage, setCapturedImage] = useState(null);
    const [currentTime, setCurrentTime] = useState({ utc: '', wib: '' });
    
    // Device position (null until the GPS answers; never a made-up fallback) and its address
    const [geoCoords, setGeoCoords] = useState(null);
    const [alamat, setAlamat] = useState(null);
    
    // Emergency Mode for slow internet / camera permission failure
    const [showEmergencyUpload, setShowEmergencyUpload] = useState(false);
    const [memprosesGaleri, setMemprosesGaleri] = useState(false);

    // Pesan kendala yang tampil di halaman (bukan alert) agar jelas penyebab dan cara memperbaikinya.
    const [galatKamera, setGalatKamera] = useState(null);
    const [galatGps, setGalatGps] = useState(null);
    const [kodeGps, setKodeGps] = useState(null);

    // Follow the device position while the form is open, so a capture is stamped instantly.
    useEffect(() => {
        if (!navigator.geolocation) return undefined;
        const id = navigator.geolocation.watchPosition(
            (pos) => {
                setGalatGps(null);
                setKodeGps(null);
                setGeoCoords({
                    lat: pos.coords.latitude,
                    lng: pos.coords.longitude,
                    alt: pos.coords.altitude != null ? Math.round(pos.coords.altitude) : null,
                    accuracy: pos.coords.accuracy ?? null,
                });
            },
            (err) => { setKodeGps(err.code); setGalatGps(
                err.code === 1
                    ? 'Izin lokasi ditolak, sehingga foto akan bertuliskan "Lokasi GPS tidak tersedia". Izinkan lokasi untuk situs ini (ikon gembok di kolom alamat browser) lalu muat ulang halaman.'
                    : 'Sinyal GPS belum didapat. Pindah ke tempat terbuka atau aktifkan GPS perangkat; pencarian lokasi terus dicoba.'
            ); },
            { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 },
        );
        return () => navigator.geolocation.clearWatch(id);
    }, []);

    // Address for the current position; ~10 m rounding avoids a lookup on every GPS tick.
    const latKunci = geoCoords ? geoCoords.lat.toFixed(4) : null;
    const lngKunci = geoCoords ? geoCoords.lng.toFixed(4) : null;
    useEffect(() => {
        if (!geoCoords || !konfGeotag.alamat_aktif) return undefined;
        let dibatalkan = false;
        cariAlamat({ lat: geoCoords.lat, lng: geoCoords.lng, url: konfGeotag.alamat_url })
            // Tag the result with the position it belongs to (see kunciPosisi below).
            .then((hasil) => { if (!dibatalkan) setAlamat(hasil ? { ...hasil, kunci: `${latKunci},${lngKunci}` } : null); });
        return () => { dibatalkan = true; };
    }, [latKunci, lngKunci, konfGeotag.alamat_aktif, konfGeotag.alamat_url]);

    // Live clock update for watermark preview
    useEffect(() => {
        const updateClock = () => {
            const now = new Date();
            const utcStr = now.toISOString().replace('T', ' ').substring(0, 19) + ' UTC';
            const wibStr = now.toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' }) + ' WIB';
            setCurrentTime({ utc: utcStr, wib: wibStr });
        };
        updateClock();
        const interval = setInterval(updateClock, 1000);
        return () => clearInterval(interval);
    }, []);

    // Prefetch the map thumbnail whenever coordinates change, so capture stays instant.
    useEffect(() => {
        let dibatalkan = false;
        if (!konfGeotag.peta_aktif || !geoCoords) {
            mapCanvasRef.current = null;
            return;
        }
        buatThumbnailPeta({
            lat: geoCoords.lat,
            lng: geoCoords.lng,
            zoom: konfGeotag.zoom,
            tileUrl: konfGeotag.tile_url,
        }).then((canvas) => {
            if (!dibatalkan) mapCanvasRef.current = canvas ? Object.assign(canvas, { kunci: `${latKunci},${lngKunci}` }) : null;
        });
        return () => { dibatalkan = true; };
    }, [latKunci, lngKunci, konfGeotag.peta_aktif, konfGeotag.zoom, konfGeotag.tile_url]);

    const startCamera = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: { width: 1280, height: 720, facingMode: 'environment' }
            });
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
                setIsCameraActive(true);
                setGalatKamera(null);
            }
        } catch (err) {
            // If browser live camera fails, auto-activate emergency fallback
            setShowEmergencyUpload(true);
            const sebab = err?.name === 'NotAllowedError'
                ? 'Izin kamera ditolak. Izinkan kamera untuk situs ini (ikon gembok di kolom alamat browser) lalu coba lagi.'
                : err?.name === 'NotFoundError'
                    ? 'Kamera tidak ditemukan di perangkat ini.'
                    : 'Kamera tidak bisa dibuka (mungkin sedang dipakai aplikasi lain).';
            setGalatKamera(`${sebab} Anda dapat memakai Mode Upload Darurat di bawah.`);
        }
    };

    const stopCamera = () => {
        if (videoRef.current && videoRef.current.srcObject) {
            const stream = videoRef.current.srcObject;
            stream.getTracks().forEach(track => track.stop());
            setIsCameraActive(false);
        }
    };

    // `lokasiUnggah` is set for gallery uploads: { coords, peta, alamat } taken at upload time.
    // Live captures use the position fetched when the page opened.
    const drawWatermarkAndCapture = (sourceImageElement, sumber = 'kamera', lokasiUnggah = null) => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        let width = sourceImageElement.videoWidth || sourceImageElement.width || 1280;
        let height = sourceImageElement.videoHeight || sourceImageElement.height || 720;

        // Auto Compression: cap the long edge so payloads stay sane while keeping
        // enough detail for the evidence photo to be readable in the SKP appendix.
        const MAX_WIDTH = 2560;
        if (width > MAX_WIDTH) {
            height = Math.round((height * MAX_WIDTH) / width);
            width = MAX_WIDTH;
        }

        canvas.width = width;
        canvas.height = height;

        // Draw original video frame or uploaded photo
        ctx.drawImage(sourceImageElement, 0, 0, width, height);

        // Geotag panel in the common "GPS map camera" style: map on the left; place,
        // address, coordinates and time on the right.
        const galeri = sumber === 'galeri';
        const koordinat = galeri ? lokasiUnggah?.coords : geoCoords;
        // After moving, the new address and map take a moment to load; never stamp the
        // previous place's address or map next to the new coordinates.
        const kunciPosisi = koordinat ? `${koordinat.lat.toFixed(4)},${koordinat.lng.toFixed(4)}` : null;
        const peta = galeri ? lokasiUnggah?.peta : (mapCanvasRef.current?.kunci === kunciPosisi ? mapCanvasRef.current : null);
        const tempat = galeri ? lokasiUnggah?.alamat : (alamat?.kunci === kunciPosisi ? alamat : null);

        const now = new Date();
        const tz = 'Asia/Jakarta';
        const tanggal = now.toLocaleDateString('id-ID', { timeZone: tz, day: '2-digit', month: '2-digit', year: '2-digit' });
        const jam = now.toLocaleTimeString('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', hour12: false });

        const judul = koordinat
            ? (tempat?.judul || 'Lokasi GPS')
            : (galeri ? 'Lokasi unggah tidak tersedia' : 'Lokasi GPS tidak tersedia');
        const baris = [];
        if (koordinat && tempat?.lengkap) baris.push({ teks: tempat.lengkap, bungkus: 2 });
        if (koordinat) {
            baris.push({ teks: `Lat ${koordinat.lat.toFixed(6)}°` });
            baris.push({ teks: `Long ${koordinat.lng.toFixed(6)}°` });
            baris.push({ teks: `Plus Code : ${plusCode(koordinat.lat, koordinat.lng)}` });
        } else {
            baris.push({ teks: teksAlasanGps(galeri ? lokasiUnggah?.alasan : (navigator.geolocation ? kodeGps : 'tidak_didukung')) });
        }
        baris.push({ teks: `${tanggal} ${jam} GMT +07:00` });
        // A gallery photo is stamped with the upload place and time, not the capture.
        if (galeri) baris.push({ teks: 'Foto dari galeri · lokasi & waktu saat diunggah', warna: '#fbbf24', tebal: true });

        // Compact panel (about a fifth of the photo height) so it never hides the subject.
        const m = Math.max(8, Math.round(width * 0.014));
        const pad = Math.max(6, Math.round(width * 0.008));
        const fJudul = Math.max(12, Math.round(width * 0.019));
        const fIsi = Math.max(9, Math.round(width * 0.0115));
        const sans = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
        const lh = Math.round(fIsi * 1.35);

        // Measure the text block first so the box fits it.
        const lebarBox = width - m * 2;
        const sisiPeta = peta ? Math.round(Math.min(height * 0.17, lebarBox * 0.16)) : 0;
        const xTeks = m + pad + (peta ? sisiPeta + pad : 0);
        const lebarTeks = width - m - pad - xTeks;
        ctx.font = `${fIsi}px ${sans}`;
        const barisJadi = baris.flatMap((b) => bungkusTeks(ctx, b.teks, lebarTeks, b.bungkus || 1).map((t) => ({ ...b, teks: t })));
        const tinggiTeks = Math.round(fJudul * 1.5) + barisJadi.length * lh;
        const tinggiBox = Math.max(sisiPeta, tinggiTeks) + pad * 2;
        const yBox = height - m - tinggiBox;

        const kotak = (x, y, w, h, r) => {
            ctx.beginPath();
            ctx.moveTo(x + r, y);
            ctx.arcTo(x + w, y, x + w, y + h, r);
            ctx.arcTo(x + w, y + h, x, y + h, r);
            ctx.arcTo(x, y + h, x, y, r);
            ctx.arcTo(x, y, x + w, y, r);
            ctx.closePath();
        };
        ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
        kotak(m, yBox, lebarBox, tinggiBox, Math.round(pad * 1.2));
        ctx.fill();

        if (peta) {
            const yPeta = yBox + (tinggiBox - sisiPeta) / 2;
            ctx.save();
            kotak(m + pad, yPeta, sisiPeta, sisiPeta, Math.round(pad * 0.8));
            ctx.clip();
            ctx.drawImage(peta, m + pad, yPeta, sisiPeta, sisiPeta);
            if (atribusiPeta) {
                const fAtr = Math.max(8, Math.round(sisiPeta * 0.07));
                ctx.font = `${fAtr}px ${sans}`;
                ctx.fillStyle = 'rgba(255,255,255,0.75)';
                ctx.fillRect(m + pad, yPeta + sisiPeta - fAtr - 4, ctx.measureText(atribusiPeta).width + 8, fAtr + 4);
                ctx.fillStyle = '#334155';
                ctx.fillText(atribusiPeta, m + pad + 4, yPeta + sisiPeta - 4);
            }
            ctx.restore();
        }

        let y = yBox + pad + fJudul;
        ctx.fillStyle = '#ffffff';
        ctx.font = `bold ${fJudul}px ${sans}`;
        ctx.fillText(bungkusTeks(ctx, judul, lebarTeks, 1)[0], xTeks, y);
        y += Math.round(fJudul * 0.5);

        barisJadi.forEach((b) => {
            y += lh;
            ctx.font = `${b.tebal ? 'bold ' : ''}${fIsi}px ${sans}`;
            ctx.fillStyle = b.warna || 'rgba(255,255,255,0.92)';
            ctx.fillText(b.teks, xTeks, y);
        });

        // Compress WebP output with quality = 0.80
        const compressedDataUrl = canvas.toDataURL('image/webp', 0.80);
        setCapturedImage(compressedDataUrl);
        onCapture(compressedDataUrl, sumber);
        stopCamera();
    };

    const capturePhoto = () => {
        if (videoRef.current) {
            drawWatermarkAndCapture(videoRef.current, 'kamera');
        }
    };

    // Position at the moment of a gallery upload (null when unavailable). The live watch started
    // when the form opened is reused when it already has a fix: asking the device for a brand
    // new high-accuracy fix with maximumAge 0 often exceeds its timeout on the first try
    // (GPS/Wi-Fi cold start), which stamped the first gallery photo with no location.
    const ambilLokasiSekarang = () => new Promise((resolve) => {
        if (geoCoords) return resolve({ coords: { ...geoCoords, isDynamic: true }, alasan: null });
        if (!navigator.geolocation) return resolve({ coords: null, alasan: 'tidak_didukung' });

        const ubah = (pos) => ({
            coords: {
                lat: pos.coords.latitude,
                lng: pos.coords.longitude,
                alt: pos.coords.altitude != null ? Math.round(pos.coords.altitude) : null,
                accuracy: pos.coords.accuracy ?? null,
                isDynamic: true,
            },
            alasan: null,
        });
        navigator.geolocation.getCurrentPosition(
            (pos) => resolve(ubah(pos)),
            (galat1) => {
                // Izin ditolak: tidak ada gunanya mencoba lagi.
                if (galat1.code === 1) return resolve({ coords: null, alasan: 1 });
                // Fix presisi belum jadi: coba sekali lagi lewat jaringan/Wi-Fi.
                navigator.geolocation.getCurrentPosition(
                    (pos) => resolve(ubah(pos)),
                    (galat2) => resolve({ coords: null, alasan: galat2.code }),
                    { enableHighAccuracy: false, timeout: 25000, maximumAge: 60000 },
                );
            },
            { enableHighAccuracy: true, timeout: 35000, maximumAge: 30000 },
        );
    });

    const handleFileUpload = async (e) => {
        const file = e.target.files[0];
        e.target.value = '';
        if (!file) return;

        setMemprosesGaleri(true);
        const { coords, alasan } = await ambilLokasiSekarang();
        const [peta, alamatUnggah] = coords
            ? await Promise.all([
                konfGeotag.peta_aktif
                    ? buatThumbnailPeta({ lat: coords.lat, lng: coords.lng, zoom: konfGeotag.zoom, tileUrl: konfGeotag.tile_url })
                    : null,
                konfGeotag.alamat_aktif ? cariAlamat({ lat: coords.lat, lng: coords.lng, url: konfGeotag.alamat_url }) : null,
            ])
            : [null, null];
        const lokasiUnggah = { coords, peta, alamat: alamatUnggah, alasan };

        const img = new Image();
        img.onload = () => {
            drawWatermarkAndCapture(img, 'galeri', lokasiUnggah);
            setMemprosesGaleri(false);
            URL.revokeObjectURL(img.src);
        };
        img.onerror = () => setMemprosesGaleri(false);
        img.src = URL.createObjectURL(file);
    };

    const resetPhoto = () => {
        setCapturedImage(null);
        onCapture(null, null);
    };

    return (
        <div className="space-y-4">
            {/* Hidden Canvas for Watermark & Compression */}
            <canvas ref={canvasRef} className="hidden" />

            {!capturedImage ? (
                <div className="space-y-4">
                    {galatKamera && (
                        <div role="alert" className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs font-medium text-rose-800">
                            <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-px" />
                            <span className="flex-1 leading-relaxed">{galatKamera}</span>
                        </div>
                    )}
                    {galatGps && (
                        <div role="status" className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs font-medium text-amber-800">
                            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-px" />
                            <span className="flex-1 leading-relaxed">{galatGps}</span>
                        </div>
                    )}
                    {isCameraActive ? (
                        <div className="relative rounded-xl overflow-hidden bg-slate-950 border border-slate-200">
                            <video ref={videoRef} autoPlay playsInline className="w-full h-72 sm:h-80 object-cover" />
                            {/* Geotag status indicator at top */}
                            <div className="absolute top-2.5 left-2.5 right-2.5 sm:right-auto bg-slate-900/85 backdrop-blur-md text-[11px] sm:text-xs px-3 py-1.5 rounded-xl text-white border border-white/20 font-medium shadow-sm max-w-full sm:max-w-md truncate">
                                📍 {geoCoords ? (alamat?.judul || `${geoCoords.lat.toFixed(5)}, ${geoCoords.lng.toFixed(5)}`) : 'Mencari lokasi GPS...'} · {currentTime.wib}
                            </div>
                            {/* Controls at bottom */}
                            <div className="absolute bottom-3 inset-x-3 sm:inset-x-auto sm:right-3 flex items-center justify-center sm:justify-end gap-2">
                                <button
                                    type="button"
                                    onClick={capturePhoto}
                                    className="w-full sm:w-auto bg-sky-600 hover:bg-sky-700 active:scale-95 text-white font-bold px-5 py-2.5 rounded-xl text-xs sm:text-sm transition shadow-md shadow-sky-950/40 flex items-center justify-center space-x-2"
                                >
                                    <Camera className="w-4 h-4" />
                                    <span>Ambil Foto Realtime</span>
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className="border-2 border-dashed border-sky-200 rounded-xl p-5 sm:p-8 text-center bg-white shadow-sm shadow-sky-100/50">
                            <div className="w-12 h-12 bg-sky-50 text-sky-600 rounded-2xl flex items-center justify-center mx-auto mb-3 border border-sky-100">
                                <Camera className="w-6 h-6" />
                            </div>
                            <p className="text-sm text-slate-900 font-bold mb-1">
                                Ambil Foto Bukti Pengamatan Secara Live
                            </p>
                            <p className="text-xs text-slate-600 max-w-md mx-auto mb-5 leading-relaxed">
                                Ambil foto bukti langsung di lokasi. Foto otomatis dikompresi dan diberi geotag: peta, alamat, koordinat GPS, dan waktu.
                            </p>
                            <div className="flex justify-center">
                                <button
                                    type="button"
                                    onClick={startCamera}
                                    className="w-full sm:w-auto justify-center bg-sky-600 hover:bg-sky-700 text-white px-5 py-2.5 rounded-xl text-xs font-bold transition flex items-center space-x-2 shadow-sm shadow-sky-600/30"
                                >
                                    <Camera className="w-4 h-4" />
                                    <span>Buka Kamera Web Live</span>
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Mode Darurat (Instant Access without waiting) */}
                    <div className="pt-2 border-t border-sky-100">
                        {showEmergencyUpload ? (
                            <div className="bg-amber-50/80 border border-amber-200 rounded-xl p-4 text-xs space-y-3">
                                <div className="flex items-center space-x-2 text-amber-900 font-bold">
                                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                                    <span>Mode Upload Darurat (Kendala Jaringan / Perangkat)</span>
                                </div>
                                <p className="text-amber-800 leading-relaxed">
                                    Hanya untuk keadaan darurat (kamera tidak bisa dipakai atau sinyal buruk). Foto galeri diberi geotag
                                    <strong> lokasi dan waktu saat diunggah</strong>, bukan saat dipotret, dan ditandai "foto dari galeri" untuk penyelia.
                                    Izinkan akses lokasi agar koordinat tercatat.
                                </p>
                                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3">
                                    <label className="cursor-pointer inline-flex items-center justify-center space-x-2 bg-amber-600 hover:bg-amber-700 text-white font-bold px-4 py-2.5 sm:py-2 rounded-xl transition shadow-xs">
                                        <ImageIcon className="w-4 h-4" />
                                        <span>{memprosesGaleri ? 'Mengambil lokasi, mohon tunggu (bisa sampai 1 menit)...' : 'Pilih Foto dari Galeri'}</span>
                                        <input
                                            type="file"
                                            accept="image/png, image/jpeg, image/jpg, image/webp"
                                            onChange={handleFileUpload}
                                            disabled={memprosesGaleri}
                                            className="hidden"
                                        />
                                    </label>
                                    <button
                                        type="button"
                                        onClick={() => setShowEmergencyUpload(false)}
                                        className="text-slate-500 hover:text-slate-800 font-semibold text-xs py-2 text-center"
                                    >
                                        Batal
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-sky-100">
                                <div className="flex items-center space-x-2">
                                    <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
                                    <span>Ada kendala sinyal atau kamera web? Anda bisa beralih ke Mode Upload Darurat kapan saja.</span>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setShowEmergencyUpload(true)}
                                    className="text-amber-700 hover:text-amber-900 font-bold underline shrink-0 text-[11px]"
                                >
                                    Mode Upload Galeri / Darurat
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            ) : (
                <div className="space-y-3">
                    <div className="relative rounded-xl overflow-hidden border border-sky-200 shadow-sm bg-slate-950">
                        <img src={capturedImage} alt="Captured Watermarked" className="w-full max-h-80 sm:max-h-96 object-contain" />
                        <div className="absolute top-3 left-3 right-3 sm:right-auto bg-sky-600/90 backdrop-blur-xs text-white text-xs px-3 py-1.5 rounded-full border border-sky-400 flex items-center space-x-1.5 shadow-xs truncate">
                            <CheckCircle className="w-3.5 h-3.5 text-white shrink-0" />
                            <span className="font-bold truncate">Foto Ber-Watermark &amp; Terkompresi Siap Kirim</span>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={resetPhoto}
                        className="w-full sm:w-auto justify-center bg-white hover:bg-sky-50 text-slate-800 border border-sky-200 px-4 py-2.5 sm:py-2 rounded-xl text-xs font-bold transition flex items-center space-x-2 shadow-2xs"
                    >
                        <RefreshCw className="w-3.5 h-3.5 text-sky-600" />
                        <span>Foto Ulang / Ganti Gambar</span>
                    </button>
                </div>
            )}
        </div>
    );
}
