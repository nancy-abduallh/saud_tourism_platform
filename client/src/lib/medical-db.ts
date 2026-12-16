import { getPool } from './db';
import rawNetworkData from './medical-network-data.json';
import rawDetailsData from './medical-center-details.json';

export interface MedicalDiscountItem {
  label: string;
  value: string;
}

export interface MedicalCenter {
  id: string;
  name: string;
  category: string;
  image: string;
  gift: boolean;
}

export interface MedicalTown {
  id: number;
  name: string;
  regionId: number;
  centers: MedicalCenter[];
}

export interface MedicalRegion {
  id: number;
  name: string;
  townIds: number[];
}

export interface MedicalCenterDetail {
  id: string;
  name: string;
  discounts: MedicalDiscountItem[];
  phone: string | null;
  mobile: string | null;
  address: string | null;
  website: string | null;
  mapUrl: string | null;
  image?: string;
}

export interface MedicalCenterAdminInput {
  id?: string;
  name: string;
  category: string;
  image?: string;
  gift?: boolean;
  townId: number;
  regionId: number;
  phone?: string | null;
  mobile?: string | null;
  address?: string | null;
  website?: string | null;
  mapUrl?: string | null;
  discounts?: MedicalDiscountItem[];
}

let medicalTablesInitialized = false;

