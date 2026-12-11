from fastapi import APIRouter, Request
from fastapi.responses import HTMLResponse, RedirectResponse

from templates.template import templates

authentication = APIRouter(
    prefix='/authentication',
    tags=['authentication']
)

@authentication.get('/')
async def authentication_home(request:Request):
    return RedirectResponse(
        url=request.url_for('create_account')
    )

@authentication.get("/create-account", name='create_account', response_class=HTMLResponse)
def create_account(request: Request):
    return templates.TemplateResponse(
        request = request,
        name = "create_account.html"
    )