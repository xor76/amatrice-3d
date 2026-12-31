"""Pack full-resolution surfaces and surveyed footprints by 48 m cell."""
from collections import defaultdict
import base64, gzip, hashlib, json, struct
from pathlib import Path
import numpy as np

def encode(b):
    return base64.b64encode(gzip.compress(b, 6, mtime=0)).decode()

def generate(houses):
    blob = gzip.decompress(base64.b64decode(Path('data').read_bytes()))
    cells = defaultdict(list)
    for house in houses:
        if house[0] == 438743996:  # dedicated Sant'Agostino mesh
            continue
        points = np.array(house[2])
        x, z = (points.min(0) + points.max(0)) / 2
        cells[int(z//48)*11 + int(x//48)].append(house)
    faces = np.frombuffer(blob, np.uint8, offset=512*288).reshape(-1,9)
    x,z = (faces[:,i].astype(int)+256*faces[:,i+1].astype(int) for i in [0,2])
    ids = z//48*11+x//48
    # Ground and skyline context from the highest horizontal face.
    heights = np.zeros((288,512),dtype=np.uint8)
    top = faces[:,5]==0
    np.maximum.at(heights,(z[top],x[top]),faces[top,4])
    collision = np.frombuffer(blob, np.uint8, count=512*288).reshape(288,512)
    for buildings in cells.values():
        for _,h,p,_ in buildings:
            lo,hi=np.floor(np.min(p,axis=0)).astype(int),np.ceil(np.max(p,axis=0)).astype(int)
            area=np.s_[lo[1]:hi[1]+1,lo[0]:hi[0]+1]
            heights[area][collision[area]==h+2]=h
    directory = Path('tiles')
    directory.mkdir(exist_ok=True)
    links = []
    for key in range(66):
        header = json.dumps(cells[key],separators=(',',':')).encode()
        raw = struct.pack('<I',len(header))+header+faces[ids==key].tobytes()
        payload = gzip.compress(raw, 6, mtime=0)
        filename = f'{key}-{hashlib.sha256(payload).hexdigest()[:12]}.bin'
        (directory/filename).write_bytes(payload)
        links.append(filename)
    return encode(blob[:512*288]+heights.tobytes()),json.dumps(links)
