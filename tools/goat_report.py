#!/usr/bin/env python3
"""每日一撕：從 GoatCounter 讀數據，印出某一天（台灣時間）的摘要 JSON。
用法：python3 tools/goat_report.py [YYYY-MM-DD] [--since YYYY-MM-DD]
API 金鑰由執行環境的網路代理自動帶入，程式裡不放任何金鑰。"""
import json, sys, urllib.request, urllib.error, urllib.parse, datetime as dt

BASE = 'https://yv002266.goatcounter.com/api/v0'
TZ = dt.timezone(dt.timedelta(hours=8))

def get(path, **q):
    url = f'{BASE}/{path}?' + urllib.parse.urlencode(q)
    req = urllib.request.Request(url, headers={'Content-Type': 'application/json'})
    for i in range(4):  # 剛開機時代理可能還沒帶上金鑰，第一次會 404/401，稍等重試
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                return json.load(r)
        except urllib.error.HTTPError as e:
            if e.code not in (401, 403, 404) or i == 3: raise
            __import__('time').sleep(15)

def rng(d0, d1):
    a = dt.datetime.combine(d0, dt.time(), TZ).astimezone(dt.timezone.utc)
    b = dt.datetime.combine(d1 + dt.timedelta(days=1), dt.time(), TZ).astimezone(dt.timezone.utc)
    f = lambda t: t.strftime('%Y-%m-%dT%H:%M:%SZ')
    return {'start': f(a), 'end': f(b)}

def summary(d0, d1, devices=False):
    r = rng(d0, d1)
    hits = get('stats/hits', limit=100, **r)['hits']
    c = {h['path']: h['count'] for h in hits}
    web, app = c.get('/web', 0), c.get('/app', 0)
    other_pages = {p: n for p, n in c.items() if p.startswith('/') and p not in ('/web', '/app')}
    tarot = {p[6:]: n for p, n in c.items() if p.startswith('tarot/')}
    ev = lambda k: c.get(k, 0)
    visitors = web + app + sum(other_pages.values())
    tears = ev('tear') + ev('tear-yesterday')
    refs = [(x.get('name') or '(直接開啟)', x['count']) for x in get('stats/toprefs', **r)['stats']]
    def top(kind):
        try: return [(x.get('name') or '?', x['count']) for x in get(f'stats/{kind}', limit=6, **r)['stats']]
        except Exception as e: return str(e)
    return {
        'range': f'{d0}~{d1}' if d0 != d1 else str(d0),
        'visitors': visitors, 'web': web, 'app_home_screen': app, 'other_pages': other_pages,
        'app_ratio': round(app / visitors, 3) if visitors else None,
        'tear_yesterday': ev('tear-yesterday'), 'tear': ev('tear'),
        'tear_rate': round(tears / visitors, 3) if visitors else None,
        'tarot_draws': sum(tarot.values()), 'tarot_top': sorted(tarot.items(), key=lambda x: -x[1])[:5],
        'share_open': ev('share'), 'share_link': ev('share-link'), 'share_image': ev('share-image'),
        'install_open': ev('install-open'), 'copy_widget': ev('copy-widget'),
        'other_events': {p: n for p, n in c.items() if not p.startswith('/') and not p.startswith('tarot/') and p not in
                         ('tear', 'tear-yesterday', 'share', 'share-link', 'share-image', 'install-open', 'copy-widget')},
        'refs': refs,
        # 裝置與地區：GoatCounter 依 UTC 整天計，而且含事件次數，只能看比例
        **({'systems_ratio_only': top('systems'), 'locations_ratio_only': top('locations')} if devices else {}),
    }

if __name__ == '__main__':
    args = sys.argv[1:]
    since = None
    if '--since' in args:
        i = args.index('--since'); since = dt.date.fromisoformat(args[i + 1]); del args[i:i + 2]
    day = dt.date.fromisoformat(args[0]) if args else dt.datetime.now(TZ).date()
    out = {'day': summary(day, day), 'prev_day': summary(day - dt.timedelta(days=1), day - dt.timedelta(days=1))}
    if since: out['since'] = summary(since, day, devices=True)
    print(json.dumps(out, ensure_ascii=False, indent=1))
