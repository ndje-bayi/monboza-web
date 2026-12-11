from fastapi import FastAPI, Request, status
from fastapi.staticfiles import StaticFiles 
from fastapi.responses import RedirectResponse, JSONResponse
from fastapi.exceptions import RequestValidationError
from starlette.exceptions import HTTPException as StarletteHTTPException

from endpoints import *
from templates.template import templates

app = FastAPI(
    title="MonBoza", 
    description="MonBoza Web Application", 
    version="1.0.0"
)

app.mount("/static", StaticFiles(directory="static"), name="static")
app.mount("/templates", StaticFiles(directory="templates"), name="templates")

app.include_router(market_place)
app.include_router(authentication)

@app.get('/')
async def home(request:Request):
    return RedirectResponse(
        url=request.url_for('market_place')
    )


@app.exception_handler(StarletteHTTPException)
async def custom_http_exception_handler(request: Request, exc: StarletteHTTPException):
    if exc.status_code == status.HTTP_404_NOT_FOUND:
        return templates.TemplateResponse(
            request=request,
            name="page_404.html",
            status_code=status.HTTP_404_NOT_FOUND,
        )

    return JSONResponse(
        status_code=exc.status_code,
        content={"detail": exc.detail},
    )

@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request: Request, exc: RequestValidationError):
    return templates.TemplateResponse(
        request=request,
        name="page_404.html",
        status_code=status.HTTP_404_NOT_FOUND,
    )

