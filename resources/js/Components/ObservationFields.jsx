import React, { useMemo, useState } from 'react';
import { Edit3, HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { hitungUlang, periksa } from '../lib/observationRules';

/**
 * Parameter state, auto-calculation and physics checks shared by the create and edit pages.
 */
export function useObservationFields({ instruments = [], data, setData, aturanFisika = {} }) {
    const allParams = useMemo(() => {
        const list = [];
        instruments.forEach((inst) => inst.parameters?.forEach((p) => list.push(p)));
        return list.sort((a, b) => (a.kartu ?? 8) - (b.kartu ?? 8) || (a.urutan ?? 0) - (b.urutan ?? 0));
    }, [instruments]);

    const byKode = useMemo(() => {
        const map = {};
        allParams.forEach((p) => { map[p.kode] = p; });
        return map;
    }, [allParams]);

    const visibleParams = useMemo(
        () => allParams.filter((p) => p.is_active !== false),
        [allParams],
    );

    const handleValueChange = (paramId, type, val) => {
        setData((prev) => {
            const values = { ...prev.values, [paramId]: { ...(prev.values[paramId] || {}), [type]: val } };
            return { ...prev, values: hitungUlang(values, byKode, aturanFisika.gunn_bellani_koefisien_default) };
        });
    };

    const issues = useMemo(
        () => periksa(data.values, visibleParams, aturanFisika),
        [data.values, visibleParams, aturanFisika],
    );

    return { allParams, visibleParams, handleValueChange, issues };
}

const inputClass = 'w-full bg-white border border-sky-500/70 rounded-lg px-3 h-9 text-slate-900 text-xs text-center outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-200/50 transition font-medium';
const inputLeftClass = 'w-full bg-white border border-sky-500/70 rounded-lg px-3 h-9 text-slate-900 text-xs outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-200/50 transition font-medium';
const invalidClass = 'w-full bg-rose-50 border border-rose-500 rounded-lg px-3 h-9 text-rose-900 text-xs text-center outline-none focus:border-rose-600 focus:ring-2 focus:ring-rose-200/50 transition font-medium';
const calcClass = 'w-full bg-emerald-50 border border-emerald-500/60 rounded-lg px-3 h-9 text-emerald-950 text-xs text-center font-semibold outline-none cursor-default';
const sebelumClass = 'w-full bg-slate-200/80 border border-slate-400/70 rounded-lg px-3 h-9 text-slate-800 text-xs text-center font-semibold outline-none';
const awsClass = 'w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 h-7 text-slate-600 text-[11px] outline-none placeholder:text-slate-400';
const headerBoxClass = 'bg-sky-50 border border-slate-300 rounded-lg px-2 py-1.5 text-[11px] font-bold text-slate-800 text-center tracking-wider';

function GrossCheckHint({ p }) {
    if (!p) return null;
    const minText = p.batas_min !== null && p.batas_min !== undefined ? p.batas_min : '-';
    const maxText = p.batas_max !== null && p.batas_max !== undefined ? p.batas_max : '-';
    const specialValue = ['ch_diukur_openpan', 'curah_hujan_ombrometer'].includes(p.kode) ? '8888,9999' : '9999';
    const title = `Gross Check - Batas Bawah ${minText}, Batas Atas ${maxText}, Special Value ${specialValue}`;
    return (
        <span title={title} className="inline-flex items-center text-sky-500 cursor-help shrink-0">
            <HelpCircle className="w-3.5 h-3.5" />
        </span>
    );
}

export default function ObservationFields({ data, visibleParams, handleValueChange, issues, parameterOptions = {} }) {
    const [editableSebelum, setEditableSebelum] = useState({});
    const val = (p, type) => data.values?.[p?.id]?.[type] ?? '';

    const byKode = useMemo(() => {
        const map = {};
        visibleParams.forEach((p) => { map[p.kode] = p; });
        return map;
    }, [visibleParams]);

    const numberProps = (p) => ({
        type: 'number',
        step: p.tipe_input === 'integer' ? '1' : 'any',
        min: p.batas_min ?? undefined,
        max: p.batas_max ?? undefined,
    });

    const awsInput = (p) => (
        <input
            type="number"
            step="any"
            className={awsClass}
            value={val(p, 'aws')}
            onChange={(e) => handleValueChange(p.id, 'aws', e.target.value)}
            placeholder={`AWS (${p.kode_aws})`}
        />
    );

    const renderInput = (p, { align = 'center' } = {}) => {
        if (!p) return null;
        const salah = issues.perParam[p.id];
        const baseInput = align === 'left' ? inputLeftClass : inputClass;
        const cls = salah ? invalidClass : baseInput;

        if (!p.is_active) {
            return <input type="text" disabled value="9999" className={sebelumClass} />;
        }
        if (p.sifat === 'dihitung_nasional' || p.sifat === 'dihitung_app') {
            return (
                <div className="space-y-1">
                    <input
                        type="text"
                        readOnly
                        value={val(p, 'manual')}
                        placeholder="Otomatis"
                        className={salah ? invalidClass : calcClass}
                    />
                    {p.kode_aws && awsInput(p)}
                </div>
            );
        }
        if (p.sifat === 'sebelum') {
            const bisaUbah = editableSebelum[p.id];
            return (
                <div className="flex items-center space-x-1.5">
                    <input
                        {...numberProps(p)}
                        readOnly={!bisaUbah}
                        value={val(p, 'manual')}
                        onChange={(e) => handleValueChange(p.id, 'manual', e.target.value)}
                        placeholder="Sebelum"
                        className={bisaUbah ? cls : sebelumClass}
                    />
                    <button
                        type="button"
                        onClick={() => setEditableSebelum((prev) => ({ ...prev, [p.id]: !prev[p.id] }))}
                        title={bisaUbah ? 'Kunci nilai' : 'Ubah nilai sebelum'}
                        className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg transition shrink-0 cursor-pointer"
                    >
                        <Edit3 className="w-3.5 h-3.5" />
                    </button>
                </div>
            );
        }
        if (p.tipe_input === 'select') {
            return (
                <select className={inputLeftClass} value={val(p, 'manual')} onChange={(e) => handleValueChange(p.id, 'manual', e.target.value)}>
                    <option value="">-</option>
                    {(parameterOptions[p.kode] || []).map((opt) => (
                        <option key={opt.id} value={opt.nilai}>{opt.label}</option>
                    ))}
                </select>
            );
        }
        if (p.kode.startsWith('catatan_') || p.kode === 'keterangan_agm1b' || (p.tipe_input === 'text' && p.kode.includes('catatan'))) {
            return (
                <textarea
                    rows={2}
                    className="w-full bg-white border border-sky-500/70 rounded-lg p-2.5 text-slate-900 text-xs outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-200/50 transition font-medium resize-y"
                    value={val(p, 'manual')}
                    onChange={(e) => handleValueChange(p.id, 'manual', e.target.value)}
                />
            );
        }
        if (p.tipe_input === 'text') {
            return (
                <input
                    type="text"
                    className={inputLeftClass}
                    value={val(p, 'manual')}
                    onChange={(e) => handleValueChange(p.id, 'manual', e.target.value)}
                />
            );
        }
        if (p.sumber === 'aws') {
            return (
                <input
                    type="number"
                    step="any"
                    className={cls}
                    value={val(p, 'aws')}
                    onChange={(e) => handleValueChange(p.id, 'aws', e.target.value)}
                    placeholder={p.kode_aws || 'AWS'}
                />
            );
        }
        return (
            <div className="space-y-1">
                <input
                    {...numberProps(p)}
                    className={cls}
                    value={val(p, 'manual')}
                    onChange={(e) => handleValueChange(p.id, 'manual', e.target.value)}
                />
                {p.kode_aws && awsInput(p)}
            </div>
        );
    };

    const renderFieldError = (p) => {
        if (!p || !issues.perParam[p.id]) return null;
        return <p className="text-[10px] leading-snug text-rose-600 font-medium mt-0.5">{issues.perParam[p.id]}</p>;
    };

    // Render baris vertikal (label kiri, input kanan)
    const renderVerticalRows = (params) => (
        <div className="space-y-2.5">
            {params.map((p) => (
                <div key={p.id} className="grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 items-center">
                    <div className="sm:col-span-5 flex items-center space-x-1.5 text-xs font-medium text-slate-700">
                        <span>{p.label}</span>
                        <GrossCheckHint p={p} />
                    </div>
                    <div className="sm:col-span-7">
                        {renderInput(p)}
                        {renderFieldError(p)}
                    </div>
                </div>
            ))}
        </div>
    );

    // Kumpulan kartu sesuai dokumen PDF acuan form nasional BMKGSoft v2
    const renderedCards = useMemo(() => {
        const cards = [];

        // 1. PSYCHROMETER SANGKAR
        const c1Params = [byKode.suhu_bola_kering, byKode.suhu_bola_basah, byKode.rh_sangkar].filter(Boolean);
        if (c1Params.length > 0) {
            cards.push({
                key: 'card_1',
                title: 'PSYCHROMETER SANGKAR',
                content: (
                    <div className="space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-start">
                            <div className="hidden sm:block sm:col-span-2" />
                            <div className="sm:col-span-10 grid grid-cols-3 gap-2.5">
                                <div className={headerBoxClass}>TBK</div>
                                <div className={headerBoxClass}>TBB</div>
                                <div className={headerBoxClass}>RH</div>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 sm:gap-3 items-center">
                            <div className="sm:col-span-2 flex items-center space-x-1.5 text-xs font-medium text-slate-700">
                                <span>1.2 m</span>
                                <GrossCheckHint p={byKode.suhu_bola_kering || byKode.suhu_bola_basah} />
                            </div>
                            <div className="sm:col-span-10 grid grid-cols-3 gap-2.5">
                                <div>{renderInput(byKode.suhu_bola_kering)}{renderFieldError(byKode.suhu_bola_kering)}</div>
                                <div>{renderInput(byKode.suhu_bola_basah)}{renderFieldError(byKode.suhu_bola_basah)}</div>
                                <div>{renderInput(byKode.rh_sangkar)}{renderFieldError(byKode.rh_sangkar)}</div>
                            </div>
                        </div>
                    </div>
                ),
            });
        }

        // 2. ANGIN
        const avg05 = [byKode.counter_angin_sebelum, byKode.counter_angin_dibaca, byKode.counter_angin_rata].filter(Boolean);
        const avg7 = [byKode.counter_angin_7m_sebelum, byKode.counter_angin_7m_dibaca, byKode.counter_angin_7m_rata].filter(Boolean);
        const arah10 = byKode.arah_angin_10m;
        const kec10 = byKode.kecepatan_angin_10m;
        if (avg05.length > 0 || avg7.length > 0 || arah10 || kec10) {
            cards.push({
                key: 'card_2',
                title: 'ANGIN',
                content: (
                    <div className="space-y-5">
                        {(avg05.length > 0 || avg7.length > 0) && (
                            <div className="space-y-2.5">
                                <p className="text-xs font-semibold text-sky-600">Kecepatan Rata-Rata</p>
                                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center">
                                    <div className="hidden sm:block sm:col-span-2" />
                                    <div className="sm:col-span-10 grid grid-cols-3 gap-2.5">
                                        <div className={headerBoxClass}>Counter Sebelum</div>
                                        <div className={headerBoxClass}>Counter Dibaca</div>
                                        <div className={headerBoxClass}>Counter Rata (km/h)</div>
                                    </div>
                                </div>
                                {avg05.length > 0 && (
                                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center">
                                        <div className="sm:col-span-2 flex items-center space-x-1.5 text-xs font-medium text-slate-700">
                                            <span>0.5 m</span>
                                            <GrossCheckHint p={byKode.counter_angin_dibaca || byKode.counter_angin_sebelum} />
                                        </div>
                                        <div className="sm:col-span-10 grid grid-cols-3 gap-2.5">
                                            <div>{renderInput(byKode.counter_angin_sebelum)}{renderFieldError(byKode.counter_angin_sebelum)}</div>
                                            <div>{renderInput(byKode.counter_angin_dibaca)}{renderFieldError(byKode.counter_angin_dibaca)}</div>
                                            <div>{renderInput(byKode.counter_angin_rata)}{renderFieldError(byKode.counter_angin_rata)}</div>
                                        </div>
                                    </div>
                                )}
                                {avg7.length > 0 && (
                                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center">
                                        <div className="sm:col-span-2 flex items-center space-x-1.5 text-xs font-medium text-slate-700">
                                            <span>7 m</span>
                                            <GrossCheckHint p={byKode.counter_angin_7m_dibaca || byKode.counter_angin_7m_sebelum} />
                                        </div>
                                        <div className="sm:col-span-10 grid grid-cols-3 gap-2.5">
                                            <div>{renderInput(byKode.counter_angin_7m_sebelum)}{renderFieldError(byKode.counter_angin_7m_sebelum)}</div>
                                            <div>{renderInput(byKode.counter_angin_7m_dibaca)}{renderFieldError(byKode.counter_angin_7m_dibaca)}</div>
                                            <div>{renderInput(byKode.counter_angin_7m_rata)}{renderFieldError(byKode.counter_angin_7m_rata)}</div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        {(arah10 || kec10) && (
                            <div className="space-y-2.5 pt-3 border-t border-slate-100">
                                <p className="text-xs font-semibold text-sky-600">Arah dan Kecepatan saat Peramatan</p>
                                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center">
                                    <div className="hidden sm:block sm:col-span-2" />
                                    <div className="sm:col-span-10 grid grid-cols-2 gap-2.5">
                                        <div className={headerBoxClass}>ARAH</div>
                                        <div className={headerBoxClass}>KECEPATAN (m/s)</div>
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center">
                                    <div className="sm:col-span-2 flex items-center space-x-1.5 text-xs font-medium text-slate-700">
                                        <span>10 m</span>
                                        <GrossCheckHint p={arah10 || kec10} />
                                    </div>
                                    <div className="sm:col-span-10 grid grid-cols-2 gap-2.5">
                                        <div>{renderInput(arah10)}{renderFieldError(arah10)}</div>
                                        <div>{renderInput(kec10)}{renderFieldError(kec10)}</div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                ),
            });
        }

        // 3. OP PENGUAPAN
        const opParams = [
            byKode.tinggi_air_sebelum,
            byKode.tinggi_air_dibaca,
            byKode.selisih_tinggi_air,
            byKode.suhu_air_maks,
            byKode.suhu_air_min,
            byKode.suhu_air_rata,
            byKode.ch_diukur_openpan,
            byKode.penguapan_openpan,
        ].filter(Boolean);
        if (opParams.length > 0) {
            cards.push({
                key: 'card_3',
                title: 'OP PENGUAPAN',
                content: renderVerticalRows(opParams),
            });
        }

        // 4. GUNBELLANI
        const gbParams = [
            byKode.gunn_bellani_sebelum,
            byKode.gunn_bellani_baca_1,
            byKode.gunn_bellani_baca_2,
            byKode.gunn_bellani_selisih,
            byKode.gunn_bellani_intensitas,
        ].filter(Boolean);
        if (gbParams.length > 0) {
            cards.push({
                key: 'card_4',
                title: 'GUNBELLANI',
                content: renderVerticalRows(gbParams),
            });
        }

        // 5. LAMA PENYINARAN
        const lpParams = [
            byKode.campbell_stokes_8jam,
            byKode.campbell_stokes_12jam,
            byKode.lama_penyinaran_jam,
        ].filter(Boolean);
        if (lpParams.length > 0) {
            cards.push({
                key: 'card_5',
                title: 'LAMA PENYINARAN',
                content: renderVerticalRows(lpParams),
            });
        }

        // 6. SUHU MINIMUM RUMPUT
        const smrParams = [byKode.suhu_min_rumput, byKode.suhu_min_rumput_reset].filter(Boolean);
        if (smrParams.length > 0) {
            cards.push({
                key: 'card_6',
                title: 'SUHU MINIMUM RUMPUT',
                content: renderVerticalRows(smrParams),
            });
        }

        // 7. SUHU MINIMUM (1.2 m)
        const tmin = byKode.suhu_min_sangkar;
        const tminReset = byKode.suhu_min_sangkar_reset;
        if (tmin || tminReset) {
            cards.push({
                key: 'card_7_min',
                title: 'SUHU MINIMUM',
                content: (
                    <div className="space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center">
                            <div className="hidden sm:block sm:col-span-2" />
                            <div className="sm:col-span-10 grid grid-cols-2 gap-2.5">
                                <div className={headerBoxClass}>TMIN</div>
                                <div className={headerBoxClass}>TRESET</div>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center">
                            <div className="sm:col-span-2 flex items-center space-x-1.5 text-xs font-medium text-slate-700">
                                <span>1.2 m</span>
                                <GrossCheckHint p={tmin || tminReset} />
                            </div>
                            <div className="sm:col-span-10 grid grid-cols-2 gap-2.5">
                                <div>{renderInput(tmin)}{renderFieldError(tmin)}</div>
                                <div>{renderInput(tminReset)}{renderFieldError(tminReset)}</div>
                            </div>
                        </div>
                    </div>
                ),
            });
        }

        // 8. SUHU MAXIMUM (1.2 m)
        const tmax = byKode.suhu_maks_sangkar;
        const tmaxReset = byKode.suhu_maks_sangkar_reset;
        if (tmax || tmaxReset) {
            cards.push({
                key: 'card_8_max',
                title: 'SUHU MAXIMUM',
                content: (
                    <div className="space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center">
                            <div className="hidden sm:block sm:col-span-2" />
                            <div className="sm:col-span-10 grid grid-cols-2 gap-2.5">
                                <div className={headerBoxClass}>TMAX</div>
                                <div className={headerBoxClass}>TRESET</div>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center">
                            <div className="sm:col-span-2 flex items-center space-x-1.5 text-xs font-medium text-slate-700">
                                <span>1.2 m</span>
                                <GrossCheckHint p={tmax || tmaxReset} />
                            </div>
                            <div className="sm:col-span-10 grid grid-cols-2 gap-2.5">
                                <div>{renderInput(tmax)}{renderFieldError(tmax)}</div>
                                <div>{renderInput(tmaxReset)}{renderFieldError(tmaxReset)}</div>
                            </div>
                        </div>
                    </div>
                ),
            });
        }

        // 9. TEKANAN UDARA QFE
        const qfe = byKode.tekanan_udara_qfe;
        if (qfe) {
            cards.push({
                key: 'card_9_qfe',
                title: 'TEKANAN UDARA QFE',
                content: (
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-center">
                        <div className="sm:col-span-4 flex items-center space-x-1.5 text-xs font-semibold text-slate-700">
                            <span>{qfe.label}</span>
                            <GrossCheckHint p={qfe} />
                        </div>
                        <div className="sm:col-span-8">
                            {renderInput(qfe, { align: 'left' })}
                            {renderFieldError(qfe)}
                        </div>
                    </div>
                ),
            });
        }

        // 10. KEADAAN UDARA (9 dropdown)
        const kuCodes = [
            'keadaan_udara_hujan',
            'keadaan_udara_rambun',
            'keadaan_udara_pembekuan',
            'keadaan_udara_haze',
            'keadaan_udara_embun',
            'keadaan_udara_badai_debu',
            'keadaan_udara_kabut',
            'keadaan_udara_angin_ribut',
            'keadaan_udara_buruk_tanpa_rambun',
        ];
        const kuParams = kuCodes.map((c) => byKode[c]).filter(Boolean);
        if (kuParams.length > 0) {
            cards.push({
                key: 'card_10_ku',
                title: 'KEADAAN UDARA',
                content: (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {kuParams.map((p) => (
                            <div key={p.id} className="space-y-1">
                                <label className="text-xs font-semibold text-slate-700 block">{p.label}</label>
                                {renderInput(p, { align: 'left' })}
                                {renderFieldError(p)}
                            </div>
                        ))}
                    </div>
                ),
            });
        }

        // 11. KEADAAN CUACA WAKTU PERAMATAN
        const cuaca = byKode.keadaan_cuaca_peramatan;
        const eventCuaca = byKode.event_cuaca;
        const catAgm1a = byKode.catatan_agm1a;
        const catGunb = byKode.catatan_gunbellani;
        if (cuaca || eventCuaca || catAgm1a || catGunb) {
            cards.push({
                key: 'card_11_cuaca',
                title: 'KEADAAN CUACA WAKTU PERAMATAN',
                content: (
                    <div className="space-y-4">
                        {cuaca && (
                            <div>
                                {renderInput(cuaca, { align: 'left' })}
                                {renderFieldError(cuaca)}
                            </div>
                        )}
                        {[eventCuaca, catAgm1a, catGunb].filter(Boolean).map((p) => (
                            <div key={p.id} className="grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 items-start">
                                <div className="sm:col-span-4 flex items-center space-x-1.5 text-xs font-semibold text-slate-600 uppercase pt-2">
                                    <span>{p.label}</span>
                                    <GrossCheckHint p={p} />
                                </div>
                                <div className="sm:col-span-8">
                                    {renderInput(p, { align: 'left' })}
                                    {renderFieldError(p)}
                                </div>
                            </div>
                        ))}
                    </div>
                ),
            });
        }

        // 12. PSYCHROMETER ASSMAN
        const depths = [5, 10, 20, 50, 100, 150, 200];
        const assmanRows = depths.map((h) => {
            const tbkAssman = byKode[`assman_tbk_${h}cm`];
            const tbbAssman = byKode[`assman_tbb_${h}cm`];
            const rhAssman = byKode[`assman_rh_${h}cm`];
            return { h, tbk: tbkAssman, tbb: tbbAssman, rh: rhAssman };
        }).filter((r) => r.tbk || r.tbb || r.rh);
        if (assmanRows.length > 0) {
            cards.push({
                key: 'card_12_assman',
                title: 'PSYCHROMETER ASSMAN',
                content: (
                    <div className="space-y-2.5">
                        <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center">
                            <div className="hidden sm:block sm:col-span-2" />
                            <div className="sm:col-span-10 grid grid-cols-3 gap-2.5">
                                <div className={headerBoxClass}>TBK</div>
                                <div className={headerBoxClass}>TBB</div>
                                <div className={headerBoxClass}>RH</div>
                            </div>
                        </div>
                        {assmanRows.map(({ h, tbk: tB, tbb: tBb, rh: rH }) => (
                            <div key={h} className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-2.5 items-center">
                                <div className="sm:col-span-2 flex items-center space-x-1.5 text-xs font-medium text-slate-700">
                                    <span>{h} cm</span>
                                    <GrossCheckHint p={tB || tBb} />
                                </div>
                                <div className="sm:col-span-10 grid grid-cols-3 gap-2.5">
                                    <div>{renderInput(tB)}{renderFieldError(tB)}</div>
                                    <div>{renderInput(tBb)}{renderFieldError(tBb)}</div>
                                    <div>{renderInput(rH)}{renderFieldError(rH)}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                ),
            });
        }

        // 13. PICHE PENGUAPAN
        const picheParams = [
            byKode.piche_sebelum,
            byKode.piche_sekarang,
            byKode.penguapan_piche,
        ].filter(Boolean);
        if (picheParams.length > 0) {
            cards.push({
                key: 'card_13_piche',
                title: 'PICHE PENGUAPAN',
                content: renderVerticalRows(picheParams),
            });
        }

        // 14. KEADAAN TANAH & HUJAN
        const cTanah = byKode.keadaan_tanah;
        const cHujan = byKode.keadaan_hujan;
        const cKet = byKode.keterangan_agm1b;
        if (cTanah || cHujan || cKet) {
            cards.push({
                key: 'card_14_tanah_hujan',
                title: 'KEADAAN TANAH & HUJAN',
                content: (
                    <div className="space-y-4">
                        {(cTanah || cHujan) && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {cTanah && (
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold text-slate-600 uppercase block">{cTanah.label}</label>
                                        {renderInput(cTanah, { align: 'left' })}
                                        {renderFieldError(cTanah)}
                                    </div>
                                )}
                                {cHujan && (
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold text-slate-600 uppercase block">{cHujan.label}</label>
                                        {renderInput(cHujan, { align: 'left' })}
                                        {renderFieldError(cHujan)}
                                    </div>
                                )}
                            </div>
                        )}
                        {cKet && (
                            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-start">
                                <div className="sm:col-span-4 flex items-center space-x-1.5 text-xs font-semibold text-slate-600 uppercase pt-2">
                                    <span>{cKet.label}</span>
                                    <GrossCheckHint p={cKet} />
                                </div>
                                <div className="sm:col-span-8">
                                    {renderInput(cKet, { align: 'left' })}
                                    {renderFieldError(cKet)}
                                </div>
                            </div>
                        )}
                    </div>
                ),
            });
        }

        // 15. SUHU TANAH
        const tanahDepths = [0, 2, 5, 10, 20, 50, 100];
        const tanahRows = tanahDepths.map((d) => {
            const berumput = byKode[`suhu_tanah_rumput_${d}cm`];
            const gundul = byKode[`suhu_tanah_gundul_${d}cm`];
            return { d, berumput, gundul };
        }).filter((r) => r.berumput || r.gundul);
        if (tanahRows.length > 0) {
            cards.push({
                key: 'card_15_suhu_tanah',
                title: 'SUHU TANAH',
                content: (
                    <div className="space-y-2.5">
                        <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center">
                            <div className="hidden sm:block sm:col-span-2" />
                            <div className="sm:col-span-10 grid grid-cols-2 gap-2.5">
                                <div className={headerBoxClass}>BERUMPUT</div>
                                <div className={headerBoxClass}>GUNDUL</div>
                            </div>
                        </div>
                        {tanahRows.map(({ d, berumput, gundul }) => (
                            <div key={d} className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-2.5 items-center">
                                <div className="sm:col-span-2 flex items-center space-x-1.5 text-xs font-medium text-slate-700">
                                    <span>{d} cm</span>
                                    <GrossCheckHint p={berumput || gundul} />
                                </div>
                                <div className="sm:col-span-10 grid grid-cols-2 gap-2.5">
                                    <div>{renderInput(berumput)}{renderFieldError(berumput)}</div>
                                    <div>{renderInput(gundul)}{renderFieldError(gundul)}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                ),
            });
        }

        // PENGAMATAN TAMBAHAN / ALAT LUAR (Parameter Kartu 8 legacy)
        const legacyCodes = [
            'jumlah_awan_okta',
            'jarak_pandang_km',
            'curah_hujan_ombrometer',
            'tekanan_udara_barograf',
            'suhu_udara_termograf',
            'suhu_udara_maks',
            'suhu_udara_min',
            'arah_angin_derajat',
            'kecepatan_angin_jam',
            'gunn_bellani_kemarin',
            'gunn_bellani_skala',
            'hellmann_pias',
        ];
        const legacyParams = legacyCodes.map((c) => byKode[c]).filter(Boolean);
        if (legacyParams.length > 0) {
            cards.push({
                key: 'card_extra_legacy',
                title: 'PENGAMATAN TAMBAHAN / ALAT LUAR',
                content: renderVerticalRows(legacyParams),
            });
        }

        return cards;
    }, [visibleParams, byKode, data.values, editableSebelum, issues]);

    if (renderedCards.length === 0) return null;

    return (
        <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-sky-50/70 border border-sky-100 rounded-2xl px-4 py-3 text-[11px] font-medium text-slate-600">
                <div className="flex flex-wrap items-center gap-4">
                    <div className="flex items-center gap-1.5">
                        <span className="w-4 h-3 rounded border border-sky-500/70 bg-white inline-block shadow-2xs" />
                        <span>Input Manual</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <span className="w-4 h-3 rounded border border-slate-400/70 bg-slate-200/80 inline-block shadow-2xs" />
                        <span>Nilai Sebelum (Dapat Diubah)</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <span className="w-4 h-3 rounded border border-emerald-500/60 bg-emerald-50 inline-block shadow-2xs" />
                        <span>Dihitung Otomatis</span>
                    </div>
                </div>
                <span className="text-slate-500 italic text-[11px]">Seluruh form tersedia per jam · Field yang tidak diukur boleh dikosongkan</span>
            </div>

            {renderedCards.map(({ key, title, content }) => (
                <div key={key} className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-6 shadow-2xs space-y-4">
                    <h3 className="font-bold text-xs uppercase tracking-wider text-slate-700 border-b border-slate-100 pb-2.5 flex items-center justify-between">
                        <span>{title}</span>
                    </h3>

                    {content}
                </div>
            ))}
        </div>
    );
}
