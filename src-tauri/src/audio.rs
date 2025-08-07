use std::sync::{Arc, Mutex};
use std::time::Duration;
use tokio::time::sleep;
use anyhow::Result;
use rodio::{Decoder, Sink};
use std::fs::File;
use std::io::BufReader;

pub struct AudioManager {
  sink: Arc<Mutex<Option<Sink>>>,
  current_audio: Arc<Mutex<Option<String>>>,
  volume: Arc<Mutex<f32>>,
  timer_task: Arc<Mutex<Option<tokio::task::JoinHandle<()>>>>,
}

impl AudioManager {
  pub fn new() -> Self {
    Self {
      sink: Arc::new(Mutex::new(None)),
      current_audio: Arc::new(Mutex::new(None)),
      volume: Arc::new(Mutex::new(0.7)),
      timer_task: Arc::new(Mutex::new(None)),
    }
  }

  pub async fn play_audio(&self, audio_type: &str) -> Result<()> {
    // 停止当前播放
    self.stop_audio().await?;

    // 获取音频文件路径
    let audio_types = crate::models::get_default_audio_types();
    let audio = audio_types
      .iter()
      .find(|a| a.id == audio_type)
      .ok_or_else(|| anyhow::anyhow!("Audio type not found"))?;

    // 创建音频输出流
    let (stream, stream_handle) = rodio::OutputStream::try_default()?;
    let sink = Sink::try_new(&stream_handle)?;

    // 设置音量
    let volume = *self.volume.lock().unwrap();
    sink.set_volume(volume);

    // 加载音频文件
    let file = File::open(&audio.file_path)?;
    let reader = BufReader::new(file);
    let source = Decoder::new(reader)?;

    // 播放音频（循环播放）
    sink.append(source);

    // 保存状态 - 只保存 sink，stream 会在函数结束时被丢弃
    {
      let mut sink_guard = self.sink.lock().unwrap();
      *sink_guard = Some(sink);
      
      let mut current_guard = self.current_audio.lock().unwrap();
      *current_guard = Some(audio_type.to_string());
    }

    // 保持 stream 存活
    std::mem::drop(stream);

    Ok(())
  }

  pub async fn stop_audio(&self) -> Result<()> {
    // 取消定时器
    self.cancel_timer().await?;

    // 停止音频播放
    {
      let mut sink_guard = self.sink.lock().unwrap();
      if let Some(sink) = sink_guard.take() {
        sink.stop();
      }
      
      let mut current_guard = self.current_audio.lock().unwrap();
      *current_guard = None;
    }

    Ok(())
  }

  pub async fn set_volume(&self, volume: f32) -> Result<()> {
    let volume = volume.max(0.0).min(1.0);
    
    {
      let mut volume_guard = self.volume.lock().unwrap();
      *volume_guard = volume;
    }

    // 更新当前播放的音量
    {
      let sink_guard = self.sink.lock().unwrap();
      if let Some(sink) = sink_guard.as_ref() {
        sink.set_volume(volume);
      }
    }

    Ok(())
  }

  pub async fn set_timer(&self, minutes: u32) -> Result<()> {
    // 取消现有定时器
    self.cancel_timer().await?;

    let audio_manager = self.clone_for_timer();
    let task = tokio::spawn(async move {
      sleep(Duration::from_secs(minutes as u64 * 60)).await;
      if let Err(e) = audio_manager.stop_audio().await {
        log::error!("Failed to stop audio after timer: {}", e);
      }
    });

    {
      let mut timer_guard = self.timer_task.lock().unwrap();
      *timer_guard = Some(task);
    }

    Ok(())
  }

  pub async fn cancel_timer(&self) -> Result<()> {
    {
      let mut timer_guard = self.timer_task.lock().unwrap();
      if let Some(task) = timer_guard.take() {
        task.abort();
      }
    }
    Ok(())
  }

  pub fn is_playing(&self) -> bool {
    let sink_guard = self.sink.lock().unwrap();
    sink_guard.as_ref().map_or(false, |sink| !sink.is_paused())
  }

  pub fn get_current_audio(&self) -> Option<String> {
    let current_guard = self.current_audio.lock().unwrap();
    current_guard.clone()
  }

  pub fn get_volume(&self) -> f32 {
    let volume_guard = self.volume.lock().unwrap();
    *volume_guard
  }

  // 为定时器创建一个克隆的引用
  fn clone_for_timer(&self) -> Arc<Self> {
    Arc::new(Self {
      sink: Arc::clone(&self.sink),
      current_audio: Arc::clone(&self.current_audio),
      volume: Arc::clone(&self.volume),
      timer_task: Arc::new(Mutex::new(None)),
    })
  }
} 