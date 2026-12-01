const { withAndroidManifest, withDangerousMod } = require('@expo/config-plugins');
const fs = require('fs');
const path = require('path');
const PACKAGE = 'com.raphaelai.assistant';
module.exports = function withRaphaelShortcuts(config) {
  config = withAndroidManifest(config, (mod) => {
    const application = mod.modResults.manifest.application[0];
    const activity = (application.activity || []).find((item) => String(item.$?.['android:name'] || '').endsWith('MainActivity'));
    if (!activity) throw new Error('Raphael MainActivity not found for shortcut registration.');
    activity['meta-data'] = activity['meta-data'] || [];
    const meta = activity['meta-data'].find((item) => item.$?.['android:name'] === 'android.app.shortcuts');
    if (meta) meta.$['android:resource'] = '@xml/raphael_shortcuts';
    else activity['meta-data'].push({ $: { 'android:name': 'android.app.shortcuts', 'android:resource': '@xml/raphael_shortcuts' } });
    activity['intent-filter'] = activity['intent-filter'] || [];
    const hasRaphaelFilter = activity['intent-filter'].some((filter) => (filter.data || []).some((item) => item.$?.['android:scheme'] === 'raphael'));
    if (!hasRaphaelFilter) activity['intent-filter'].push({
      action: [{ $: { 'android:name': 'android.intent.action.VIEW' } }],
      category: [{ $: { 'android:name': 'android.intent.category.DEFAULT' } }, { $: { 'android:name': 'android.intent.category.BROWSABLE' } }],
      data: [{ $: { 'android:scheme': 'raphael', 'android:host': 'quick-chat' } }, { $: { 'android:scheme': 'raphael', 'android:host': 'quick-voice' } }]
    });
    return mod;
  });
  config = withDangerousMod(config, ['android', async (mod) => {
    const resDir = path.join(mod.modRequest.platformProjectRoot, 'app', 'src', 'main', 'res', 'xml');
    fs.mkdirSync(resDir, { recursive: true });
    const valuesDir = path.join(mod.modRequest.platformProjectRoot, 'app', 'src', 'main', 'res', 'values');
    fs.mkdirSync(valuesDir, { recursive: true });
    const stringsXml = '<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <string name="raphael_shortcut_chat_short">Quick Chat</string>\n    <string name="raphael_shortcut_chat_long">Open Raphael chat</string>\n    <string name="raphael_shortcut_voice_short">Voice</string>\n    <string name="raphael_shortcut_voice_long">Open Raphael voice</string>\n</resources>';
    fs.writeFileSync(path.join(valuesDir, 'raphael_shortcut_strings.xml'), stringsXml);
    const xml = `<?xml version="1.0" encoding="utf-8"?>
<shortcuts xmlns:android="http://schemas.android.com/apk/res/android">
    <shortcut android:shortcutId="raphael_quick_chat" android:enabled="true" android:icon="@mipmap/ic_launcher" android:shortcutShortLabel="@string/raphael_shortcut_chat_short" android:shortcutLongLabel="@string/raphael_shortcut_chat_long">
        <intent android:action="android.intent.action.VIEW" android:targetPackage="${PACKAGE}" android:targetClass="${PACKAGE}.MainActivity" android:data="raphael://quick-chat" />
    </shortcut>
    <shortcut android:shortcutId="raphael_quick_voice" android:enabled="true" android:icon="@mipmap/ic_launcher" android:shortcutShortLabel="@string/raphael_shortcut_voice_short" android:shortcutLongLabel="@string/raphael_shortcut_voice_long">
        <intent android:action="android.intent.action.VIEW" android:targetPackage="${PACKAGE}" android:targetClass="${PACKAGE}.MainActivity" android:data="raphael://quick-voice" />
    </shortcut>
</shortcuts>`;
    fs.writeFileSync(path.join(resDir, 'raphael_shortcuts.xml'), xml);
    return mod;
  }]);
  return config;
};
