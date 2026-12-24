#!/usr/bin/env python3
"""Rebuild the Mission Mussoorie 2027 app folder from mussoorie_part_XX_of_NN.txt files.

Usage:
  python restore.py                       # parts in current folder -> ./mussoorie_restored
  python restore.py --out my_app          # choose output folder
  python restore.py --zip mission-mussoorie-2027.zip       # also copy images (public/, src/assets/) from the original zip

Every file is checked against its SHA-256, so a wrong or missing piece is reported.
"""
import argparse, glob, hashlib, os, re, sys, zipfile

MARK = re.compile(r'<<<FILE path="([^"]+)" chars=(\d+) sha256=([0-9a-f]{64})>>>\n')

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--parts', default='.', help='folder holding atlas_part_*.txt')
    ap.add_argument('--out', default='mussoorie_restored')
    ap.add_argument('--zip', help='original zip, only used to copy image files')
    a = ap.parse_args()

    parts = sorted(glob.glob(os.path.join(a.parts, 'mussoorie_part_*_of_*.txt')))
    if not parts: sys.exit('No atlas_part_*.txt files found.')
    total = int(re.search(r'_of_(\d+)', parts[0]).group(1))
    if len(parts) != total: print(f'WARNING: found {len(parts)} parts, expected {total}')

    ok = bad = 0
    for p in parts:
        with open(p, encoding='utf-8', newline='') as fh: s = fh.read()
        pos = 0
        while True:
            m = MARK.search(s, pos)
            if not m: break
            path, n, sha = m.group(1), int(m.group(2)), m.group(3)
            body = s[m.end(): m.end() + n]
            if s[m.end() + n: m.end() + n + len('\n<<<END FILE>>>')] != '\n<<<END FILE>>>':
                print('BROKEN MARKER:', path); bad += 1; pos = m.end(); continue
            data = body.encode('utf-8')
            if hashlib.sha256(data).hexdigest() != sha:
                print('HASH MISMATCH:', path); bad += 1
            else: ok += 1
            dest = os.path.join(a.out, path)
            os.makedirs(os.path.dirname(dest) or '.', exist_ok=True)
            with open(dest, 'wb') as out: out.write(data)
            pos = m.end() + n

    if a.zip:
        with zipfile.ZipFile(a.zip) as z:
            for name in z.namelist():
                if name.lower().endswith(('.png', '.jpg', '.jpeg', '.ico')) and not name.startswith('.aistudio/'):
                    dest = os.path.join(a.out, name)
                    os.makedirs(os.path.dirname(dest), exist_ok=True)
                    with open(dest, 'wb') as out: out.write(z.read(name))
    print(f'Restored {ok} files OK, {bad} problems -> {a.out}')
    print('Next: cd', a.out, '&& npm install && npm run dev')

if __name__ == '__main__': main()
