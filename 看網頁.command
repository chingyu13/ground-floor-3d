#!/bin/sh
# Double-click: rebuild the page and open it in the browser. Close this window to stop.
cd "$(dirname "$0")" && python3 build.py && cd site && (sleep 1; open http://localhost:8000) & 
cd "$(dirname "$0")/site" && python3 -m http.server 8000
