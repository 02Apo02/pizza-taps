export const showInterstitial = () => {
  if (typeof window !== "undefined" && window.show_9778322) {
    window.show_9778322({
      type: 'inApp',
      inAppSettings: {
        frequency: 2,
        capping: 0.1,
        interval: 30,
        timeout: 5,
        everyPage: false
      }
    });
  }
};

export const showRewarded = async () => {
  if (typeof window !== "undefined" && window.show_9778322) {
    try {
      await window.show_9778322('pop');
      alert("🎁 Ödül kazandın!");
    } catch (e) {
      console.warn("Reklam oynatılırken hata:", e);
    }
  }
};
