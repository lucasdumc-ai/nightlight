(() => {
  const message = "Night Light: YouTube is blocked during your focus session. Keep working or take a planned break.";

  // Show once for each YouTube page so normal navigation is not interrupted repeatedly.
  if (sessionStorage.getItem("night-light-youtube-alert-shown")) return;
  sessionStorage.setItem("night-light-youtube-alert-shown", "true");
  window.alert(message);
})();
