# InboxTriage report (synthetic demo data)

Total: **8** emails — high priority **3**, needs human **1**, drafts written **4**.

## By category

| Category | Count |
|---|---:|
| Billing | 1 |
| Lead | 2 |
| Newsletter | 1 |
| Other | 1 |
| Spam | 1 |
| Support | 2 |

## High priority (act today)

- **E01** — Mau order 50 pcs kaos (Lead, needs human: False)
- **E02** — Minta price list grosir (Lead, needs human: False)
- **E03** — Minta refund, barang rusak (Billing, needs human: True)

## Draft replies (send only after human approval)

### E01 — Mau order 50 pcs kaos

> Halo Rina, terima kasih sudah menghubungi kami. Untuk mau order 50 pcs kaos, kami bantu cek dulu ya — boleh info jumlah dan alamat kirimnya? [DRAFT — needs human approval before sending]

### E02 — Minta price list grosir

> Halo Budi, terima kasih sudah menghubungi kami. Untuk minta price list grosir, kami bantu cek dulu ya — boleh info jumlah dan alamat kirimnya? [DRAFT — needs human approval before sending]

### E04 — Cara reset password akun

> Halo Agus, terima kasih laporannya. Untuk cara reset password akun, coba langkah ini dulu: tutup lalu buka lagi aplikasinya, lalu coba sekali lagi. Kalau masih bermasalah, kami teruskan ke tim teknis. [DRAFT — needs human approval before sending]

### E07 — Aplikasi error saat checkout

> Halo Sari, terima kasih laporannya. Untuk aplikasi error saat checkout, coba langkah ini dulu: tutup lalu buka lagi aplikasinya, lalu coba sekali lagi. Kalau masih bermasalah, kami teruskan ke tim teknis. [DRAFT — needs human approval before sending]


## Flagged, no draft

- **E03** — Minta refund, barang rusak (Billing): ESCALATE — money matter, a human must reply.
- **E05** — SELAMAT Anda menang undian Rp10.000.000 (Spam): Ignore — do not reply, do not click links.
- **E06** — Promo akhir tahun 50% (Newsletter): Archive — no reply needed.
- **E08** — Terima kasih atas pelayanannya (Other): No draft — low priority, review when free.
