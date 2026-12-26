import os
import time
from datetime import datetime, timezone
from typing import List, Optional
from dotenv import load_dotenv
from google import genai
from google.genai import types
from pydantic import BaseModel

load_dotenv()

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))
MODEL_NAME = "gemini-3.5-flash-lite"


class ExtractedTask(BaseModel):
    title: str
    remind_at_iso: Optional[str] = None


class TaskList(BaseModel):
    tasks: List[ExtractedTask]


def _build_rules(now_local: datetime) -> str:
    return f"""
    You are a personal task assistant.
    Current local date and time: {now_local.isoformat()}

    Extract every actionable task from the user's message.
    Rules:
    - If the message is just casual chat, greetings, or thanks (e.g., "hi", "ok", "thanks"),
      return an empty list of tasks.
    - Make "title" short and clear (e.g., "Call Sarah", "Submit report").
    - If a date or time is mentioned (like "tomorrow at 9am" or "in 10 minutes"),
      calculate the exact date and time using the Current local date and time above,
      and return it in ISO-8601 format with timezone offset (e.g., 2026-12-21T09:00:00-08:00).
    - If no time or date is mentioned, set remind_at_iso to null.
    - If there are multiple tasks, return all of them.
    """


def _call_gemini_with_retry(contents, max_retries: int = 3):
    for attempt in range(1, max_retries + 1):
        try:
            return client.models.generate_content(
                model=MODEL_NAME,
                contents=contents,
                config=types.GenerateContentConfig(
                    response_mime_type="application/json",
                    response_schema=TaskList,
                    temperature=0.1,
                ),
            )
        except Exception as e:
            err_text = str(e)
            is_temporary = "503" in err_text or "429" in err_text or "UNAVAILABLE" in err_text
            if is_temporary and attempt < max_retries:
                time.sleep(2 ** attempt)  # wait 2s, then 4s
                continue
            raise


def _format_tasks(result: TaskList, now_local: datetime) -> List[dict]:
    cleaned_tasks = []
    now_utc = datetime.now(timezone.utc)

    for item in result.tasks:
        title = (item.title or "").strip()[:120]
        if not title:
            continue

        remind_utc = None
        remind_display = "No reminder time set — include a time to set an alarm"

        if item.remind_at_iso:
            try:
                iso_str = item.remind_at_iso.replace("Z", "+00:00")
                dt = datetime.fromisoformat(iso_str)
                if dt.tzinfo is None:
                    dt = dt.replace(tzinfo=now_local.tzinfo)

                dt_utc = dt.astimezone(timezone.utc)

                if dt_utc < now_utc:
                    remind_utc = None
                    remind_display = "⚠️ Time already passed — saved without alarm"
                else:
                    remind_utc = dt_utc.strftime("%Y-%m-%d %H:%M:%S")
                    remind_display = dt_utc.astimezone().strftime("%b %d at %I:%M %p")
            except ValueError:
                remind_display = "⚠️ Could not read date/time — saved without alarm"

        cleaned_tasks.append({
            "title": title,
            "remind_at_utc": remind_utc,
            "remind_display": remind_display,
        })

    return cleaned_tasks


def extract_tasks(user_text: str) -> List[dict]:
    now_local = datetime.now().astimezone()
    prompt = f'{_build_rules(now_local)}\n\nUser message: "{user_text}"'
    response = _call_gemini_with_retry(prompt)
    if not response.parsed:
        return []
    return _format_tasks(response.parsed, now_local)


def extract_tasks_from_audio(audio_bytes: bytes, mime_type: str = "audio/ogg") -> List[dict]:
    now_local = datetime.now().astimezone()
    prompt = f"{_build_rules(now_local)}\n\nListen to the attached voice note and extract all tasks."
    audio_part = types.Part.from_bytes(data=audio_bytes, mime_type=mime_type)
    response = _call_gemini_with_retry([audio_part, prompt])
    if not response.parsed:
        return []
    return _format_tasks(response.parsed, now_local)