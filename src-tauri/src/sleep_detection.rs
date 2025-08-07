use std::sync::{Arc, Mutex};
use std::time::{Duration, Instant};
use anyhow::Result;
use cpal::traits::{DeviceTrait, HostTrait, StreamTrait};
use crate::models::SleepData;

pub struct SleepDetector {
  is_detecting: Arc<Mutex<bool>>,
  detection_task: Arc<Mutex<Option<tokio::task::JoinHandle<()>>>>,
  sleep_data: Arc<Mutex<Vec<SleepData>>>,
}

impl SleepDetector {
  pub fn new() -> Self {
    Self {
      is_detecting: Arc::new(Mutex::new(false)),
      detection_task: Arc::new(Mutex::new(None)),
      sleep_data: Arc::new(Mutex::new(Vec::new())),
    }
  }

  pub async fn start_detection(&self) -> Result<()> {
    let is_detecting = self.is_detecting.clone();
    let sleep_data = self.sleep_data.clone();
    
    // 检查是否已经在检测中
    {
      let mut detecting_guard = is_detecting.lock().unwrap();
      if *detecting_guard {
        return Ok(());
      }
      *detecting_guard = true;
    }

    let detection_task = tokio::spawn(async move {
      let host = cpal::default_host();
      let device = match host.default_input_device() {
        Some(device) => device,
        None => {
          log::error!("No input device found");
          return;
        }
      };

      let config = device.default_input_config().unwrap();
      let _sample_rate = config.sample_rate().0;
      let _channels = config.channels();

      let mut audio_buffer = Vec::new();
      let mut quiet_periods = 0;
      let mut movement_count = 0;
      let start_time = Instant::now();

      let input_data_fn = move |data: &[f32], _: &cpal::InputCallbackInfo| {
        // 分析音频数据
        let energy = data.iter().map(|&x| x * x).sum::<f32>() / data.len() as f32;
        let rms = energy.sqrt();
        
        // 检测呼吸频率（基于音频能量变化）
        let breathing_rate = if rms > 0.01 {
          // 简单的呼吸频率估算（实际应用中需要更复杂的算法）
          12.0 + (rms * 10.0).min(8.0)
        } else {
          0.0
        };

        // 检测移动（突然的能量变化）
        let movement_detected = if let Some(last_energy) = audio_buffer.last() {
          (energy - last_energy).abs() > 0.05
        } else {
          false
        };

        if movement_detected {
          movement_count += 1;
        }

        // 检测静音期
        if rms < 0.005 {
          quiet_periods += 1;
        } else {
          quiet_periods = 0;
        }

        // 保存睡眠数据
        let sleep_data_point = SleepData {
          timestamp: chrono::Utc::now(),
          breathing_rate,
          movement_detected,
          ambient_noise_level: rms,
        };

        {
          let mut data_guard = sleep_data.lock().unwrap();
          data_guard.push(sleep_data_point);
          
          // 保持数据量在合理范围内
          if data_guard.len() > 1000 {
            data_guard.drain(0..100);
          }
        }

        // 更新音频缓冲区
        audio_buffer.push(energy);
        if audio_buffer.len() > 100 {
          audio_buffer.remove(0);
        }

        // 检测睡眠状态
        let elapsed = start_time.elapsed();
        if elapsed > Duration::from_secs(30) {
          let avg_breathing_rate = audio_buffer.iter().sum::<f32>() / audio_buffer.len() as f32;
          let sleep_quality = Self::calculate_sleep_quality(avg_breathing_rate, movement_count, quiet_periods);
          
          log::info!("Sleep quality: {:.2}, Breathing rate: {:.1}, Movements: {}", 
                    sleep_quality, avg_breathing_rate, movement_count);
        }
      };

      let stream = match device.build_input_stream(&config.into(), input_data_fn, |err| {
        log::error!("Audio input error: {}", err);
      }, None) {
        Ok(stream) => stream,
        Err(e) => {
          log::error!("Failed to build input stream: {}", e);
          return;
        }
      };

      if let Err(e) = stream.play() {
        log::error!("Failed to play stream: {}", e);
        return;
      }

      // 保持检测运行 - 使用同步等待而不是异步等待
      loop {
        std::thread::sleep(Duration::from_secs(1));
        
        // 检查是否应该停止检测
        let should_stop = {
          let detecting_guard = is_detecting.lock().unwrap();
          !*detecting_guard
        };
        
        if should_stop {
          break;
        }
      }
    });

    {
      let mut task_guard = self.detection_task.lock().unwrap();
      *task_guard = Some(detection_task);
    }

    Ok(())
  }

  pub async fn stop_detection(&self) -> Result<()> {
    {
      let mut detecting_guard = self.is_detecting.lock().unwrap();
      *detecting_guard = false;
    }

    {
      let mut task_guard = self.detection_task.lock().unwrap();
      if let Some(task) = task_guard.take() {
        task.abort();
      }
    }

    Ok(())
  }

  pub fn is_detecting(&self) -> bool {
    let detecting_guard = self.is_detecting.lock().unwrap();
    *detecting_guard
  }

  pub fn get_sleep_data(&self) -> Vec<SleepData> {
    let data_guard = self.sleep_data.lock().unwrap();
    data_guard.clone()
  }

  fn calculate_sleep_quality(breathing_rate: f32, movements: i32, quiet_periods: i32) -> f32 {
    // 简单的睡眠质量计算
    let breathing_score = if breathing_rate >= 12.0 && breathing_rate <= 20.0 {
      1.0
    } else {
      0.5
    };

    let movement_score = if movements < 10 {
      1.0
    } else if movements < 20 {
      0.7
    } else {
      0.3
    };

    let quiet_score = if quiet_periods > 50 {
      1.0
    } else if quiet_periods > 20 {
      0.6
    } else {
      0.2
    };

    (breathing_score + movement_score + quiet_score) / 3.0
  }
} 