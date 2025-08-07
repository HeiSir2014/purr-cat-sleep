// Prevents additional console window on Windows in release
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

mod audio;
mod sleep_detection;
mod alarm;
mod models;

use audio::AudioManager;
use alarm::AlarmManager;
use sleep_detection::SleepDetector;

#[tauri::command]
async fn play_audio(audio_type: String, state: tauri::State<'_, AudioManager>) -> Result<(), String> {
  state.play_audio(&audio_type).await.map_err(|e| e.to_string())
}

#[tauri::command]
async fn stop_audio(state: tauri::State<'_, AudioManager>) -> Result<(), String> {
  state.stop_audio().await.map_err(|e| e.to_string())
}

#[tauri::command]
async fn set_volume(volume: f32, state: tauri::State<'_, AudioManager>) -> Result<(), String> {
  state.set_volume(volume).await.map_err(|e| e.to_string())
}

#[tauri::command]
async fn set_timer(minutes: u32, state: tauri::State<'_, AudioManager>) -> Result<(), String> {
  state.set_timer(minutes).await.map_err(|e| e.to_string())
}

#[tauri::command]
async fn cancel_timer(state: tauri::State<'_, AudioManager>) -> Result<(), String> {
  state.cancel_timer().await.map_err(|e| e.to_string())
}

#[tauri::command]
async fn start_sleep_detection(state: tauri::State<'_, SleepDetector>) -> Result<(), String> {
  state.start_detection().await.map_err(|e| e.to_string())
}

#[tauri::command]
async fn stop_sleep_detection(state: tauri::State<'_, SleepDetector>) -> Result<(), String> {
  state.stop_detection().await.map_err(|e| e.to_string())
}

#[tauri::command]
async fn add_alarm(
  time: String,
  audio_type: String,
  enabled: bool,
  repeat: Option<String>,
  state: tauri::State<'_, AlarmManager>,
) -> Result<String, String> {
  state.add_alarm(&time, &audio_type, enabled, repeat.as_deref().unwrap_or("none")).await.map_err(|e| e.to_string())
}

#[tauri::command]
async fn remove_alarm(
  id: String,
  state: tauri::State<'_, AlarmManager>,
) -> Result<(), String> {
  state.remove_alarm(&id).await.map_err(|e| e.to_string())
}

#[tauri::command]
async fn get_alarms(state: tauri::State<'_, AlarmManager>) -> Result<Vec<models::Alarm>, String> {
  state.get_alarms().await.map_err(|e| e.to_string())
}

#[tauri::command]
async fn toggle_alarm(
  id: String,
  enabled: bool,
  state: tauri::State<'_, AlarmManager>,
) -> Result<(), String> {
  state.toggle_alarm(&id, enabled).await.map_err(|e| e.to_string())
}

fn main() {
  env_logger::init();
  
  tauri::Builder::default()
    .manage(AudioManager::new())
    .manage(AlarmManager::new())
    .manage(SleepDetector::new())
    .invoke_handler(tauri::generate_handler![
      play_audio,
      stop_audio,
      set_volume,
      set_timer,
      cancel_timer,
      start_sleep_detection,
      stop_sleep_detection,
      add_alarm,
      remove_alarm,
      get_alarms,
      toggle_alarm
    ])
    .setup(|_app| {
      log::info!("PurrCatSleep application started");
      Ok(())
    })
    .run(tauri::generate_context!())
    .expect("error while running tauri application");
} 