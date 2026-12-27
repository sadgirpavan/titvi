#!/usr/bin/env python3
"""AndroidManifest मध्ये प्रत्येक लोगोसाठी activity-alias घालतो; t7 सुरुवातीला चालू."""
import re, sys
p = sys.argv[1]; s = open(p, encoding='utf-8').read()
KEYS = ['t%d' % i for i in range(1, 16)] + ['h1', 'h2', 'h3', 'h4', 'bird']
f = re.compile(r'\s*<intent-filter>\s*<action android:name="android.intent.action.MAIN"\s*/>\s*<category android:name="android.intent.category.LAUNCHER"\s*/>\s*</intent-filter>')
s, n = f.subn('', s); assert n == 1, 'LAUNCHER filter सापडला नाही'
assert 'android:name=".MainActivity"' in s
al = ''.join(f"""
        <activity-alias android:name=".Icon_{k}" android:targetActivity=".MainActivity" android:enabled="{'true' if k == 't7' else 'false'}" android:exported="true" android:label="@string/title_activity_main" android:icon="@mipmap/ic_{k}" android:roundIcon="@mipmap/ic_{k}">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity-alias>""" for k in KEYS)
i = s.index('</activity>') + len('</activity>'); s = s[:i] + al + s[i:]
open(p, 'w', encoding='utf-8').write(s); print('icon aliases:', len(KEYS))
