# dmgbuild settings. The arrow in mac-install.svg is centered at (280, 118).
stage = defines["stage"]
# LZMA. Much smaller than the default, ULFO, but only opens on macOS 10.15+.
format = "ULMO"
files = [stage + "/Elizabeats.app"]
symlinks = {"Applications": "/Applications"}
icon = "assets/icon.icns"
background = stage + "/background.png"
window_rect = ((160, 160), (560, 300))
icon_size = 100
text_size = 14
icon_locations = {"Elizabeats.app": (122, 118), "Applications": (438, 118)}
