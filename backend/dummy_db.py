from __future__ import annotations

from typing import Any


DUMMY_DATABASE = {
    "jira_tickets": {
        "JIRA-123": {
            "title": "Login bug",
            "status": "open",
            "assignee": "Kurosh",
            "priority": "high",
        }
    },
    "services": {
        "payment-service": {
            "status": "healthy",
            "version": "1.2.0",
            "owner": "platform team",
        }
    },
    "users": {
        "Kurosh": {
            "role": "full-stack developer",
            "team": "A2UI POC",
        }
    },
}


def build_a2ui_response(query: str) -> dict[str, Any]:
    normalized_query = " ".join(query.lower().split())

    if "jira-123" in normalized_query:
        ticket = DUMMY_DATABASE["jira_tickets"]["JIRA-123"]
        return _build_jira_card(ticket)

    if "payment-service" in normalized_query:
        service = DUMMY_DATABASE["services"]["payment-service"]
        return _build_service_card(service)

    if "find user" in normalized_query and "kurosh" in normalized_query:
        user = DUMMY_DATABASE["users"]["Kurosh"]
        return _build_user_card(user)

    return _build_not_found_card(query)


def _build_jira_card(ticket: dict[str, str]) -> dict[str, Any]:
    return {
        "type": "Card",
        "props": {"title": "JIRA-123"},
        "children": [
            {
                "type": "StatusBadge",
                "props": {"label": "Open", "variant": "warning"},
            },
            {
                "type": "KeyValueList",
                "props": {
                    "items": [
                        {"label": "Title", "value": ticket["title"]},
                        {"label": "Assignee", "value": ticket["assignee"]},
                        {"label": "Priority", "value": ticket["priority"].title()},
                    ]
                },
            },
        ],
    }


def _build_service_card(service: dict[str, str]) -> dict[str, Any]:
    return {
        "type": "Card",
        "props": {"title": "payment-service"},
        "children": [
            {
                "type": "StatusBadge",
                "props": {"label": "Healthy", "variant": "success"},
            },
            {
                "type": "KeyValueList",
                "props": {
                    "items": [
                        {"label": "Version", "value": service["version"]},
                        {"label": "Owner", "value": service["owner"]},
                    ]
                },
            },
        ],
    }


def _build_user_card(user: dict[str, str]) -> dict[str, Any]:
    return {
        "type": "Card",
        "props": {"title": "Kurosh"},
        "children": [
            {
                "type": "StatusBadge",
                "props": {"label": "Full-stack developer", "variant": "info"},
            },
            {
                "type": "KeyValueList",
                "props": {
                    "items": [
                        {"label": "Role", "value": user["role"]},
                        {"label": "Team", "value": user["team"]},
                    ]
                },
            },
        ],
    }


def _build_not_found_card(query: str) -> dict[str, Any]:
    return {
        "type": "Card",
        "props": {"title": "Nothing matched"},
        "children": [
            {
                "type": "Text",
                "props": {
                    "value": (
                        f'No dummy record matched "{query}". Try JIRA-123, '
                        "payment-service, or Find user Kurosh."
                    )
                },
            }
        ],
    }
