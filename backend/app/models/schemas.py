from __future__ import annotations

from pydantic import BaseModel, Field


class FileInput(BaseModel):
    name: str = Field(min_length=1)
    size: int = Field(gt=0)
    value: int = Field(ge=0)


class StorageRequest(BaseModel):
    files: list[FileInput]
    capacity: int = Field(gt=0)


class EdgeInput(BaseModel):
    source: str = Field(min_length=1)
    target: str = Field(min_length=1)
    weight: int = Field(gt=0)


class MstRequest(BaseModel):
    nodes: list[str]
    edges: list[EdgeInput]


class SearchRequest(BaseModel):
    text: str
    pattern: str


class HuffmanRequest(BaseModel):
    text: str
