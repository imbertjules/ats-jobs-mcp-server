# Store listing — Bahasa Indonesia

## Title

Server MCP Lowongan Kerja: Greenhouse, Lever & Ashby

## Short description (≤300 characters)

Beri agen AI akses langsung ke lowongan terbuka di perusahaan mana pun yang merekrut lewat Greenhouse, Lever atau Ashby. Server MCP dengan dua alat: cari lowongan dan deteksi ATS. Data seragam, bayar per hasil, tanpa langganan.

## SEO description (145–155 characters)

Server MCP untuk agen AI: ambil lowongan kerja terbuka dari Greenhouse, Lever dan Ashby secara langsung. Deteksi ATS otomatis, bayar per hasil saja.

## README

# Server MCP Lowongan Kerja: Greenhouse, Lever & Ashby

Beri agen AI Anda (Claude, ChatGPT, Cursor, n8n, atau klien MCP apa pun) akses langsung ke **lowongan terbuka di perusahaan mana pun** yang merekrut melalui **Greenhouse, Lever atau Ashby**. Agen cukup mengirim nama perusahaan, server mendeteksi ATS yang dipakai, lalu mengembalikan data lowongan yang bersih dan seragam.

## Alat

| Alat | Hasil yang dikembalikan |
| --- | --- |
| `search_company_jobs` | Lowongan terbuka untuk hingga 25 perusahaan dalam satu panggilan: judul, lokasi, penanda remote, departemen, jenis pekerjaan, gaji (jika dipublikasikan), tanggal posting, dan URL untuk melamar. Filter: kata kunci, lokasi, hanya remote. |
| `detect_company_ats` | ATS yang dipakai setiap perusahaan (Greenhouse, Lever atau Ashby) dan jumlah lowongan yang sedang dibuka. |

## Contoh prompt

- "Daftarkan semua lowongan engineering yang terbuka dan bisa remote di Stripe, Notion, dan Linear."
- "Dari 20 startup fintech ini, mana yang sedang mencari product designer di London?"
- "Berapa banyak lowongan yang sedang dibuka Ramp saat ini, dan di departemen mana saja?"

## Cara menyambungkan

Tambahkan URL berikut ke klien MCP Anda, dengan token API Apify Anda sebagai bearer token:

```
https://capable-coach--ats-jobs-mcp-server.apify.actor/mcp
```

Atau gunakan server MCP Apify: `https://mcp.apify.com?actors=capable_coach/ats-jobs-mcp-server`.

## Di-host atau self-hosted

- **Di-host (paling mudah):** gunakan URL di atas di [Apify](https://apify.com/capable_coach/ats-jobs-mcp-server). Tidak perlu menginstal apa pun, bayar per hasil.
- **Self-hosted:** repositori ini adalah kode sumber lengkap Actor Apify (TypeScript, Streamable HTTP di `/mcp`). Deploy ke akun Apify Anda sendiri dengan `apify push`.

### Konfigurasi Claude Desktop / Cursor

```json
{
  "mcpServers": {
    "ats-jobs-mcp-server": {
      "url": "https://capable-coach--ats-jobs-mcp-server.apify.actor/mcp",
      "headers": { "Authorization": "Bearer YOUR_APIFY_TOKEN" }
    }
  }
}
```

## Harga

Bayar per hasil, tanpa langganan:

- $0.001 per lowongan yang dikembalikan
- $0.002 per perusahaan yang dideteksi

Mencari 3 perusahaan dengan 40 lowongan yang cocok memakan biaya sekitar $0.04.

## Sumber data

Hanya API papan lowongan publik resmi dari Greenhouse, Lever dan Ashby. Tanpa login, tanpa cookie, tanpa data pribadi.

Butuh ekspor massal, bukan alat untuk agen? Gunakan [Greenhouse, Lever & Ashby Jobs API](https://apify.com/capable_coach/ats-jobs-scraper).

Dikelola oleh Jules Imbert. Ada pertanyaan atau ATS yang belum didukung? Buka issue di repositori ini.
