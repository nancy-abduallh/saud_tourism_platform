'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Building2,
  Edit3,
  Gift,
  Globe,
  MapPin,
  Phone,
  Plus,
  Search,
  Stethoscope,
  Trash2,
  X,
} from 'lucide-react';

interface DiscountItem {
  label: string;
  value: string;
}

interface RegionItem {
  id: number;
  name: string;
}

interface TownItem {
  id: number;
  name: string;
  regionId: number;
}

interface CenterItem {
  id: string;
  name: string;
  category: string;
  image: string;
  gift: boolean;
  townId: number;
  townName: string;
  regionId: number;
  regionName: string;
  phone: string | null;
  mobile: string | null;
  address: string | null;
  website: string | null;
  mapUrl: string | null;
  discounts: DiscountItem[];
}

interface AdminResponse {
  items: CenterItem[];
  total: number;
  page: number;
  totalPages: number;
  regions: RegionItem[];
  towns: TownItem[];
  stats: {
    totalCenters: number;
    totalRegions: number;
    totalTowns: number;
    withDetails: number;
  };
}

const EMPTY_FORM: {
  id?: string;
  name: string;
  category: string;
  image: string;
  gift: boolean;
  regionId: number;
  townId: number;
  phone: string;
  mobile: string;
  address: string;
  website: string;
  mapUrl: string;
  discounts: DiscountItem[];
} = {
  name: '',
  category: 'مركز طبي',
  image: '',
  gift: false,
  regionId: 0,
  townId: 0,
  phone: '',
  mobile: '',
  address: '',
  website: '',
  mapUrl: '',
  discounts: [],
};

