from __future__ import annotations

from typing import Any

from mcp.server.fastmcp import FastMCP

from dummy_db import build_a2ui_response


__all__ = ["mcp", "check_database"]


mcp: FastMCP = FastMCP("A2UI POC", json_response=True, streamable_http_path="/")


@mcp.tool(
    name="check_database",
    description="Check the dummy database and return an A2UI node.",
)
async def check_database(query: str) -> dict[str, Any]:
    return build_a2ui_response(query)
