import openai
from core.config.settings import settings

async def call_llm(prompt: str, model: str = "gpt-4o-mini", temperature: int = 0):
    client = openai.AsyncOpenAI(api_key=settings.OPENAI_API_KEY)
    response = await client.chat.completions.create(
        model=model,
        messages=[{"role": "user", "content": prompt}],
        temperature=temperature
    )
    return response.choices[0].message.content.strip()
