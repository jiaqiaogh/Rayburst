import hashlib, struct, sys, subprocess, tempfile
from pathlib import Path
def fields(data):
    def varint(i):
        n = shift = 0
        while True:
            b = data[i]; i += 1
            n |= (b & 127) << shift
            if b < 128: return n, i
            shift += 7
    i = 0
    while i < len(data):
        tag, i = varint(i)
        if tag & 7 != 2: raise ValueError("unexpected protobuf field")
        n, i = varint(i)
        yield tag >> 3, data[i:i+n]
        i += n
raw = Path(sys.argv[1]).read_bytes()
assert raw[:8] == b"Cr24\x03\x00\x00\x00"
n = struct.unpack_from("<I", raw, 8)[0]
header = dict(fields(raw[12:12+n]))
proof = dict(fields(header[2]))
key, signature = proof[1], proof[2]
digest = hashlib.sha256(key).digest()[:16]
assert "".join(chr(97+int(c,16)) for c in digest.hex()) == "jfmmeeonljdlfmnaoclapbmafgbmnjdg"
assert dict(fields(header[10000]))[1] == digest
signed = b"CRX3 SignedData\x00" + struct.pack("<I", len(header[10000])) + header[10000] + raw[12+n:]
with tempfile.TemporaryDirectory() as d:
    p = Path(d)
    (p/"key.der").write_bytes(key)
    (p/"signature").write_bytes(signature)
    (p/"data").write_bytes(signed)
    subprocess.run(["openssl","dgst","-sha256","-keyform","DER","-verify",str(p/"key.der"),"-signature",str(p/"signature"),str(p/"data")],check=True)
