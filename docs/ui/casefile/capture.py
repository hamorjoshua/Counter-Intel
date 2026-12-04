"""Run the shared specimen capture from the review directory."""
from pathlib import Path
import runpy
import sys

if __name__ == '__main__':
    sys.path.insert(0,str(Path(__file__).resolve().parents[3]/'scripts'))
    runpy.run_path(str(Path(__file__).resolve().parents[3]/'scripts/casefile-capture.py'),
                   run_name='__main__')
