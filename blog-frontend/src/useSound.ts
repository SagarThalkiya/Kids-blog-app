// Using reliable, persistent URLs for sound effects
const popUrl = 'https://www.soundjay.com/buttons/button-20.mp3';
const successUrl = 'https://www.soundjay.com/buttons/button-09.mp3';

export const useSound = () => {
  const playPop = () => {
    try {
      const audio = new Audio(popUrl);
      audio.volume = 0.3;
      audio.play().catch(e => {
        // Most browsers block sound until the first user interaction
        console.warn("Audio play blocked or failed:", e.message);
      });
    } catch (err) {
      console.error("Audio initialization error:", err);
    }
  };

  const playSuccess = () => {
    try {
      const audio = new Audio(successUrl);
      audio.volume = 0.3;
      audio.play().catch(e => {
        console.warn("Audio play blocked or failed:", e.message);
      });
    } catch (err) {
      console.error("Audio initialization error:", err);
    }
  };

  return { playPop, playSuccess };
};
