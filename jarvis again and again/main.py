import os
import eel
from engine.features import *
from engine.command import *

eel.init("www")

# Open the browser
os.system('start msedge.exe --app="http://127.0.0.1:5500/www/index.html"')

# Start Eel
eel.start('index.html', mode=None, host='localhost', block=True)