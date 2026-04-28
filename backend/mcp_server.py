from __future__ import annotations

import sys
from pathlib import Path

# Add backend to path for imports
sys.path.insert(0, str(Path(__file__).parent))

import tools  # type: ignore


# Expose the FastMCP instance as the ASGI app
# FastMCP instances are ASGI-compatible apps
mcp_app = tools.mcp
