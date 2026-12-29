package com.sadgirpavan.titvi.app;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.pm.ServiceInfo;
import android.graphics.Bitmap;
import android.graphics.drawable.Icon;
import android.media.AudioManager;
import android.media.MediaMetadata;
import android.media.session.MediaSession;
import android.media.session.PlaybackState;
import android.os.Build;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import android.os.PowerManager;
import android.os.SystemClock;
import androidx.core.content.ContextCompat;

// गाणं चालू असताना: ॲप झोपू देत नाही, लॉक स्क्रीनवर आणि सूचनेत नाव + मागचं / थांबवा / पुढचं.
public class TitviMusicService extends Service {
  static TitviMusicService me;
  private static final String CH = "titvi_music";
  private static final int ID = 77;
  private static final long HOLD = 30000, IDLE = 10 * 60000; // दोन गाण्यांमध्ये जागं; १० मिनिटं थांबलेलं असेल तर बंद

  private static String title = "", artist = "";
  private static boolean playing, ending;
  private static long pos, dur, at;
  private static float speed = 1f;
  private static Bitmap art;

  private MediaSession session;
  private PowerManager.WakeLock wake;
  private final Handler h = new Handler(Looper.getMainLooper());
  private final Runnable letSleep = this::release, idle = TitviMusicService::end;
  private final BroadcastReceiver noisy = new BroadcastReceiver() {
    @Override public void onReceive(Context c, Intent i) { if (playing) TitviMusicPlugin.action("pause", -1); } // हेडफोन काढला
  };

  static void set(String t, String a, boolean p, long ps, long d, float s, boolean newArt, Bitmap b) {
    title = t; artist = a; playing = p; pos = Math.max(0, ps); dur = Math.max(0, d); speed = s > 0 ? s : 1f; at = SystemClock.elapsedRealtime(); ending = false;
    if (newArt) art = b;
  }

  static void end() {
    playing = false; art = null;
    if (me != null) { TitviMusicService s = me; s.release(); s.stopForeground(true); s.stopSelf(); }
    else ending = true; // सुरू होण्याआधीच बंद करायला सांगितलं
  }

