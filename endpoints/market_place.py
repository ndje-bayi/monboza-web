from fastapi import  Request, Depends
from fastapi.responses import HTMLResponse

from templates.template import templates
from locales.translation import get_translator, Translator
from .router import LangRouter

market_place = LangRouter(prefix='/market_place', tags=['Market Place'])

translations = get_translator('market_place')

@market_place.get("/", name='market_place', response_class=HTMLResponse)
async def get_market_place(request: Request, t: Translator = Depends(translations)):
    return templates.TemplateResponse(
        request = request,
        name = "market_place.html",
        context = {
            "page_title": "Market Place", 
            "t":t, 
            'page_description':t.render('page_description')
        }
    )