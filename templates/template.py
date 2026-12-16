from fastapi.templating import Jinja2Templates
from datetime import datetime

def get_copy_right()->str:
    BEGINNING = 2026
    current_year = datetime.now().year
    return f"{BEGINNING} - {current_year}" if current_year > BEGINNING else str(BEGINNING)

templates = Jinja2Templates(directory="templates")
templates.env.globals.update(
    get_copy_right = get_copy_right
)