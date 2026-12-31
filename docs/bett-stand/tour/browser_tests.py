"""Build the tour for testing and run the browser checks: `npm run test:browser`.

Needs Python Playwright with Chromium, and the Unity project for the models
(WHIMSY_UNITY, or a Whimsylabs-Main folder next to this repository). The
build uses a stand-in form address, which smoke.py intercepts, and writes
only to preview/. It never touches the published copy in public/bett-stand.
"""
import os
import subprocess
import sys

env = {**os.environ, 'REACT_APP_FORM_SCRIPT_URL': 'https://sheet.example/exec'}
steps = [['node', 'tour/build.mjs'], [sys.executable, 'tour/smoke.py'], [sys.executable, 'tour/guide_test.py']]
for step in steps:
    print('>', ' '.join(step), flush=True)
    done = subprocess.run(step, env=env, shell=step[0] == 'node' and os.name == 'nt')
    if done.returncode:
        sys.exit(f'{step[-1]} failed')
print('browser checks OK')
