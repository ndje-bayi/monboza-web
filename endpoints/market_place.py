from fastapi import  Request
from fastapi.responses import HTMLResponse

from templates.template import templates
from .router import LangRouter

market_place = LangRouter(prefix='/market_place', tags=['Market Place'])

@market_place.get("/", name='market_place', response_class=HTMLResponse)
def get_market_place(request: Request):
    return templates.TemplateResponse(
        request = request,
        name = "market_place.html",
        context = {"page_title": "Market Place"}
    )