"""
Collects GitHub activity for the start page's "Patch notes" panel.

  python tools/github_activity.py
  python tools/github_activity.py --local avalon-os=D:/path/to/avalon-os   (also read a private repo's local clone)

Writes assets/data/activity.json:
  calendar  last 26 weeks of contributions (one entry per day)
  stats     contributions in the last year, current streak, active days
  notes     latest commits from your public repositories, plus the private ones
            listed in PRIVATE_REPOS (shown with their version and a link to the site)
A GitHub Action (.github/workflows/activity.yml) runs this every day, so the
panel stays fresh without anyone touching it. Standard library only.

Where the data comes from:
  * Public repos and the calendar: GitHub's API. With GITHUB_TOKEN set (the Action sets it)
    the calendar comes from GitHub's GraphQL API; without it, from the public
    github-contributions-api.jogruber.de mirror.
  * Private repos: PRIVATE_REPOS_TOKEN (a fine-grained, read-only token saved as an
    Actions secret; see the README), or a local clone given with --local. If neither is
    available, the private notes from the previous run are kept, so they never vanish.
"""
import datetime as dt
import json
import os
import pathlib
import re
import subprocess
import sys
import urllib.request

USER = 'AlexPaisDev'
OUT = pathlib.Path(__file__).resolve().parent.parent / 'assets' / 'data' / 'activity.json'
TOKEN = os.environ.get('GITHUB_TOKEN')
PRIVATE_TOKEN = os.environ.get('PRIVATE_REPOS_TOKEN')
WEEKS = 26          # columns in the calendar
NOTES = 6           # commit messages kept (the page shows the first 4)
PER_REPO = 2        # at most this many per repository, so one busy project doesn't fill the list
SKIP_REPOS = {USER}  # profile README repo: only bot "summary card" commits

# Private repositories: their code can't be opened, so each note links to the site instead.
PRIVATE_REPOS = {
    'avalon-os': {
        'label': 'Avalon OS',
        'link': 'software/#arcade',                    # relative to the start page
        'hide': ('sniper', 'pump.fun', 'solana'),     # commits mentioning these stay off the site
    },
}

VERSION = re.compile(r'\s*\((\d+\.\d+(?:\.\d+)?)\)\s*$')   # "Hearth talks to Wi-Fi plugs (2.3)"


def get(url, body=None, token=None):
    headers = {'User-Agent': 'alexpaisdev-site', 'Accept': 'application/json'}
    token = token or (TOKEN if 'api.github.com' in url else None)
    if token:
        headers['Authorization'] = f'Bearer {token}'
    data = json.dumps(body).encode() if body else None
    with urllib.request.urlopen(urllib.request.Request(url, data, headers), timeout=30) as r:
        return json.load(r)


def note(repo, date, message, url, private=False):
    """One patch note; a trailing "(2.8)" in the message becomes its version."""
    message = message.split('\n')[0].strip()
    n = {'repo': repo, 'date': date}
    m = VERSION.search(message)
    if m:
        n['version'] = m.group(1)
        message = message[:m.start()]
    n['message'] = message[:90] + ('…' if len(message) > 90 else '')
    n['url'] = url
    if private:
        n['private'] = True
    return n


def contribution_days():
    """{'YYYY-MM-DD': count} for about the last year."""
    if TOKEN:
        q = ('query($u:String!){user(login:$u){contributionsCollection{contributionCalendar{'
             'weeks{contributionDays{date contributionCount}}}}}}')
        res = get('https://api.github.com/graphql', {'query': q, 'variables': {'u': USER}})
        weeks = res['data']['user']['contributionsCollection']['contributionCalendar']['weeks']
        return {d['date']: d['contributionCount'] for w in weeks for d in w['contributionDays']}
    res = get(f'https://github-contributions-api.jogruber.de/v4/{USER}?y=last')
    return {d['date']: d['count'] for d in res['contributions']}


def public_notes():
    repos = [r for r in get(f'https://api.github.com/users/{USER}/repos?sort=pushed&per_page=8')
             if not r['fork'] and r['name'] not in SKIP_REPOS]
    notes = []
    for repo in repos[:6]:
        for c in get(f"https://api.github.com/repos/{USER}/{repo['name']}/commits?author={USER}&per_page={PER_REPO}"):
            notes.append(note(repo['name'], c['commit']['author']['date'][:10], c['commit']['message'], c['html_url']))
    return notes


def private_commits(name, local):
    """[(date, message), …] newest first, or None when the repo can't be read right now."""
    if PRIVATE_TOKEN:
        commits = get(f'https://api.github.com/repos/{USER}/{name}/commits?per_page=30', token=PRIVATE_TOKEN)
        return [(c['commit']['author']['date'][:10], c['commit']['message']) for c in commits]
    if name in local:
        for ref in ('origin/main', 'origin/HEAD', 'HEAD'):
            r = subprocess.run(['git', '-C', local[name], 'log', ref, '-n', '30', '--date=short', '--format=%ad%x09%s'],
                               capture_output=True, text=True, encoding='utf8')
            if r.returncode == 0 and r.stdout.strip():
                return [tuple(line.split('\t', 1)) for line in r.stdout.strip().splitlines()]
    return None


def private_notes(local, previous):
    notes = []
    for name, cfg in PRIVATE_REPOS.items():
        commits = private_commits(name, local)
        if commits is None:      # nothing to read: keep what the last run found
            notes += [n for n in previous if n.get('private') and n['repo'] == cfg['label']]
            continue
        shown = [(d, m) for d, m in commits if not any(w in m.lower() for w in cfg['hide'])]
        notes += [note(cfg['label'], d, m, cfg['link'], private=True) for d, m in shown[:PER_REPO]]
    return notes


def main():
    local = dict(arg.split('=', 1) for arg in sys.argv[2::2] if '=' in arg) if '--local' in sys.argv else {}
    previous = json.loads(OUT.read_text(encoding='utf8')).get('notes', []) if OUT.exists() else []

    days = contribution_days()
    today = dt.date.today()
    # calendar starts on a Sunday so each column is one week, like GitHub's
    start = today - dt.timedelta(days=(today.weekday() + 1) % 7 + 7 * (WEEKS - 1))
    calendar = [{'date': str(start + dt.timedelta(i)), 'count': days.get(str(start + dt.timedelta(i)), 0)}
                for i in range((today - start).days + 1)]
    year = [days.get(str(today - dt.timedelta(i)), 0) for i in range(365)]
    streak, i = 0, 0 if year[0] else 1          # a streak still counts if today has nothing yet
    while i < len(year) and year[i]:
        streak, i = streak + 1, i + 1

    notes = public_notes() + private_notes(local, previous)
    notes.sort(key=lambda n: n['date'], reverse=True)
    data = {
        'user': USER,
        'updated': today.isoformat(),
        'stats': {'year': sum(year), 'streak': streak, 'activeDays': sum(1 for n in year if n), 'best': max(year)},
        'calendar': calendar,
        'notes': notes[:NOTES],
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(data, ensure_ascii=False, indent=1) + '\n', encoding='utf8')
    private = sum(1 for n in data['notes'] if n.get('private'))
    print(f"wrote {OUT.name}: {data['stats']}, {len(data['notes'])} notes ({private} from private repos)")


if __name__ == '__main__':
    main()
