// Ambient audio track removed per user request.
// Add an MP3 at public/audio/ambient-lab.mp3 and wire it here if re-enabled later.

class LabAudioController {
  constructor() {
    this.enabled = false;
  }

  async enable() {
    this.enabled = false;
    return false;
  }

  disable() {
    this.enabled = false;
  }

  getStatus() {
    return {
      initialized: false,
      playing: false,
      currentTime: 0,
      volume: 0,
      readyState: 0,
      error: null,
    };
  }

  playTone() {
    // No-op while audio is disabled
  }
}

export const labAudio = new LabAudioController();
