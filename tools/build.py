#!/usr/bin/env python3
"""टिटवी: सगळ्या JS फाइल्स एका titvi.bundle.js मध्ये जोडा (फोनवर वेगाने लोड व्हावं म्हणून).
प्रत्येक बदलानंतर push करण्याआधी चालवा: python3 tools/build.py"""
import os, hashlib
# मूळ कोड src/ मध्ये; ॲपला फक्त www/titvi.bundle.js लागते (www मध्ये फक्त ॲपच्या फाइल्स).
S = os.path.join(os.path.dirname(__file__), '..', 'src')
W = os.path.join(os.path.dirname(__file__), '..', 'www')
FILES = ['utils.js', 'fastblob.js', 'pinsafe.js', 'i18n.js', 'i18n-en.js', 'i18n-dict.js', 'settings.js', 'attach.js', 'translate.js', 'chats.js', 'cloud.js', 'cloud-more.js', 'groups.js', 'official.js', 'status.js', 'st-fx.js', 'st-bench.js', 'st-edit.js',
         'calls.js', 'profile.js', 'posts-data.js', 'posts.js', 'posts-make.js', 'posts-more.js', 'yt-el.js', 'music.js', 'music-views.js', 'music-more.js', 'music-yt.js', 'music-bg.js', 'library.js', 'lib-reader.js', 'lib-study.js', 'lib-audio.js', 'channels.js', 'video-data.js', 'video.js', 'video-learn.js', 'video-more.js', 'video-ent.js', 'news-data.js', 'news.js', 'news-paper.js', 'news-more.js', 'games.js', 'ludo.js', 'reels.js', 'ai.js', 'tophub.js', 'easy.js', 'nav.js', 'app.js', 'notify.js']
parts = []
for f in FILES:
    src = open(os.path.join(S, f), encoding='utf-8').read()
    parts.append(f'\n/* ===== {f} ===== */\n{src}\n;')
out = '/* टिटवी bundle — tools/build.py ने बनवलेली फाइल. थेट बदलू नका. */\n' + ''.join(parts)
open(os.path.join(W, 'titvi.bundle.js'), 'w', encoding='utf-8').write(out)
print('titvi.bundle.js', len(out) // 1024, 'KB', hashlib.md5(out.encode()).hexdigest()[:8])
