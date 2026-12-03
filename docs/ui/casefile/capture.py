"""Run the shared specimen capture from the review directory."""
from pathlib import Path
import runpy

if __name__ == '__main__':
    runpy.run_path(str(Path(__file__).resolve().parents[3]/'scripts/casefile-capture.py'),
                   run_name='__main__')
