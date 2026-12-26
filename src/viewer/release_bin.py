"""Self-contained GLB writer for a Blender re-export.

The workstation internally saves a shared binary base plus differences. This
writer needs no historical version. It reuses byte-identical data only. Offsets
can differ from those in the release file without changing any mesh.
"""
import hashlib
import os
import shutil
import struct
import tempfile
from pathlib import Path

class FullBIN:
    def __init__(self, folder):
        self.folder = Path(folder)
        self.offsets = {}
        self.data = tempfile.TemporaryFile(dir=self.folder)
        self.sealed = False

    def tell(self):
        return self.data.tell()

    def write(self, block):
        if self.sealed:
            raise ValueError('Buffer is sealed')
        return self.data.write(block)

    def store(self, block):
        key = (len(block), hashlib.sha256(block).digest())
        if key in self.offsets:
            return self.offsets[key]
        self.write(b'\0' * (-self.tell() % 4))
        at = self.tell()
        self.write(block)
        self.offsets[key] = at
        return at

    def close(self):
        self.data.flush()
        self.sealed = True

    def finish(self, header, length):
        if not self.sealed or length != self.tell():
            raise ValueError('Incomplete binary buffer')
        if struct.unpack_from('<I',header,8)[0] != len(header)+length:
            raise ValueError('Incorrect GLB size')
        self.data.seek(0)
        tmp = None
        try:
            with tempfile.NamedTemporaryFile(dir=self.folder, delete=False, suffix='.glb.part') as out:
                tmp = Path(out.name)
                out.write(header)
                shutil.copyfileobj(self.data, out, 1024**2)
            if tmp.stat().st_size != len(header)+length:
                raise ValueError('Short GLB write')
            os.replace(tmp, self.folder/'campus.glb')
        finally:
            self.data.close()
            if tmp is not None:
                tmp.unlink(missing_ok=True)
