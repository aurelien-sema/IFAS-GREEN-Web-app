from fastapi import APIRouter, HTTPException
import requests
import os
from dotenv import load_dotenv

load_dotenv()

router = APIRouter()

OPENWEATHER_API_KEY = os.getenv("OPENWEATHER_API_KEY", "")

@router.get("/api/weather")
def get_weather(lat: float = None, lon: float = None, city: str = "Douala"):
    """
    Récupère la météo depuis OpenWeatherMap.
    Utilise lat/lon si fournis, sinon utilise la ville (Douala par défaut).
    """
    if not OPENWEATHER_API_KEY or OPENWEATHER_API_KEY == "votre_cle_openweather_ici":
        # Mode développement (Placeholder data)
        return {
            "temperature": 28.5,
            "condition": "Ensoleillé",
            "humidity": 78,
            "wind_speed": 12.5,
            "place": "Douala (Simulation)",
            "forecast": [
                {"day": "Demain", "temp": 29},
                {"day": "Dans 2 j", "temp": 28},
                {"day": "Dans 3 j", "temp": 30}
            ]
        }
        
    try:
        if lat and lon:
            url = f"https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&appid={OPENWEATHER_API_KEY}&units=metric&lang=fr"
        else:
            url = f"https://api.openweathermap.org/data/2.5/weather?q={city}&appid={OPENWEATHER_API_KEY}&units=metric&lang=fr"
            
        response = requests.get(url)
        data = response.json()
        
        if response.status_code != 200:
            raise HTTPException(status_code=400, detail=data.get("message", "Erreur météo"))
            
        return {
            "temperature": round(data["main"]["temp"], 1),
            "condition": data["weather"][0]["description"].capitalize(),
            "humidity": data["main"]["humidity"],
            "wind_speed": round(data["wind"]["speed"] * 3.6, 1), # m/s to km/h
            "place": data["name"]
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
