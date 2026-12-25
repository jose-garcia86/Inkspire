+++
title = "Normaly"
description = "A native Rust desktop app for opening, exploring, and cleaning massive CSV and Parquet datasets—fast, local, and without writing code."
weight = 1

[extra]
domain = "normaly.app"
url = "https://normaly.app"
status = "Active Development"
platform = "Native Desktop"
stack = ["Rust", "GPUI Kit", "Polars", "CSV & Parquet", "Local-First"]
+++

> Messy data at any size goes in, and clean data you can trust comes out. It all happens fast and on your own machine, with no scripting required.

The name reflects what the app does: it takes your data back to **normal**.

## Why we built Normaly

Anyone who works with real-world datasets knows the gap between spreadsheets and code:

- **Spreadsheets choke** once files cross a few hundred thousand rows.
- **Web-based data tools** ask you to upload sensitive files to someone else's servers and still lag inside a browser tab.
- **Python scripts and notebooks** are powerful, but overkill when you just want to open a 4 GB Parquet file, inspect anomalies, fix broken types or formatting, and move on.

Normaly fills that gap with a dedicated, native desktop experience built from the ground up for speed and clarity.

## Under the hood

- **Written in Rust** for predictable memory usage and native performance.
- **GPUI Kit interface** so scrolling, filtering, and inspecting millions of rows feels fluid and immediate.
- **Polars data engine** powering lazy evaluation, fast aggregations, and zero-drama handling of large CSV and Parquet files.
- **100% on your machine**—no cloud uploads, no accounts required to open a file, and complete privacy for sensitive datasets.

## What you can do with it

1. **Open huge files instantly** — Inspect multi-gigabyte CSV and Parquet datasets without waiting for Excel to hang.
2. **Spot data issues visually** — Surface nulls, schema mismatches, duplicates, outliers, and formatting drift right away.
3. **Clean without scripting** — Fix problems directly through an intuitive interface and export clean, reliable data you can trust.
