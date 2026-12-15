#!/usr/bin/env python3
"""刷新 data/releases.js 里的下载快照。

前端每次打开页面都会实时查询 GitHub Releases；本脚本只是「每日/手动」的兜底保鲜，
保证访客在 API 限流、网络不通等情况下仍能拿到接近最新的链接。
"""
import json, os, sys, datetime, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE_JS = os.path.join(ROOT, 'data', 'site.js')
OUT_JS = os.path.join(ROOT, 'data', 'releases.js')
TOKEN = os.environ.get('GITHUB_TOKEN', '')


def load_site():
    txt = open(SITE_JS, encoding='utf-8').read()
    prefix = 'window.SITE = '
    return json.loads(txt[len(prefix):].strip().rstrip(';'))


def api(url):
    req = urllib.request.Request(url, headers={
        'Accept': 'application/vnd.github+json',
        'User-Agent': 'whr0115-blog-snapshot',
        **({'Authorization': 'Bearer ' + TOKEN} if TOKEN else {}),
    })
    with urllib.request.urlopen(req, timeout=25) as r:
        return json.load(r)


def main():
    site = load_site()
    repos = sorted({c['repo'] for c in site['cards'] if c.get('repo')})
    out, failed = {}, []
    for full in repos:
        try:
            d = api('https://api.github.com/repos/%s/releases/latest' % full)
            apks = [a for a in d.get('assets', []) if a['name'].lower().endswith('.apk')]
            if not apks:
                failed.append(full + ' (无 APK)')
                continue
            apks.sort(key=lambda a: a.get('size', 0), reverse=True)
            a = apks[0]
            out[full] = dict(tag=d.get('tag_name'), name=a['name'],
                             url=a['browser_download_url'], size=a['size'],
                             published=d.get('published_at'))
            print('OK  ', full, d.get('tag_name'), a['name'])
        except Exception as ex:
            failed.append(full + ' (' + str(ex)[:80] + ')')
            print('FAIL', full, str(ex)[:100], file=sys.stderr)

    # 任何失败都保留旧快照，避免把有效链接清掉
    if failed and os.path.exists(OUT_JS):
        try:
            old = json.loads(open(OUT_JS, encoding='utf-8').read()[len('window.RELEASE_SNAPSHOTS = '):].strip().rstrip(';'))
            for k, v in old.get('repos', {}).items():
                out.setdefault(k, v)
        except Exception as ex:
            print('旧快照读取失败:', ex, file=sys.stderr)

    payload = dict(generatedAt=datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ'), repos=out)
    open(OUT_JS, 'w', encoding='utf-8').write(
        'window.RELEASE_SNAPSHOTS = %s;\n' % json.dumps(payload, ensure_ascii=False, indent=2))
    print('写入', OUT_JS, '| 仓库', len(out), '| 失败', len(failed))


if __name__ == '__main__':
    main()
