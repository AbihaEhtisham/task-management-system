// Sound utility - handles loading and playing sounds safely
class SoundManager {
  constructor() {
    this.sounds = {};
    this.enabled = true;
    this.init();
  }
  
  init() {
    // Create audio elements dynamically
    this.sounds.coin = new Audio();
    this.sounds.coin.src = '/sounds/coin.mp3';
    
    this.sounds.levelup = new Audio();
    this.sounds.levelup.src = '/sounds/levelup.mp3';
    
    this.sounds.complete = new Audio();
    this.sounds.complete.src = '/sounds/complete.mp3';
    
    // Set volumes
    Object.values(this.sounds).forEach(sound => {
      sound.volume = 0.3;
    });
  }
  
  play(soundName) {
    if (!this.enabled) return;
    
    const sound = this.sounds[soundName];
    if (sound) {
      sound.currentTime = 0;
      sound.play().catch(e => console.log('Audio play failed:', e));
    }
  }
  
  toggleMute() {
    this.enabled = !this.enabled;
    return this.enabled;
  }
}

export const soundManager = new SoundManager();