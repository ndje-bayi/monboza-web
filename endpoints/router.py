from genericpath import exists

from fastapi import APIRouter, Depends, HTTPException, Request
from pathlib import Path

class LangRouter(APIRouter):

    def __init__(self, *args, prefix: str = "", **kwargs):
        super().__init__(*args, prefix="", **kwargs)
        self.base_prefix = prefix
        self._language_folders = None

    def add_api_route(self, path, endpoint,  **kwargs):
        plain = self.base_prefix + path
        super().add_api_route(plain, endpoint, **kwargs)

        lang_kwargs = dict(kwargs)
        lang_kwargs["include_in_schema"] = False 
        super().add_api_route("/{lang}" + plain, endpoint, **lang_kwargs)
