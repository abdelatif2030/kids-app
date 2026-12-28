"""Shrinks an animated CC0 character: keeps only the named animations and drops the named nodes' meshes (hand-held props).
   python -I tools/prune_glb.py in.glb out.glb anim1,anim2 [drop_name_part,...]"""
import json, struct, sys


def main(src, dst, anims, drop=''):
    data = open(src, 'rb').read()
    n = struct.unpack('<I', data[12:16])[0]
    j = json.loads(data[20:20 + n])
    blob = data[20 + n + 8:]
    keep = set(anims.split(','))
    j['animations'] = [a for a in j['animations'] if a['name'] in keep]
    parts = [p for p in drop.split(',') if p]
    for node in j['nodes']:
        if 'mesh' in node and any(p.lower() in node.get('name', '').lower() for p in parts):
            del node['mesh']
            node.pop('skin', None)
    meshes = sorted({nd['mesh'] for nd in j['nodes'] if 'mesh' in nd})
    mmap = {m: i for i, m in enumerate(meshes)}
    j['meshes'] = [j['meshes'][m] for m in meshes]
    for nd in j['nodes']:
        if 'mesh' in nd:
            nd['mesh'] = mmap[nd['mesh']]
    used = set()
    for m in j['meshes']:
        for p in m['primitives']:
            used.update(p['attributes'].values())
            if 'indices' in p:
                used.add(p['indices'])
    for a in j['animations']:
        for s in a['samplers']:
            used.update((s['input'], s['output']))
    for s in j.get('skins', []):
        if 'inverseBindMatrices' in s:
            used.add(s['inverseBindMatrices'])
    amap = {a: i for i, a in enumerate(sorted(used))}
    j['accessors'] = [j['accessors'][a] for a in sorted(used)]
    for m in j['meshes']:
        for p in m['primitives']:
            p['attributes'] = {k: amap[v] for k, v in p['attributes'].items()}
            if 'indices' in p:
                p['indices'] = amap[p['indices']]
    for a in j['animations']:
        for s in a['samplers']:
            s['input'], s['output'] = amap[s['input']], amap[s['output']]
    for s in j.get('skins', []):
        if 'inverseBindMatrices' in s:
            s['inverseBindMatrices'] = amap[s['inverseBindMatrices']]
    views = sorted({a['bufferView'] for a in j['accessors']} | {i['bufferView'] for i in j.get('images', []) if 'bufferView' in i})
    vmap, out, newviews = {}, bytearray(), []
    for i, v in enumerate(views):
        bv = dict(j['bufferViews'][v])
        start = bv.get('byteOffset', 0)
        out += b'\0' * (-len(out) % 4)
        bv['byteOffset'] = len(out)
        out += blob[start:start + bv['byteLength']]
        newviews.append(bv)
        vmap[v] = i
    j['bufferViews'] = newviews
    for a in j['accessors']:
        a['bufferView'] = vmap[a['bufferView']]
    for i in j.get('images', []):
        if 'bufferView' in i:
            i['bufferView'] = vmap[i['bufferView']]
    out += b'\0' * (-len(out) % 4)
    j['buffers'] = [{'byteLength': len(out)}]
    text = json.dumps(j, separators=(',', ':')).encode()
    text += b' ' * (-len(text) % 4)
    total = 12 + 8 + len(text) + 8 + len(out)
    with open(dst, 'wb') as f:
        f.write(struct.pack('<4sII', b'glTF', 2, total) + struct.pack('<I4s', len(text), b'JSON') + text + struct.pack('<I4s', len(out), b'BIN\0') + out)
    print(dst, total // 1024, 'KB', 'meshes', [nd['name'] for nd in j['nodes'] if 'mesh' in nd])


main(*sys.argv[1:])
