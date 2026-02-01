"""
GenAI situation summary generation using Google Gemini
"""

import logging
import os
from typing import List, Dict, Any
from collections import Counter

import google.generativeai as genai

logger = logging.getLogger(__name__)


class SituationSummarizer:
    """Generate AI-powered situation summaries using Gemini"""

    def __init__(self):
        self.model_name = "models/gemini-1.5-flash"
        self.max_tokens = 400
        self.gemini_model = None

        api_key = os.getenv("GEMINI_API_KEY")
        if api_key:
            try:
                genai.configure(api_key=api_key)
                self.gemini_model = genai.GenerativeModel(self.model_name)
                logger.info("Gemini SituationSummarizer initialized")
            except Exception as e:
                logger.warning(f"Gemini init failed, fallback will be used: {e}")

    async def generate_summary(self, recent_events: List[Dict[str, Any]]) -> str:
        """
        Generate overall situation summary
        """
        try:
            if not recent_events:
                return "No active crisis events at this time. System monitoring ongoing."

            stats = self._analyze_events(recent_events)

            prompt = f"""You are a crisis management AI providing a situation summary for command center operators.

Current Situation:
- Total Active Events: {stats['total']}
- Escalated Events: {stats['escalated']}
- Average Severity: {stats['avg_severity']:.1f}/10
- Event Types: {', '.join(f"{k} ({v})" for k, v in stats['event_types'].most_common(3))}
- Affected Locations: {', '.join(stats['locations'][:4])}
- Misinformation Concerns: {stats['misinformation']}

Recent Events:
{self._format_events(recent_events[:5])}

Provide a concise 3–4 sentence executive summary for decision-makers.
Focus on threat level, critical events, and recommended actions.
"""

            # --- Gemini call ---
            if self.gemini_model:
                try:
                    response = self.gemini_model.generate_content(
                        prompt,
                        generation_config={
                            "max_output_tokens": self.max_tokens,
                            "temperature": 0.3,
                        },
                    )
                    if response.text:
                        return response.text.strip()
                except Exception as api_error:
                    logger.warning(f"Gemini API call failed, using fallback: {api_error}")

            return self._generate_fallback_summary(stats)

        except Exception as e:
            logger.error(f"Error generating summary: {e}")
            return self._generate_fallback_summary({"total": len(recent_events)})

    def _analyze_events(self, events: List[Dict[str, Any]]) -> Dict[str, Any]:
        total = len(events)
        escalated = sum(1 for e in events if e.get("escalated", False))
        misinformation = sum(1 for e in events if e.get("is_misinformation", False))

        severities = [e.get("final_severity", 0) for e in events]
        avg_severity = sum(severities) / len(severities) if severities else 0

        event_types = Counter(e.get("event_type", "unknown") for e in events)
        locations = list(set(e.get("location", "unknown") for e in events))

        return {
            "total": total,
            "escalated": escalated,
            "misinformation": misinformation,
            "avg_severity": avg_severity,
            "event_types": event_types,
            "locations": locations,
        }

    def _format_events(self, events: List[Dict[str, Any]]) -> str:
        formatted = []
        for i, event in enumerate(events, 1):
            formatted.append(
                f"{i}. {event.get('event_type','unknown').replace('_',' ').title()} "
                f"in {event.get('location','unknown')} "
                f"(Severity: {event.get('final_severity',0):.1f}/10"
                f"{', ESCALATED' if event.get('escalated') else ''})"
            )
        return "\n".join(formatted)

    def _generate_fallback_summary(self, stats: Dict[str, Any]) -> str:
        total = stats.get("total", 0)
        escalated = stats.get("escalated", 0)
        avg_severity = stats.get("avg_severity", 0)

        if total == 0:
            return "No active crisis events at this time. All systems operating normally."

        parts = []
        if avg_severity >= 7 or escalated > 0:
            parts.append(f"ELEVATED THREAT LEVEL: {total} events, {escalated} escalated")
        elif avg_severity >= 5:
            parts.append(f"MODERATE ACTIVITY: {total} events under monitoring")
        else:
            parts.append(f"LOW ACTIVITY: {total} minor events detected")

        if escalated:
            parts.append("Immediate attention required for escalated events")

        parts.append("Continue monitoring all channels")
        return ". ".join(parts) + "."
