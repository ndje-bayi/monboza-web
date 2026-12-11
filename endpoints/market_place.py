from fastapi import APIRouter, Request
from fastapi.responses import HTMLResponse
from templates.template import templates

market_place = APIRouter(prefix='/market_place', tags=['Market Place'])

@market_place.get("/", name='market_place', response_class=HTMLResponse)
def get_market_place(request: Request):
    return templates.TemplateResponse(
        request = request,
        name = "index.html",
        context = {"page_title": "Market Place"}
    )