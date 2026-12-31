"""Shared set-up for the browser scripts that open the website copy of the tour."""
import os
import socket
import subprocess
from contextlib import contextmanager
from pathlib import Path

# The exported sheets, which the website copy fetches as separate files.
SHEETS = sorted(p.stem + '.webp' for p in Path('posters').glob('*.html') if p.stem != 'index')
GPU = ['--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']


@contextmanager
def served():
    """Serve preview/site on a free port and give the tour's address."""
    with socket.socket() as s:
        s.bind(('127.0.0.1', 0))
        port = s.getsockname()[1]
    server = subprocess.Popen(['node', 'tour/serve.mjs'], env={**os.environ, 'PORT': str(port)},
                              stdout=subprocess.PIPE, text=True)
    try:
        server.stdout.readline()  # the server prints its address once it listens
        yield f'http://127.0.0.1:{port}/bett/tour/'
    finally:
        server.terminate()
