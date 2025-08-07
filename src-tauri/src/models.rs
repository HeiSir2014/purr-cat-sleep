use serde::{Deserialize, Serialize};
use chrono::{DateTime, Utc};
use uuid::Uuid;

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Alarm {
  pub id: String,
  pub time: String, // HH:MM format
  pub audio_type: String,
  pub enabled: bool,
  pub repeat: String, // none, daily, weekdays, weekends
  pub created_at: DateTime<Utc>,
}

impl Alarm {
  pub fn new(time: String, audio_type: String, enabled: bool, repeat: String) -> Self {
    Self {
      id: Uuid::new_v4().to_string(),
      time,
      audio_type,
      enabled,
      repeat,
      created_at: Utc::now(),
    }
  }
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct AudioType {
  pub id: String,
  pub name: String,
  pub description: String,
  pub icon: String,
  pub file_path: String,
  pub duration: Option<u32>, // in seconds, None for loop
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct SleepData {
  pub timestamp: DateTime<Utc>,
  pub breathing_rate: f32,
  pub movement_detected: bool,
  pub ambient_noise_level: f32,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct AppSettings {
  pub volume: f32,
  pub auto_sleep_detection: bool,
  pub auto_screen_off: bool,
  pub default_timer: u32,
  pub theme: String,
}

impl Default for AppSettings {
  fn default() -> Self {
    Self {
      volume: 0.7,
      auto_sleep_detection: false,
      auto_screen_off: true,
      default_timer: 30,
      theme: "dark".to_string(),
    }
  }
}

pub fn get_default_audio_types() -> Vec<AudioType> {
  vec![
    AudioType {
      id: "rain".to_string(),
      name: "雨声".to_string(),
      description: "轻柔的雨滴声，帮助放松心情".to_string(),
      icon: "🌧️".to_string(),
      file_path: "audio_assets/rain.wav".to_string(),
      duration: None,
    },
    AudioType {
      id: "ocean".to_string(),
      name: "海浪".to_string(),
      description: "平静的海浪声，仿佛置身海边".to_string(),
      icon: "🌊".to_string(),
      file_path: "audio_assets/ocean.wav".to_string(),
      duration: None,
    },
    AudioType {
      id: "fan".to_string(),
      name: "风扇".to_string(),
      description: "持续的白噪音，掩盖环境噪音".to_string(),
      icon: "💨".to_string(),
      file_path: "audio_assets/fan.wav".to_string(),
      duration: None,
    },
    AudioType {
      id: "fireplace".to_string(),
      name: "壁炉".to_string(),
      description: "温暖的火焰声，营造温馨氛围".to_string(),
      icon: "🔥".to_string(),
      file_path: "audio_assets/fireplace.wav".to_string(),
      duration: None,
    },
    AudioType {
      id: "train".to_string(),
      name: "火车".to_string(),
      description: "有节奏的火车声，催眠效果极佳".to_string(),
      icon: "🚂".to_string(),
      file_path: "audio_assets/train.wav".to_string(),
      duration: None,
    },
    AudioType {
      id: "forest".to_string(),
      name: "森林".to_string(),
      description: "鸟鸣和树叶声，回归自然".to_string(),
      icon: "🌲".to_string(),
      file_path: "audio_assets/forest.wav".to_string(),
      duration: None,
    },
    AudioType {
      id: "white_noise".to_string(),
      name: "白噪音".to_string(),
      description: "纯净的白噪音，专注力提升".to_string(),
      icon: "⚪".to_string(),
      file_path: "audio_assets/white_noise.wav".to_string(),
      duration: None,
    },
    AudioType {
      id: "pink_noise".to_string(),
      name: "粉噪音".to_string(),
      description: "柔和的粉噪音，深度放松".to_string(),
      icon: "🌸".to_string(),
      file_path: "audio_assets/pink_noise.wav".to_string(),
      duration: None,
    },
  ]
} 