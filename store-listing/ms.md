# Store listing — Bahasa Melayu

## Title

Pelayan MCP Pekerjaan: Greenhouse, Lever & Ashby

## Short description (≤300 characters)

Beri ejen AI akses langsung kepada jawatan kosong di mana-mana syarikat yang mengambil pekerja melalui Greenhouse, Lever atau Ashby. Pelayan MCP dengan dua tool: cari pekerjaan dan kesan ATS. Data seragam, bayar mengikut hasil, tanpa langganan.

## SEO description (145–155 characters)

Pelayan MCP untuk ejen AI: dapatkan jawatan kosong terkini daripada Greenhouse, Lever dan Ashby. Kesan ATS secara automatik, bayar mengikut hasil sahaja.

## README

# Pelayan MCP Pekerjaan: Greenhouse, Lever & Ashby

Beri ejen AI anda (Claude, ChatGPT, Cursor, n8n atau mana-mana klien MCP) akses langsung kepada **jawatan kosong di mana-mana syarikat** yang mengambil pekerja melalui **Greenhouse, Lever atau Ashby**. Ejen hanya perlu menghantar nama syarikat, pelayan akan mengesan ATS yang digunakan, kemudian memulangkan data pekerjaan yang bersih dan seragam.

## Tool

| Tool | Apa yang dipulangkan |
| --- | --- |
| `search_company_jobs` | Jawatan kosong untuk sehingga 25 syarikat dalam satu panggilan: tajuk, lokasi, penanda kerja jauh (remote), jabatan, jenis pekerjaan, gaji (jika diterbitkan), tarikh disiarkan dan URL permohonan. Penapis: kata kunci, lokasi, kerja jauh sahaja. |
| `detect_company_ats` | ATS yang digunakan oleh setiap syarikat (Greenhouse, Lever atau Ashby) dan bilangan jawatan kosong yang sedang dibuka. |

## Contoh prompt

- "Senaraikan semua jawatan kejuruteraan yang sedang dibuka di Stripe, Notion dan Linear yang boleh dilakukan secara jauh (remote)."
- "Antara 20 syarikat permulaan fintech ini, yang manakah sedang mencari product designer di London?"
- "Berapa banyak jawatan kosong yang Ramp ada sekarang, dan dalam jabatan yang mana?"

## Sambungan

Tambahkan URL ini pada klien MCP anda, dengan token API Apify anda sebagai bearer token:

```
https://capable-coach--ats-jobs-mcp-server.apify.actor/mcp
```

Atau gunakan pelayan MCP Apify: `https://mcp.apify.com?actors=capable_coach/ats-jobs-mcp-server`.

## Dihoskan atau dihoskan sendiri

- **Dihoskan (paling mudah):** gunakan URL di atas di [Apify](https://apify.com/capable_coach/ats-jobs-mcp-server). Tiada apa-apa untuk dipasang, bayar mengikut hasil.
- **Dihoskan sendiri:** repositori ini ialah kod sumber penuh Actor Apify (TypeScript, Streamable HTTP pada `/mcp`). Deploy ke akaun Apify anda sendiri dengan `apify push`.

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

Bayar mengikut hasil, tanpa langganan:

- $0.001 bagi setiap pekerjaan yang dipulangkan
- $0.002 bagi setiap syarikat yang dikesan

Mencari 3 syarikat dengan 40 pekerjaan yang sepadan berharga sekitar $0.04.

## Sumber data

Hanya API papan pekerjaan awam rasmi daripada Greenhouse, Lever dan Ashby. Tiada log masuk, tiada kuki, tiada data peribadi.

Perlukan eksport secara pukal dan bukannya tool untuk ejen? Gunakan [Greenhouse, Lever & Ashby Jobs API](https://apify.com/capable_coach/ats-jobs-scraper).

Diselenggara oleh Jules Imbert. Ada soalan atau ATS yang belum disokong? Buka issue dalam repositori ini.
