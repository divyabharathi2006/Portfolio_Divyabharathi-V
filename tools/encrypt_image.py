#!/usr/bin/env python3
"""Encrypt a portrait into shared/portrait.enc.js (no image file ships with the site).

  python3 tools/encrypt_image.py photo.jpg                      # dev build: opens from file://, localhost, 127.0.0.1
  python3 tools/encrypt_image.py photo.jpg --hosts mysite.com www.mysite.com   # production: only those domains decrypt

How it works: the image is AES-256-GCM encrypted with a random key. That key is wrapped once per allowed
hostname (key derived from the hostname with PBKDF2). The browser derives the key from location.hostname,
unwraps the image key, decrypts in memory and paints it on a <canvas>. Copy the folder to another domain
and it will not decrypt.
"""
import argparse, base64, hashlib, io, json, os, sys
from PIL import Image
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

PEPPER = "dv-portrait-v1"   # must match shared/portrait.js
ITER = 120000
b64 = lambda b: base64.b64encode(b).decode()

ap = argparse.ArgumentParser()
ap.add_argument('image'); ap.add_argument('--hosts', nargs='*', default=['file', 'localhost', '127.0.0.1'])
ap.add_argument('--width', type=int, default=900); ap.add_argument('--quality', type=int, default=84)
ap.add_argument('--out', default=os.path.join(os.path.dirname(__file__), '..', 'shared', 'portrait.enc.js'))
a = ap.parse_args()

im = Image.open(a.image).convert('RGB')
if im.width > a.width: im = im.resize((a.width, round(im.height * a.width / im.width)), Image.LANCZOS)
buf = io.BytesIO(); im.save(buf, 'JPEG', quality=a.quality, optimize=True)

key = os.urandom(32); iv = os.urandom(12); salt = os.urandom(16); s = b64(salt)
data = AESGCM(key).encrypt(iv, buf.getvalue(), None)
wraps = {}
for h in a.hosts:
    wk = hashlib.pbkdf2_hmac('sha256', (h + PEPPER).encode(), salt, ITER, 32)
    wiv = os.urandom(12)
    hid = hashlib.sha256((h + s).encode()).hexdigest()[:16]
    wraps[hid] = b64(wiv) + '.' + b64(AESGCM(wk).encrypt(wiv, key, None))
payload = {'v': 1, 's': s, 'w': wraps, 'i': b64(iv), 'd': b64(data), 'm': 'image/jpeg', 'n': ITER}
with open(a.out, 'w') as f: f.write('window.__PORTRAIT=' + json.dumps(payload, separators=(',', ':')) + ';\n')
print('wrote', os.path.normpath(a.out), os.path.getsize(a.out) // 1024, 'KB for hosts:', ', '.join(a.hosts))
