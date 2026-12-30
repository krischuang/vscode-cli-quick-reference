export interface Topic {
  id: string;
  title: string;
  html: string;
}

const wrap = (body: string) => `
<pre style="white-space:pre-wrap;font-family:var(--vscode-editor-font-family,monospace);font-size:13px;line-height:1.5;">${body}</pre>
`;

export const TOPICS: Topic[] = [
  {
    id: 'gitUndo',
    title: 'Git Undo Decision Tree',
    html: wrap(`Have I committed yet?
├── No  → git restore (unstaged) or git restore --staged (staged)
└── Yes → Is this branch shared with anyone else?
          ├── No  → git reset (soft/mixed/hard, depending on what you want to keep)
          └── Yes → git revert (never rewrite shared history)

git restore &lt;file&gt;                 # discard unstaged changes to a file
git restore --staged &lt;file&gt;        # unstage a file, keep the edits
git reset --soft HEAD~1            # undo last commit, keep changes staged
git reset --mixed HEAD~1           # undo last commit, keep changes unstaged (default)
git reset --hard HEAD~1            # undo last commit AND discard the changes — destructive
git revert &lt;commit&gt;                # make a new commit that undoes an old one — safe on shared branches

Resolving merge conflicts:
git merge main                      # or git pull — this is what triggers a conflict
git status                          # lists every file still marked as conflicted
# edit conflict markers (&lt;&lt;&lt;&lt;&lt;&lt;&lt; / ======= / &gt;&gt;&gt;&gt;&gt;&gt;&gt;), then:
git add &lt;file&gt;
git merge --continue                 # or: git rebase --continue
git merge --abort                    # or: git rebase --abort, to bail out entirely

Stashing:
git stash                          # shelve current changes
git stash pop                      # reapply the most recent stash and drop it
git stash list                     # see what's shelved`),
  },
  {
    id: 'ghCli',
    title: 'GitHub CLI (gh) Basics',
    html: wrap(`Repos:
gh repo create my-project --public --source=. --push
gh repo view --web
gh repo clone owner/name

Pull requests:
gh pr create --fill
gh pr status
gh pr checkout 123
gh pr merge 123 --squash --delete-branch

Issues:
gh issue create --title "Bug: X" --body "Steps to reproduce..."
gh issue list --label bug --state open
gh issue close 42

Releases and API:
gh release create v1.0 --title "v1.0" --notes "What changed..."
gh api repos/{owner}/{repo}/traffic/views
gh api repos/{owner}/{repo} --jq .stargazers_count`),
  },
  {
    id: 'pytest',
    title: 'pytest Patterns',
    html: wrap(`pytest                              # run everything discovered
pytest tests/test_file.py::test_fn  # one test function
pytest -k "reconcile and not slow"  # pick tests by name expression
pytest -x                           # stop at the first failure
pytest --lf                         # re-run only the tests that failed last time

Fixtures with teardown:
@pytest.fixture
def temp_file(tmp_path):
    f = tmp_path / "data.csv"
    f.write_text("a,b\\n1,2")
    yield f
    # runs after the test, even if it failed

Parametrize:
@pytest.mark.parametrize("input,expected", [(1, 2), (2, 4), (0, 0)])
def test_doubles(input, expected):
    assert input * 2 == expected

Mocking:
from unittest.mock import patch, MagicMock
@patch("mypackage.client.requests.get")
def test_calls_api_once(mock_get):
    mock_get.return_value = MagicMock(status_code=200, json=lambda: {"ok": True})
    mock_get.assert_called_once()`),
  },
  {
    id: 'regex',
    title: 'Regex Table',
    html: wrap(`^\\s*$                        Blank or whitespace-only line
\\d{4}-\\d{2}-\\d{2}             ISO dates (2026-12-30)
[\\w.+-]+@[\\w-]+\\.[\\w.-]+       A reasonably-good email match
(?&lt;=\\$)\\d+(\\.\\d{2})?         A dollar amount, without the $ itself
\\b(\\w+)\\s+\\1\\b                A duplicated word ("the the")
^#{1,6}\\s                     A Markdown heading
[A-Z]{2,}-\\d+                 Ticket IDs like PROJ-123

Gotchas:
- "." doesn't match newlines unless you pass re.DOTALL
- Greedy ".*" grabs too much — use ".*?" for the shortest match
- Unescaped . ( ) + * ? [ ] { } ^ $ | \\\\ all have special meaning`),
  },
  {
    id: 'shell',
    title: 'Shell One-Liners',
    html: wrap(`find . -mtime -1 -type f                                    # files modified in the last day
find . -type d -name "__pycache__" -exec rm -rf {} +         # delete all __pycache__ dirs
du -ah . | sort -rh | head -10                                # 10 largest files in a tree
tail -f app.log | grep --line-buffered ERROR                  # watch a log for a pattern
lsof -ti:8000 | xargs kill -9                                 # kill whatever's on a port
cat data.json | python3 -m json.tool                          # JSON-pretty-print from stdin
grep -rl "old" . | xargs sed -i '' 's/old/new/g'               # replace text across files (macOS)`),
  },
];

export const UPSELL_HTML = `
<hr style="margin-top:24px;border-color:var(--vscode-panel-border,#444);">
<p style="font-size:12px;opacity:0.75;margin-top:16px;">
  This panel covers the free core of
  <a href="https://kriskh.gumroad.com/l/glrrzp?utm_source=vscode_extension&utm_medium=extension&utm_campaign=quickref_panel">
  The CLI Developer's Quick-Reference Pack</a> — a 7-page PDF version of this same content, if you'd
  rather have it as a document too. No pressure either way; everything in this panel stays free and complete.
</p>
`;
