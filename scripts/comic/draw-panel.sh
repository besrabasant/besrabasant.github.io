#!/bin/bash
# Draw one comic panel: clean 3D render -> subject matte -> print pass.
# Usage: scripts/comic/draw-panel.sh <work-dir> "<scene>" "<what counts as the subject>"
# Needs a logged-in Codex CLI, ImageMagick and Python with NumPy + Pillow. Result: <work-dir>/panel.jpg
set -e
R=$(cd "$(dirname "$0")/../.." && pwd); mkdir -p "$1/matte"; W=$(cd "$1" && pwd)
gen() { timeout 280 codex exec --ephemeral --skip-git-repo-check -s workspace-write "$@" < /dev/null; }
P=$(node "$R/scripts/comic-panel-prompt.mjs" "$2")
cd "$W"
gen -i "$R/scripts/comic/character-sheet.jpg" -i "$R/scripts/comic/style-ref-interior.jpg" -i "$R/scripts/comic/style-ref-bike.jpg" -- "Use your built-in image generation tool to create exactly one full-bleed image. $P Copy the result to ./out.png in the current directory. Do not draw it with code." > log.txt 2>&1
cd matte
gen -i "$W/out.png" -- "Use your built-in image generation tool to EDIT the attached image into a compositing matte with pixel-exact alignment and identical framing: paint $3 flat pure white and everything else flat pure black. No greys, shading or outlines. Copy the result to ./out.png in the current directory. Do not draw it with code." > log.txt 2>&1
magick out.png -resize 1344x756^ -gravity center -extent 1344x756 -colorspace Gray matte.png
python3 "$R/scripts/comic/printpass.py" "$W/out.png" matte.png "$W/panel.jpg"
echo "$W/panel.jpg (check the matte: $W/matte/matte.png)"
