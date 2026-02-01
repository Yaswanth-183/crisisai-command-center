"""
GenAI explanation generation using Google Gemini
"""

import logging
import os
from typing import Dict, Any

import google.generativeai as genai

logger = logging.getLogger(__name__)


class CrisisExplainer:
    """Generate AI-powered explanations for crisis events using Gemini"""

    def __init__(self):
        self.model_name = "models/gemini-1.5-flash"
        self.max_tokens = 300
        self.gemini_model = None

        api_key = os.getenv("GEMINI_API_KEY")
        if api_key:
            try:
                genai.configure(api_key=api_key)
                self.gemini_model = genai.GenerativeModel(self.model_name)
                logger.info("Gemini CrisisExplainer initialized")
            except Exception as e:
                logger.warning(f"Gemini init failed, fallback will be used: {e}")

    async def generate_explanation(
        self,
        event: Dict[str, Any],
        analysis: Dict[str, Any]
    ) -> str:
        try:
            prompt = f"""You are a crisis management AI assistant.

Event:
- Type: {event.get('event_type')}
- Location: {event.get('location')}
- Description: {event.get('description','N/A')}
- Base Severity: {event.get('severity',0):.1f}/10
- Confidence: {event.get('confidence',0):.0%}
- Source: {event.get('source','unknown')}

Analysis:
- Final Severity: {analysis.get('final_severity',0):.1f}/10
- Escalated: {'YES' if analysis.get('escalated') else 'NO'}
- Misinformation Detected: {'YES' if analysis.get('is_misinformation') else 'NO'}

Explain in 2–3 professional sentences why this event was escalated or not.
"""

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

            return self._generate_fallback_explanation(event, analysis)

        except Exception as e:
            logger.error(f"Error generating explanation: {e}")
            return self._generate_fallback_explanation(event, analysis)

    def _generate_fallback_explanation(
        self,
        event: Dict[str, Any],
        analysis: Dict[str, Any]
    ) -> str:
        event_type = event.get("event_type", "unknown")
        location = event.get("location", "unknown")
        final_severity = analysis.get("final_severity", 0)
        escalated = analysis.get("escalated", False)
        is_misinformation = analysis.get("is_misinformation", False)

        parts = []

        if final_severity >= 8:
            parts.append(f"High severity {event_type} detected in {location}")
        elif final_severity >= 5:
            parts.append(f"Moderate severity {event_type} detected in {location}")
        else:
            parts.append(f"Low severity {event_type} detected in {location}")

        if escalated:
            parts.append("The event was escalated due to potential impact")
        else:
            parts.append("The event does not currently require escalation")

        if is_misinformation:
            parts.append("Indicators of possible misinformation require verification")

        return ". ".join(parts) + "."
