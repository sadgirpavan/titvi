package com.sadgirpavan.gapp;

import android.app.Activity;
import android.content.Intent;
import android.media.MediaMetadataRetriever;
import android.net.Uri;
import android.os.Handler;
import android.os.Looper;
import androidx.activity.result.ActivityResult;
import androidx.media3.common.Effect;
import androidx.media3.common.MediaItem;
import androidx.media3.common.MimeTypes;
import androidx.media3.common.audio.AudioProcessor;
import androidx.media3.effect.Presentation;
import androidx.media3.transformer.Composition;
import androidx.media3.transformer.DefaultEncoderFactory;
import androidx.media3.transformer.EditedMediaItem;
import androidx.media3.transformer.Effects;
import androidx.media3.transformer.ExportException;
import androidx.media3.transformer.ExportResult;
import androidx.media3.transformer.ProgressHolder;
import androidx.media3.transformer.Transformer;
import androidx.media3.transformer.VideoEncoderSettings;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.File;
import java.util.ArrayList;
import java.util.Collections;

/** Picks a video and makes it small with the phone's own video chip: first 2 minutes, 640 px high, one file. */
@CapacitorPlugin(name = "VideoSqueeze")
public class VideoSqueezePlugin extends Plugin {
    private final Handler main = new Handler(Looper.getMainLooper());
    private final ProgressHolder progress = new ProgressHolder();
    private Transformer job;
    private PluginCall current;

    @PluginMethod
    public void pick(PluginCall call) {
        if (call.getBoolean("cam", false)) {
            // Record with the phone's camera app, stopped at the time limit.
            Intent c = new Intent(android.provider.MediaStore.ACTION_VIDEO_CAPTURE);
            c.putExtra(android.provider.MediaStore.EXTRA_DURATION_LIMIT, call.getInt("maxMs", 120000) / 1000);
            c.putExtra(android.provider.MediaStore.EXTRA_VIDEO_QUALITY, 1);
            try { startActivityForResult(call, c, "picked"); } catch (Exception e) { call.reject("nocam " + e.getMessage()); }
            return;
        }
        Intent i = new Intent(Intent.ACTION_GET_CONTENT);
        i.setType("video/*");
        i.addCategory(Intent.CATEGORY_OPENABLE);
        startActivityForResult(call, i, "picked");
    }

    @ActivityCallback
    private void picked(PluginCall call, ActivityResult r) {
        if (call == null) return;
        if (r.getResultCode() != Activity.RESULT_OK || r.getData() == null || r.getData().getData() == null) { call.reject("cancel"); return; }
        squeeze(call, r.getData().getData());
    }

    private void squeeze(PluginCall call, Uri uri) {
        final int max = call.getInt("maxMs", 120000), height = call.getInt("height", 640), bitrate = call.getInt("bitrate", 800000);
        long d = -1;
        MediaMetadataRetriever m = new MediaMetadataRetriever();
        try { m.setDataSource(getContext(), uri); String s = m.extractMetadata(MediaMetadataRetriever.METADATA_KEY_DURATION); if (s != null) d = Long.parseLong(s); } catch (Exception ignored) {
        } finally { try { m.release(); } catch (Exception ignored) {} }
        final long dur = d;
        final File out = new File(getContext().getCacheDir(), "status-" + System.currentTimeMillis() + ".mp4");
        call.setKeepAlive(true);
        current = call;
        main.post(() -> {
            try {
                MediaItem item = new MediaItem.Builder().setUri(uri)
                    .setClippingConfiguration(new MediaItem.ClippingConfiguration.Builder().setEndPositionMs(max).build()).build();
                ArrayList<Effect> video = new ArrayList<>();
                video.add(Presentation.createForHeight(height));
                EditedMediaItem edited = new EditedMediaItem.Builder(item)
                    .setEffects(new Effects(Collections.<AudioProcessor>emptyList(), video)).build();
                job = new Transformer.Builder(getContext())
                    .setVideoMimeType(MimeTypes.VIDEO_H264)
                    .setAudioMimeType(MimeTypes.AUDIO_AAC)
                    .setEncoderFactory(new DefaultEncoderFactory.Builder(getContext())
                        .setRequestedVideoEncoderSettings(new VideoEncoderSettings.Builder().setBitrate(bitrate).build()).build())
                    .addListener(new Transformer.Listener() {
                        @Override
                        public void onCompleted(Composition c, ExportResult res) {
                            job = null;
                            JSObject o = new JSObject();
                            o.put("path", out.getAbsolutePath());
                            o.put("size", out.length());
                            o.put("ms", res.durationMs > 0 ? res.durationMs : Math.min(dur, max));
                            o.put("long", dur > max + 500);
                            finish(call, o, null);
                        }

                        @Override
                        public void onError(Composition c, ExportResult res, ExportException e) {
                            job = null;
                            out.delete();
                            finish(call, null, "bad " + e.getErrorCodeName());
                        }
                    })
                    .build();
                job.start(edited, out.getAbsolutePath());
                poll();
            } catch (Exception e) {
                job = null;
                finish(call, null, "bad " + e.getMessage());
            }
        });
    }

    private void finish(PluginCall call, JSObject ok, String err) {
        if (current != call) return;
        current = null;
        if (ok != null) call.resolve(ok); else call.reject(err);
        call.release(getBridge());
    }

    private void poll() {
        main.postDelayed(() -> {
            if (job == null) return;
            if (job.getProgress(progress) == Transformer.PROGRESS_STATE_AVAILABLE) {
                JSObject o = new JSObject();
                o.put("p", progress.progress);
                notifyListeners("progress", o);
            }
            poll();
        }, 400);
    }

    @PluginMethod
    public void cancel(PluginCall call) {
        main.post(() -> {
            if (job != null) { job.cancel(); job = null; }
            if (current != null) finish(current, null, "cancel");
            call.resolve();
        });
    }
}