  @Override
  public void onCreate() {
    super.onCreate();
    me = this;
    if (Build.VERSION.SDK_INT >= 26) {
      NotificationChannel c = new NotificationChannel(CH, "गाणी", NotificationManager.IMPORTANCE_LOW);
      c.setShowBadge(false); c.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
      getSystemService(NotificationManager.class).createNotificationChannel(c);
    }
    wake = ((PowerManager) getSystemService(Context.POWER_SERVICE)).newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "titvi:music");
    wake.setReferenceCounted(false);
    session = new MediaSession(this, "Titvi");
    session.setCallback(new MediaSession.Callback() {
      @Override public void onPlay() { TitviMusicPlugin.action("play", -1); }
      @Override public void onPause() { TitviMusicPlugin.action("pause", -1); }
      @Override public void onSkipToNext() { TitviMusicPlugin.action("next", -1); }
      @Override public void onSkipToPrevious() { TitviMusicPlugin.action("prev", -1); }
      @Override public void onSeekTo(long p) { TitviMusicPlugin.action("seek", p); }
      @Override public void onStop() { TitviMusicPlugin.action("stop", -1); }
    });
    session.setActive(true);
    ContextCompat.registerReceiver(this, noisy, new IntentFilter(AudioManager.ACTION_AUDIO_BECOMING_NOISY), ContextCompat.RECEIVER_NOT_EXPORTED);
  }

  @Override
  public int onStartCommand(Intent i, int flags, int startId) {
    show(); // Android चा नियम: ५ सेकंदांत सूचना दाखवावीच लागते
    String a = i == null ? null : i.getAction();
    if (ending) { ending = false; end(); }
    else if (a != null) TitviMusicPlugin.action(a, -1);
    return START_NOT_STICKY;
  }

  void show() {
    h.removeCallbacks(letSleep); h.removeCallbacks(idle);
    if (playing) wake.acquire(6 * 3600000L); else { h.postDelayed(letSleep, HOLD); h.postDelayed(idle, IDLE); }
    long now = pos + (playing ? (long) ((SystemClock.elapsedRealtime() - at) * speed) : 0);
    MediaMetadata.Builder m = new MediaMetadata.Builder().putString(MediaMetadata.METADATA_KEY_TITLE, title).putString(MediaMetadata.METADATA_KEY_ARTIST, artist).putString(MediaMetadata.METADATA_KEY_ALBUM, "टिटवी म्युझिक");
    if (dur > 0) m.putLong(MediaMetadata.METADATA_KEY_DURATION, dur);
    if (art != null) m.putBitmap(MediaMetadata.METADATA_KEY_ALBUM_ART, art);
    session.setMetadata(m.build());
    session.setPlaybackState(new PlaybackState.Builder()
      .setActions(PlaybackState.ACTION_PLAY | PlaybackState.ACTION_PAUSE | PlaybackState.ACTION_PLAY_PAUSE | PlaybackState.ACTION_SKIP_TO_NEXT | PlaybackState.ACTION_SKIP_TO_PREVIOUS | PlaybackState.ACTION_SEEK_TO | PlaybackState.ACTION_STOP)
      .setState(playing ? PlaybackState.STATE_PLAYING : PlaybackState.STATE_PAUSED, now, playing ? speed : 0f).build());
    Notification n = note();
    try {
      if (Build.VERSION.SDK_INT >= 29) startForeground(ID, n, ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK); else startForeground(ID, n);
    } catch (Exception e) { getSystemService(NotificationManager.class).notify(ID, n); }
  }

  @SuppressWarnings("deprecation")
  private Notification note() {
    Notification.Builder b = Build.VERSION.SDK_INT >= 26 ? new Notification.Builder(this, CH) : new Notification.Builder(this);
    PendingIntent open = PendingIntent.getActivity(this, 0, new Intent(this, MainActivity.class).setFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_NEW_TASK), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    b.setSmallIcon(R.drawable.ic_titvi_music).setContentTitle(title.isEmpty() ? "टिटवी म्युझिक" : title).setContentText(artist.isEmpty() ? "टिटवी म्युझिक" : artist)
      .setContentIntent(open).setVisibility(Notification.VISIBILITY_PUBLIC).setShowWhen(false).setOngoing(playing).setOnlyAlertOnce(true).setColor(0xFF7C3AED);
    if (art != null) b.setLargeIcon(art);
    b.addAction(act("prev", 1, android.R.drawable.ic_media_previous, "मागचं"));
    b.addAction(playing ? act("pause", 2, android.R.drawable.ic_media_pause, "थांबवा") : act("play", 3, android.R.drawable.ic_media_play, "वाजवा"));
    b.addAction(act("next", 4, android.R.drawable.ic_media_next, "पुढचं"));
    b.setStyle(new Notification.MediaStyle().setMediaSession(session.getSessionToken()).setShowActionsInCompactView(0, 1, 2));
    return b.build();
  }

  private Notification.Action act(String a, int code, int icon, String label) {
    PendingIntent p = PendingIntent.getService(this, code, new Intent(this, TitviMusicService.class).setAction(a), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    return new Notification.Action.Builder(Icon.createWithResource(this, icon), label, p).build();
  }

  private void release() { try { if (wake != null && wake.isHeld()) wake.release(); } catch (Exception e) { /* आधीच सुटलं */ } }

  @Override
  public void onTaskRemoved(Intent i) { end(); super.onTaskRemoved(i); } // ॲप पूर्ण बंद केलं

  @Override
  public void onDestroy() {
    h.removeCallbacksAndMessages(null); release();
    try { unregisterReceiver(noisy); } catch (Exception e) { /* नोंद नव्हती */ }
    if (session != null) { session.setActive(false); session.release(); }
    if (me == this) me = null;
    super.onDestroy();
  }

  @Override
  public IBinder onBind(Intent i) { return null; }
}
