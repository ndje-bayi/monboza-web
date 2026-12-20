from functools import wraps
import json
from pathlib import Path

from fastapi import Request, HTTPException
from starlette.responses import HTMLResponse

import asyncio

class TranslationError(Exception):...

class Translator:

    def __init__(self, page:str):
        self._translations : dict = None
        self._page = page
        self._locale_folder = 'locales'
        self.lang = None
        self.to_js = None

    async def _set_data(self, path:Path):
        self._translations = json.loads( await asyncio.to_thread(
            path.read_text, encoding='utf-8')
        )
        self.to_js = self._translations.pop('js', {})

    async def _load_translation(self, lang):
        try:
            page_path = Path(self._locale_folder, self._page)
            if page_path.exists():
                lang_page_path = Path(self._locale_folder, self._page, f'{lang}.json')
                if lang_page_path.exists():
                    await self._set_data(lang_page_path)
                else:
                    await self._set_data(Path(self._locale_folder, self._page, 'en.json'))
        except FileNotFoundError:
            raise TranslationError

    def _parse_accept_language(self, value:str)->str:
        prefs = []
        for part in value.split(","):
            piece = part.strip()
            if not piece:
                continue
            tag, *params = piece.split(";")
            q = 1.0
            for p in params:
                p = p.strip()
                if p.startswith("q="):
                    try:
                        q = float(p[2:])
                    except ValueError:
                        q = 0.0
            prefs.append((q, tag.strip().lower()))
        prefs.sort(key=lambda x: -x[0])
        for q, tag in prefs:
            if q <= 0:
                continue
            base = tag.split("-")[0]
            if Path('locales', self._page, f'{base}.json').exists():
                return base
        return 'en'     

    def render(self, entry:str, **kwargs)->str:
        if self._translations is not None:
            text : str = self._translations.get(entry, '')
            return text.format(**kwargs) if kwargs else text
        return entry

    async def set_language(self, request: Request) -> str:
        if lang := request.path_params.get('lang'):
            if not Path(self._locale_folder, self._page, f'{lang}.json').exists():
                raise HTTPException(404)
        lang = lang or (
            request.query_params.get("lang") or
            request.cookies.get("lang") or
            self._parse_accept_language(request.headers.get("accept-language", ""))
        )
        await self._load_translation(lang)
        self.lang = lang

def get_translator(page:str) -> Translator:
    async def wrapper(request: Request) -> Translator:
        translator = Translator(page)
        await translator.set_language(request)
        return translator
    return wrapper

        
