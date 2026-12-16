from fastapi import Request
from fastapi.responses import HTMLResponse, RedirectResponse

from templates.template import templates
from locales.translation import Translator

from .router import LangRouter

authentication = LangRouter(
    prefix='/authentication',
    tags=['authentication']
)

@authentication.get('/')
async def authentication_home(request:Request):
    return RedirectResponse(
        url=request.url_for('create_account')
    )

@authentication.get(
    "/create-account", 
    name='create_account',
    response_class=HTMLResponse)
async def create_account(request: Request):
    translator = Translator('authentication')
    await translator.set_language(request)
    return templates.TemplateResponse(
        request = request,
        name = "create_account.html",
        context = {
            "path":"/authentication/create-account",
            "t": translator,
            "form_purpose": translator.render('create_account'),
            "page_title": translator.render('create_account_page_title')
        }
    )