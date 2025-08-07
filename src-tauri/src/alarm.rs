use std::sync::{Arc, Mutex};
use std::collections::HashMap;
use tokio::time::{sleep, Duration};
use chrono::{DateTime, Local, TimeZone};
use anyhow::Result;
use crate::models::Alarm;

pub struct AlarmManager {
  alarms: Arc<Mutex<HashMap<String, Alarm>>>,
  alarm_tasks: Arc<Mutex<HashMap<String, tokio::task::JoinHandle<()>>>>,
}

impl AlarmManager {
  pub fn new() -> Self {
    Self {
      alarms: Arc::new(Mutex::new(HashMap::new())),
      alarm_tasks: Arc::new(Mutex::new(HashMap::new())),
    }
  }

  pub async fn add_alarm(&self, time: &str, audio_type: &str, enabled: bool, repeat: &str) -> Result<String> {
    // 验证时间格式 (HH:MM)
    if !Self::is_valid_time_format(time) {
      return Err(anyhow::anyhow!("Invalid time format. Use HH:MM"));
    }

    let alarm = Alarm::new(time.to_string(), audio_type.to_string(), enabled, repeat.to_string());
    let alarm_id = alarm.id.clone();

    {
      let mut alarms_guard = self.alarms.lock().unwrap();
      alarms_guard.insert(alarm_id.clone(), alarm);
    }

    if enabled {
      self.schedule_alarm(&alarm_id).await?;
    }

    Ok(alarm_id)
  }

  pub async fn remove_alarm(&self, id: &str) -> Result<()> {
    // 取消定时任务
    {
      let mut tasks_guard = self.alarm_tasks.lock().unwrap();
      if let Some(task) = tasks_guard.remove(id) {
        task.abort();
      }
    }

    // 删除闹钟
    {
      let mut alarms_guard = self.alarms.lock().unwrap();
      alarms_guard.remove(id);
    }

    Ok(())
  }

  pub async fn toggle_alarm(&self, id: &str, enabled: bool) -> Result<()> {
    {
      let mut alarms_guard = self.alarms.lock().unwrap();
      if let Some(alarm) = alarms_guard.get_mut(id) {
        alarm.enabled = enabled;
      } else {
        return Err(anyhow::anyhow!("Alarm not found"));
      }
    }

    if enabled {
      self.schedule_alarm(id).await?;
    } else {
      let mut tasks_guard = self.alarm_tasks.lock().unwrap();
      if let Some(task) = tasks_guard.remove(id) {
        task.abort();
      }
    }

    Ok(())
  }

  pub async fn get_alarms(&self) -> Result<Vec<Alarm>> {
    let alarms_guard = self.alarms.lock().unwrap();
    Ok(alarms_guard.values().cloned().collect())
  }

  async fn schedule_alarm(&self, alarm_id: &str) -> Result<()> {
    let alarm = {
      let alarms_guard = self.alarms.lock().unwrap();
      alarms_guard.get(alarm_id).cloned()
    };

    let alarm = match alarm {
      Some(alarm) => alarm,
      None => return Err(anyhow::anyhow!("Alarm not found")),
    };

    let alarm_id_clone = alarm_id.to_string();
    let audio_type = alarm.audio_type.clone();
    let repeat = alarm.repeat.clone();

    // 计算下次闹钟时间
    let next_time = match Self::parse_time(&alarm.time) {
      Some(time) => time,
      None => return Err(anyhow::anyhow!("Invalid alarm time")),
    };

    let task = tokio::spawn(async move {
      // 等待到闹钟时间
      let now = Local::now();
      if next_time > now {
        let duration = next_time - now;
        sleep(Duration::from_secs(duration.num_seconds() as u64)).await;
      }

      // 触发闹钟
      Self::trigger_alarm(&audio_type).await;

      // 如果是重复闹钟，重新调度
      if repeat != "none" {
        // 这里可以添加重复逻辑
        log::info!("Repeating alarm: {}", alarm_id_clone);
      }
    });

    {
      let mut tasks_guard = self.alarm_tasks.lock().unwrap();
      tasks_guard.insert(alarm_id.to_string(), task);
    }

    Ok(())
  }

  async fn trigger_alarm(audio_type: &str) {
    log::info!("Alarm triggered with audio: {}", audio_type);
    // 这里可以添加通知逻辑
    // 例如：发送通知、播放音频等
  }

  fn parse_time(time_str: &str) -> Option<DateTime<Local>> {
    let parts: Vec<&str> = time_str.split(':').collect();
    if parts.len() != 2 {
      return None;
    }

    let hour: u32 = parts[0].parse().ok()?;
    let minute: u32 = parts[1].parse().ok()?;

    if hour > 23 || minute > 59 {
      return None;
    }

    let now = Local::now();
    let today = now.date_naive();
    let alarm_time = today.and_hms_opt(hour, minute, 0)?;

    Some(Local.from_local_datetime(&alarm_time).single()?)
  }

  fn is_valid_time_format(time: &str) -> bool {
    Self::parse_time(time).is_some()
  }
} 