export default function AdminMedicalTourismPage() {
  const [data, setData] = useState<AdminResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [regionId, setRegionId] = useState<string>('');
  const [townId, setTownId] = useState<string>('');
  const [page, setPage] = useState(1);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const qs = new URLSearchParams();
      if (search.trim()) qs.set('search', search.trim());
      if (regionId) qs.set('regionId', regionId);
      if (townId) qs.set('townId', townId);
      qs.set('page', String(page));
      qs.set('limit', '20');

      const res = await fetch(`/api/admin/medical-tourism?${qs.toString()}`, {
        cache: 'no-store',
      });
      if (res.ok) {
        const json = await res.json();
        setData(json);
      }
    } finally {
      setLoading(false);
    }
  }, [search, regionId, townId, page]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const availableTowns = useMemo(() => {
    if (!data?.towns) return [];
    if (!regionId) return data.towns;
    return data.towns.filter((t) => String(t.regionId) === regionId);
  }, [data?.towns, regionId]);

  const formTowns = useMemo(() => {
    if (!data?.towns) return [];
    if (!form.regionId) return data.towns;
    return data.towns.filter((t) => t.regionId === form.regionId);
  }, [data?.towns, form.regionId]);

  const openCreate = () => {
    const firstRegion = data?.regions?.[0]?.id || 0;
    const firstTown = data?.towns?.find((t) => t.regionId === firstRegion)?.id || data?.towns?.[0]?.id || 0;
    setEditingId(null);
    setErrorMsg('');
    setForm({
      ...EMPTY_FORM,
      regionId: firstRegion,
      townId: firstTown,
      discounts: [{ label: 'خصم الكشف الطبي', value: '30 %' }],
    });
    setModalOpen(true);
  };

  const openEdit = (item: CenterItem) => {
    setEditingId(item.id);
    setErrorMsg('');
    setForm({
      id: item.id,
      name: item.name,
      category: item.category || '',
      image: item.image || '',
      gift: item.gift,
      regionId: item.regionId,
      townId: item.townId,
      phone: item.phone || '',
      mobile: item.mobile || '',
      address: item.address || '',
      website: item.website || '',
      mapUrl: item.mapUrl || '',
      discounts: item.discounts?.length ? item.discounts.map((d) => ({ ...d })) : [],
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setErrorMsg('');
    try {
      const payload = {
        ...form,
        phone: form.phone.trim() || null,
        mobile: form.mobile.trim() || null,
        address: form.address.trim() || null,
        website: form.website.trim() || null,
        mapUrl: form.mapUrl.trim() || null,
      };

      const url = editingId
        ? `/api/admin/medical-tourism/${encodeURIComponent(editingId)}`
        : '/api/admin/medical-tourism';
      const method = editingId ? 'PATCH' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) {
        setErrorMsg(json.message || 'حدث خطأ أثناء الحفظ');
        return;
      }
      setModalOpen(false);
      await loadData();
    } catch (err: any) {
      setErrorMsg(err.message || 'تعذر الاتصال بالخادم');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`هل أنت متأكد من حذف "${name}"؟`)) return;
    const res = await fetch(`/api/admin/medical-tourism/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    if (!res.ok) {
      const json = await res.json().catch(() => ({}));
      alert(json.message || 'فشل حذف المركز');
      return;
    }
    await loadData();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-bold text-navy-950">
            <Stethoscope className="text-amber-600" /> إدارة السياحة العلاجية والشبكة الطبية
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            إدارة المراكز الطبية والمستشفيات، الخصومات، مواقع الخرائط، وبيانات التواصل المحفوظة في قاعدة البيانات.
          </p>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 rounded-xl bg-navy-950 px-5 py-2.5 text-sm font-semibold text-white shadow hover:bg-navy-900"
        >
          <Plus size={18} /> إضافة مركز طبي جديد
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="text-xs text-slate-500">إجمالي المراكز</div>
          <div className="mt-1 text-2xl font-bold text-navy-950">
            {data?.stats?.totalCenters ?? '—'}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="text-xs text-slate-500">المناطق</div>
          <div className="mt-1 text-2xl font-bold text-navy-950">
            {data?.stats?.totalRegions ?? '—'}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="text-xs text-slate-500">المدن</div>
          <div className="mt-1 text-2xl font-bold text-navy-950">
            {data?.stats?.totalTowns ?? '—'}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="text-xs text-slate-500">مراكز بتفاصيل وخصومات</div>
          <div className="mt-1 text-2xl font-bold text-emerald-700">
            {data?.stats?.withDetails ?? '—'}
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-3">
        <div className="relative">
          <Search size={16} className="absolute right-3 top-3 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="ابحث بالاسم، الرقم، التخصص، أو المدينة..."
            className="w-full rounded-xl border border-slate-200 py-2 pr-9 pl-3 text-sm focus:border-amber-500 focus:outline-none"
          />
        </div>
        <select
          value={regionId}
          onChange={(e) => {
            setRegionId(e.target.value);
            setTownId('');
            setPage(1);
          }}
          className="rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-amber-500 focus:outline-none"
        >
          <option value="">كل المناطق</option>
          {data?.regions?.map((r) => (
            <option key={r.id} value={r.id}>
              {r.name}
            </option>
          ))}
        </select>
        <select
          value={townId}
          onChange={(e) => {
            setTownId(e.target.value);
            setPage(1);
          }}
          className="rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-amber-500 focus:outline-none"
        >
          <option value="">كل المدن</option>
          {availableTowns.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name}
            </option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-right text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-600">
              <tr>
                <th className="px-4 py-3">المعرف</th>
                <th className="px-4 py-3">اسم المركز</th>
                <th className="px-4 py-3">التصنيف</th>
                <th className="px-4 py-3">المنطقة / المدينة</th>
                <th className="px-4 py-3">الخصومات</th>
                <th className="px-4 py-3">التواصل</th>
                <th className="px-4 py-3 text-center">إجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading && (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-slate-500">
                    جاري التحميل...
                  </td>
                </tr>
              )}
              {!loading && data?.items?.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-slate-500">
                    لا توجد مراكز مطابقة للبحث.
                  </td>
                </tr>
              )}
              {!loading &&
                data?.items?.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3 font-mono text-xs text-slate-500">#{item.id}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2 font-semibold text-navy-950">
                        {item.name}
                        {item.gift && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-medium text-amber-800">
                            <Gift size={10} /> عرض خاص
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-slate-600">{item.category || '—'}</td>
                    <td className="px-4 py-3 text-xs text-slate-600">
                      <div>{item.regionName}</div>
                      <div className="text-slate-400">{item.townName}</div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                        {item.discounts?.length || 0} خصم
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-500">
                      {item.phone || item.mobile || '—'}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => openEdit(item)}
                          className="rounded-lg bg-slate-100 p-2 text-slate-700 hover:bg-amber-100 hover:text-amber-800"
                          title="تعديل"
                        >
                          <Edit3 size={15} />
                        </button>
                        <button
                          onClick={() => handleDelete(item.id, item.name)}
                          className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
                          title="حذف"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {data && data.totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-slate-200 px-4 py-3 text-sm">
            <span className="text-slate-500">
              صفحة {data.page} من {data.totalPages} (إجمالي {data.total})
            </span>
            <div className="flex gap-2">
              <button
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="rounded-lg border border-slate-200 px-3 py-1 disabled:opacity-40"
              >
                السابق
              </button>
              <button
                disabled={page >= data.totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="rounded-lg border border-slate-200 px-3 py-1 disabled:opacity-40"
              >
                التالي
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Create/Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="flex items-center gap-2 text-lg font-bold text-navy-950">
                <Building2 size={20} className="text-amber-600" />
                {editingId ? `تعديل المركز (#${editingId})` : 'إضافة مركز طبي جديد'}
              </h2>
              <button
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={20} />
              </button>
            </div>

            {errorMsg && (
              <div className="mb-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">{errorMsg}</div>
            )}

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    اسم المركز الطبي *
                  </label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">التصنيف</label>
                  <input
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                    placeholder="مستشفى / مركز طبي / صيدلية..."
                  />
                </div>

                <div className="flex items-center gap-2 pt-5">
                  <input
                    id="gift-check"
                    type="checkbox"
                    checked={form.gift}
                    onChange={(e) => setForm({ ...form, gift: e.target.checked })}
                    className="h-4 w-4 rounded border-slate-300"
                  />
                  <label htmlFor="gift-check" className="text-sm font-medium text-slate-700">
                    يحتوي على عرض خاص (Gift)
                  </label>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">المنطقة *</label>
                  <select
                    required
                    value={form.regionId}
                    onChange={(e) => {
                      const nextReg = Number(e.target.value);
                      const firstTown =
                        data?.towns?.find((t) => t.regionId === nextReg)?.id || 0;
                      setForm({ ...form, regionId: nextReg, townId: firstTown });
                    }}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  >
                    {data?.regions?.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">المدينة *</label>
                  <select
                    required
                    value={form.townId}
                    onChange={(e) => setForm({ ...form, townId: Number(e.target.value) })}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  >
                    {formTowns.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 flex items-center gap-1 text-xs font-semibold text-slate-700">
                    <Phone size={12} /> الهاتف
                  </label>
                  <input
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="mb-1 flex items-center gap-1 text-xs font-semibold text-slate-700">
                    <Phone size={12} /> الجوال
                  </label>
                  <input
                    value={form.mobile}
                    onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-slate-700">العنوان</label>
                  <input
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="mb-1 flex items-center gap-1 text-xs font-semibold text-slate-700">
                    <Globe size={12} /> الموقع الإلكتروني
                  </label>
                  <input
                    value={form.website}
                    onChange={(e) => setForm({ ...form, website: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="mb-1 flex items-center gap-1 text-xs font-semibold text-slate-700">
                    <MapPin size={12} /> رابط خرائط قوقل
                  </label>
                  <input
                    value={form.mapUrl}
                    onChange={(e) => setForm({ ...form, mapUrl: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    رابط الشعار / الصورة
                  </label>
                  <input
                    value={form.image}
                    onChange={(e) => setForm({ ...form, image: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              {/* Discounts */}
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-bold text-navy-950">الخصومات والخدمات</span>
                  <button
                    type="button"
                    onClick={() =>
                      setForm({
                        ...form,
                        discounts: [...form.discounts, { label: '', value: '' }],
                      })
                    }
                    className="flex items-center gap-1 rounded-lg bg-navy-950 px-3 py-1 text-xs text-white"
                  >
                    <Plus size={14} /> إضافة خصم
                  </button>
                </div>
                <div className="space-y-2">
                  {form.discounts.map((d, idx) => (
                    <div key={idx} className="flex gap-2">
                      <input
                        value={d.label}
                        onChange={(e) => {
                          const next = [...form.discounts];
                          next[idx] = { ...next[idx], label: e.target.value };
                          setForm({ ...form, discounts: next });
                        }}
                        placeholder="وصف الخدمة / الخصم"
                        className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm"
                      />
                      <input
                        value={d.value}
                        onChange={(e) => {
                          const next = [...form.discounts];
                          next[idx] = { ...next[idx], value: e.target.value };
                          setForm({ ...form, discounts: next });
                        }}
                        placeholder="القيمة (مثلاً 30 %)"
                        className="w-32 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setForm({
                            ...form,
                            discounts: form.discounts.filter((_, i) => i !== idx),
                          })
                        }
                        className="rounded-lg bg-red-50 px-2.5 text-red-600 hover:bg-red-100"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                  {form.discounts.length === 0 && (
                    <p className="text-xs text-slate-400">لا توجد خصومات مضافة حالياً.</p>
                  )}
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-slate-200 px-5 py-2 text-sm font-medium text-slate-700"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-navy-950 px-6 py-2 text-sm font-semibold text-white hover:bg-navy-900 disabled:opacity-50"
                >
                  {saving ? 'جاري الحفظ...' : 'حفظ التغييرات'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