async function ensureMedicalTablesAndSeed() {
  const p = getPool();
  if (!p || medicalTablesInitialized) return;

  await p.query(`
    CREATE TABLE IF NOT EXISTS medical_regions (
      id INT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      sort_order INT DEFAULT 0
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  await p.query(`
    CREATE TABLE IF NOT EXISTS medical_towns (
      id INT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      region_id INT NOT NULL,
      sort_order INT DEFAULT 0,
      INDEX idx_medical_towns_region (region_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  await p.query(`
    CREATE TABLE IF NOT EXISTS medical_centers (
      id VARCHAR(64) PRIMARY KEY,
      name VARCHAR(500) NOT NULL,
      category VARCHAR(255) DEFAULT '',
      image TEXT,
      gift TINYINT(1) DEFAULT 0,
      town_id INT NOT NULL,
      region_id INT NOT NULL,
      phone VARCHAR(100) DEFAULT NULL,
      mobile VARCHAR(100) DEFAULT NULL,
      address TEXT,
      website VARCHAR(500) DEFAULT NULL,
      map_url TEXT,
      is_active TINYINT(1) DEFAULT 1,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      INDEX idx_medical_centers_town (town_id),
      INDEX idx_medical_centers_region (region_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  await p.query(`
    CREATE TABLE IF NOT EXISTS medical_center_discounts (
      id INT AUTO_INCREMENT PRIMARY KEY,
      center_id VARCHAR(64) NOT NULL,
      label TEXT NOT NULL,
      value VARCHAR(100) DEFAULT '',
      sort_order INT DEFAULT 0,
      INDEX idx_medical_discounts_center (center_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  const [countRows] = await p.query<any[]>('SELECT COUNT(*) AS cnt FROM medical_centers');
  const count = Number(countRows?.[0]?.cnt || 0);

  if (count === 0) {
    const network = rawNetworkData as { regions: MedicalRegion[]; towns: MedicalTown[] };
    const details = rawDetailsData as Record<string, MedicalCenterDetail>;

    for (let i = 0; i < network.regions.length; i++) {
      const r = network.regions[i];
      await p.query(
        'INSERT IGNORE INTO medical_regions (id, name, sort_order) VALUES (?, ?, ?)',
        [r.id, r.name, i]
      );
    }

    for (let i = 0; i < network.towns.length; i++) {
      const t = network.towns[i];
      await p.query(
        'INSERT IGNORE INTO medical_towns (id, name, region_id, sort_order) VALUES (?, ?, ?, ?)',
        [t.id, t.name, t.regionId, i]
      );

      for (const c of t.centers) {
        const d = details[c.id];
        await p.query(
          `INSERT IGNORE INTO medical_centers
            (id, name, category, image, gift, town_id, region_id, phone, mobile, address, website, map_url, is_active)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)`,
          [
            c.id,
            c.name,
            c.category || '',
            c.image || d?.image || '',
            c.gift ? 1 : 0,
            t.id,
            t.regionId,
            d?.phone || null,
            d?.mobile || null,
            d?.address || null,
            d?.website || null,
            d?.mapUrl || null,
          ]
        );

        if (d?.discounts?.length) {
          for (let k = 0; k < d.discounts.length; k++) {
            const disc = d.discounts[k];
            await p.query(
              'INSERT INTO medical_center_discounts (center_id, label, value, sort_order) VALUES (?, ?, ?, ?)',
              [c.id, disc.label, disc.value || '', k]
            );
          }
        }
      }
    }
  } else {
    // Sync newly added details from medical-center-details.json into existing DB rows
    // without overwriting admin-edited fields or existing discounts.
    const details = rawDetailsData as Record<string, MedicalCenterDetail>;
    const [existingDiscRows] = await p.query<any[]>(
      'SELECT DISTINCT center_id FROM medical_center_discounts'
    );
    const centersWithDiscounts = new Set<string>(
      (existingDiscRows || []).map((r: any) => String(r.center_id))
    );

    for (const [id, d] of Object.entries(details)) {
      if (d.phone || d.mobile || d.address || d.website || d.mapUrl) {
        await p.query(
          `UPDATE medical_centers
           SET
             phone = COALESCE(NULLIF(phone, ''), ?),
             mobile = COALESCE(NULLIF(mobile, ''), ?),
             address = COALESCE(NULLIF(address, ''), ?),
             website = COALESCE(NULLIF(website, ''), ?),
             map_url = COALESCE(NULLIF(map_url, ''), ?)
           WHERE id = ?`,
          [
            d.phone || null,
            d.mobile || null,
            d.address || null,
            d.website || null,
            d.mapUrl || null,
            id,
          ]
        );
      }

      if (d.discounts?.length && !centersWithDiscounts.has(id)) {
        for (let k = 0; k < d.discounts.length; k++) {
          const disc = d.discounts[k];
          await p.query(
            'INSERT INTO medical_center_discounts (center_id, label, value, sort_order) VALUES (?, ?, ?, ?)',
            [id, disc.label, disc.value || '', k]
          );
        }
      }
    }
  }

  medicalTablesInitialized = true;
}

export async function getMedicalTourismPublicData(): Promise<{
  regions: MedicalRegion[];
  towns: MedicalTown[];
  details: Record<string, MedicalCenterDetail>;
}> {
  const p = getPool();
  if (p) {
    try {
      await ensureMedicalTablesAndSeed();

      const [regionRows] = await p.query<any[]>(
        'SELECT id, name FROM medical_regions ORDER BY sort_order ASC, id ASC'
      );
      const [townRows] = await p.query<any[]>(
        'SELECT id, name, region_id FROM medical_towns ORDER BY sort_order ASC, id ASC'
      );
      const [centerRows] = await p.query<any[]>(
        'SELECT id, name, category, image, gift, town_id, region_id, phone, mobile, address, website, map_url FROM medical_centers WHERE is_active = 1'
      );
      const [discountRows] = await p.query<any[]>(
        'SELECT center_id, label, value FROM medical_center_discounts ORDER BY sort_order ASC, id ASC'
      );

      const discountsByCenter = new Map<string, MedicalDiscountItem[]>();
      for (const d of discountRows) {
        const list = discountsByCenter.get(d.center_id) || [];
        list.push({ label: d.label, value: d.value || '' });
        discountsByCenter.set(d.center_id, list);
      }

      const centersByTown = new Map<number, MedicalCenter[]>();
      const details: Record<string, MedicalCenterDetail> = {};

      for (const c of centerRows) {
        const list = centersByTown.get(c.town_id) || [];
        list.push({
          id: String(c.id),
          name: c.name,
          category: c.category || '',
          image: c.image || '',
          gift: Boolean(c.gift),
        });
        centersByTown.set(c.town_id, list);

        const cDiscounts = discountsByCenter.get(String(c.id)) || [];
        if (cDiscounts.length || c.phone || c.mobile || c.address || c.website || c.map_url) {
          details[String(c.id)] = {
            id: String(c.id),
            name: c.name,
            discounts: cDiscounts,
            phone: c.phone || null,
            mobile: c.mobile || null,
            address: c.address || null,
            website: c.website || null,
            mapUrl: c.map_url || null,
            image: c.image || undefined,
          };
        }
      }

      const towns: MedicalTown[] = townRows.map((t) => ({
        id: Number(t.id),
        name: t.name,
        regionId: Number(t.region_id),
        centers: centersByTown.get(Number(t.id)) || [],
      }));

      const townIdsByRegion = new Map<number, number[]>();
      for (const t of towns) {
        const list = townIdsByRegion.get(t.regionId) || [];
        list.push(t.id);
        townIdsByRegion.set(t.regionId, list);
      }

      const regions: MedicalRegion[] = regionRows.map((r) => ({
        id: Number(r.id),
        name: r.name,
        townIds: townIdsByRegion.get(Number(r.id)) || [],
      }));

      return { regions, towns, details };
    } catch (err) {
      console.error('getMedicalTourismPublicData DB error, falling back to JSON:', err);
    }
  }

  const network = rawNetworkData as { regions: MedicalRegion[]; towns: MedicalTown[] };
  const details = rawDetailsData as Record<string, MedicalCenterDetail>;
  return {
    regions: network.regions,
    towns: network.towns,
    details,
  };
}

export async function getMedicalTourismAdminList(params: {
  search?: string;
  regionId?: number;
  townId?: number;
  page?: number;
  limit?: number;
}) {
  const { regions, towns, details } = await getMedicalTourismPublicData();
  const regionMap = new Map(regions.map((r) => [r.id, r.name]));
  const townMap = new Map(towns.map((t) => [t.id, t]));

  const allCenters: Array<
    MedicalCenter & {
      townId: number;
      townName: string;
      regionId: number;
      regionName: string;
      phone: string | null;
      mobile: string | null;
      address: string | null;
      website: string | null;
      mapUrl: string | null;
      discounts: MedicalDiscountItem[];
    }
  > = [];

  for (const t of towns) {
    for (const c of t.centers) {
      const d = details[c.id];
      allCenters.push({
        ...c,
        townId: t.id,
        townName: t.name,
        regionId: t.regionId,
        regionName: regionMap.get(t.regionId) || '',
        phone: d?.phone || null,
        mobile: d?.mobile || null,
        address: d?.address || null,
        website: d?.website || null,
        mapUrl: d?.mapUrl || null,
        discounts: d?.discounts || [],
      });
    }
  }

  let filtered = allCenters;
  if (params.regionId) {
    filtered = filtered.filter((c) => c.regionId === params.regionId);
  }
  if (params.townId) {
    filtered = filtered.filter((c) => c.townId === params.townId);
  }
  if (params.search?.trim()) {
    const q = params.search.trim().toLowerCase();
    filtered = filtered.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.id.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.townName.toLowerCase().includes(q)
    );
  }

  const page = Math.max(1, params.page || 1);
  const limit = Math.min(100, Math.max(1, params.limit || 25));
  const total = filtered.length;
  const items = filtered.slice((page - 1) * limit, page * limit);

  return {
    items,
    total,
    page,
    limit,
    totalPages: Math.max(1, Math.ceil(total / limit)),
    regions,
    towns: towns.map((t) => ({ id: t.id, name: t.name, regionId: t.regionId })),
    stats: {
      totalCenters: allCenters.length,
      totalRegions: regions.length,
      totalTowns: towns.length,
      withDetails: Object.keys(details).length,
    },
  };
}

export async function createMedicalCenterAdmin(input: MedicalCenterAdminInput) {
  const p = getPool();
  if (!p) {
    throw new Error('قاعدة البيانات غير متصلة حالياً (MySQL غير مفعّل في البيئة المحلية)');
  }
  await ensureMedicalTablesAndSeed();

  const id = input.id?.trim() || String(Date.now());
  await p.query(
    `INSERT INTO medical_centers
      (id, name, category, image, gift, town_id, region_id, phone, mobile, address, website, map_url, is_active)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)`,
    [
      id,
      input.name.trim(),
      input.category || '',
      input.image || '',
      input.gift ? 1 : 0,
      input.townId,
      input.regionId,
      input.phone || null,
      input.mobile || null,
      input.address || null,
      input.website || null,
      input.mapUrl || null,
    ]
  );

  if (input.discounts?.length) {
    for (let i = 0; i < input.discounts.length; i++) {
      const d = input.discounts[i];
      if (!d.label?.trim()) continue;
      await p.query(
        'INSERT INTO medical_center_discounts (center_id, label, value, sort_order) VALUES (?, ?, ?, ?)',
        [id, d.label.trim(), d.value || '', i]
      );
    }
  }

  return { id, ...input };
}

export async function updateMedicalCenterAdmin(id: string, input: Partial<MedicalCenterAdminInput>) {
  const p = getPool();
  if (!p) {
    throw new Error('قاعدة البيانات غير متصلة حالياً (MySQL غير مفعّل في البيئة المحلية)');
  }
  await ensureMedicalTablesAndSeed();

  await p.query(
    `UPDATE medical_centers SET
      name = COALESCE(?, name),
      category = COALESCE(?, category),
      image = COALESCE(?, image),
      gift = COALESCE(?, gift),
      town_id = COALESCE(?, town_id),
      region_id = COALESCE(?, region_id),
      phone = ?,
      mobile = ?,
      address = ?,
      website = ?,
      map_url = ?
     WHERE id = ?`,
    [
      input.name ?? null,
      input.category ?? null,
      input.image ?? null,
      typeof input.gift === 'boolean' ? (input.gift ? 1 : 0) : null,
      input.townId ?? null,
      input.regionId ?? null,
      input.phone ?? null,
      input.mobile ?? null,
      input.address ?? null,
      input.website ?? null,
      input.mapUrl ?? null,
      id,
    ]
  );

  if (Array.isArray(input.discounts)) {
    await p.query('DELETE FROM medical_center_discounts WHERE center_id = ?', [id]);
    for (let i = 0; i < input.discounts.length; i++) {
      const d = input.discounts[i];
      if (!d.label?.trim()) continue;
      await p.query(
        'INSERT INTO medical_center_discounts (center_id, label, value, sort_order) VALUES (?, ?, ?, ?)',
        [id, d.label.trim(), d.value || '', i]
      );
    }
  }

  return { id, ...input };
}

export async function deleteMedicalCenterAdmin(id: string) {
  const p = getPool();
  if (!p) {
    throw new Error('قاعدة البيانات غير متصلة حالياً (MySQL غير مفعّل في البيئة المحلية)');
  }
  await ensureMedicalTablesAndSeed();
  await p.query('DELETE FROM medical_center_discounts WHERE center_id = ?', [id]);
  await p.query('DELETE FROM medical_centers WHERE id = ?', [id]);
  return { deleted: true, id };
}
