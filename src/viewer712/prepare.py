"""从同一发行版本的离线包准备静态网站。仅使用 Python 标准库。"""
import argparse
import base64
import hashlib
import json
from pathlib import Path
import re
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent


def check(ok, message):
    if not ok:
        raise SystemExit(message)


def digest(data):
    return hashlib.sha256(data).hexdigest()


def file_hash(path):
    h = hashlib.sha256()
    with path.open('rb') as src:
        for chunk in iter(lambda: src.read(1048576), b''):
            h.update(chunk)
    return h.hexdigest()


def install(path, data, expected):
    check(digest(data) == expected, '数据校验失败 ' + path.name)
    check(not path.is_symlink(), '拒绝写入链接 ' + str(path))
    if path.exists():
        check(path.is_file() and file_hash(path) == expected,
              '已有不同内容，请改用空输出目录 ' + str(path))
        return
    with path.open('xb') as dst:
        dst.write(data)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--archive', type=Path, default=ROOT / 'Danyang-offline.zip')
    parser.add_argument('--out', type=Path, default=ROOT / 'build' / 'v712')
    args = parser.parse_args()
    model = json.loads((HERE / 'model.json').read_bytes())
    check(args.archive.is_file(), '请先下载 Danyang-offline.zip 或指定 --archive')
    check(file_hash(args.archive) == model['zip'], '离线包版本不匹配或文件损坏')
    page = (ROOT / 'index.html').read_bytes()
    check(digest(page) == model['html'], '网页与数据版本不匹配')
    directory = args.out / 'stream712'
    check(not args.out.is_symlink() and not directory.is_symlink(), '请指定一个独立目录')
    directory.mkdir(parents=True, exist_ok=True)

    def chunk(name, data):
        check(re.fullmatch('[a-f0-9]{64}', name), '无效的分片名')
        install(directory / (name + '.bin'), data, name)

    with ZipFile(args.archive) as archive:
        name = 'campus-712.sdz'
        check(archive.getinfo(name).file_size == model['rawLength'], '基准数据长度错误')
        with archive.open(name) as src:
            for key, (start, length) in sorted(model['placements'].items(),
                                               key=lambda e: e[1][0]):
                src.seek(start)
                chunk(key, src.read(length))
        match = re.search(rb'id="sdzRevY" data-key="([a-f0-9]+)">([A-Za-z0-9+/=]+)<',
                          archive.read('index.html'))
        check(match and match[1].decode() == model['asset'], '找不到本版修订数据')
        chunk(model['asset'], base64.b64decode(match[2], validate=True))
    install(args.out / 'index.html', page, model['html'])
    install(args.out / 'LICENSE-three.txt', (HERE / 'LICENSE-three.txt').read_bytes(),
            model['license'])
    print('已校验并生成', len(model['placements']) + 1, '个数据文件和网页入口')
    print(args.out.resolve())


if __name__ == '__main__':
    main()
