import React, { useState, useEffect } from 'react';
import {
  ScrollView, View, Text, TextInput, Switch, TouchableOpacity,
  StyleSheet, Alert, ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { apiKeyStorage } from '../../src/services/apiKeyStorage';
import { useSettingsStore } from '../../src/stores/settingsStore';
import { useHistoryStore } from '../../src/stores/historyStore';
import { Colors } from '../../src/constants/theme';

export default function SettingsScreen() {
  const [keyInput, setKeyInput] = useState('');
  const [keyVisible, setKeyVisible] = useState(false);
  const [validating, setValidating] = useState(false);

  const hasApiKey = useSettingsStore((s) => s.hasApiKey);
  const setHasApiKey = useSettingsStore((s) => s.setHasApiKey);
  const reversedEnabled = useSettingsStore((s) => s.reversedCardsEnabled);
  const setReversed = useSettingsStore((s) => s.setReversedCardsEnabled);
  const hapticEnabled = useSettingsStore((s) => s.hapticFeedbackEnabled);
  const setHaptic = useSettingsStore((s) => s.setHapticFeedbackEnabled);
  const showOracle = useSettingsStore((s) => s.showDailyOracle);
  const setShowOracle = useSettingsStore((s) => s.setShowDailyOracle);
  const clearHistory = useHistoryStore((s) => s.clearHistory);

  useEffect(() => {
    apiKeyStorage.load().then((key) => {
      if (key) setKeyInput(key);
    });
  }, []);

  const handleSaveKey = async () => {
    const trimmed = keyInput.trim();
    if (!trimmed.startsWith('sk-ant-')) {
      Alert.alert('格式錯誤', 'Claude API Key 應以 sk-ant- 開頭');
      return;
    }
    setValidating(true);
    try {
      // Quick validation — minimal API call
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': trimmed,
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
          model: 'claude-haiku-4-5-20251001',
          max_tokens: 5,
          messages: [{ role: 'user', content: '1' }],
        }),
      });
      if (res.ok || res.status === 400) {
        await apiKeyStorage.save(trimmed);
        setHasApiKey(true);
        Alert.alert('✓ 儲存成功', 'API 金鑰已驗證並安全儲存。');
      } else if (res.status === 401) {
        Alert.alert('金鑰無效', '請確認 API Key 是否正確。');
      } else {
        Alert.alert('驗證失敗', `請稍後再試（${res.status}）`);
      }
    } catch {
      Alert.alert('網路錯誤', '請檢查網路連線後再試。');
    }
    setValidating(false);
  };

  const handleClearKey = () => {
    Alert.alert('清除金鑰', '確定要清除 API 金鑰嗎？', [
      { text: '取消', style: 'cancel' },
      {
        text: '清除', style: 'destructive', onPress: async () => {
          await apiKeyStorage.clear();
          setHasApiKey(false);
          setKeyInput('');
        },
      },
    ]);
  };

  const handleClearHistory = () => {
    Alert.alert('清除歷史', '確定要清除所有占卜歷史嗎？', [
      { text: '取消', style: 'cancel' },
      { text: '清除', style: 'destructive', onPress: clearHistory },
    ]);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.pageTitle}>設定</Text>

        {/* API Key section */}
        <Section title="Claude API 金鑰" icon="🔑">
          <Text style={styles.hint}>
            前往 console.anthropic.com 取得 API Key。金鑰將以加密方式儲存於裝置。
          </Text>
          <View style={styles.keyRow}>
            <TextInput
              style={styles.keyInput}
              value={keyInput}
              onChangeText={setKeyInput}
              placeholder="sk-ant-..."
              placeholderTextColor={Colors.textMuted}
              secureTextEntry={!keyVisible}
              autoCapitalize="none"
              autoCorrect={false}
            />
            <TouchableOpacity onPress={() => setKeyVisible(!keyVisible)} style={styles.eyeBtn}>
              <Text style={styles.eyeText}>{keyVisible ? '隱' : '顯'}</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.keyActions}>
            <TouchableOpacity
              onPress={handleSaveKey}
              disabled={validating || !keyInput.trim()}
              style={[styles.saveBtn, (!keyInput.trim() || validating) && styles.disabledBtn]}
            >
              {validating
                ? <ActivityIndicator color={Colors.bgDeep} size="small" />
                : <Text style={styles.saveBtnText}>驗證並儲存</Text>}
            </TouchableOpacity>
            {hasApiKey && (
              <TouchableOpacity onPress={handleClearKey} style={styles.clearKeyBtn}>
                <Text style={styles.clearKeyText}>清除</Text>
              </TouchableOpacity>
            )}
          </View>
          {hasApiKey && <Text style={styles.keyStatus}>✓ 已儲存金鑰</Text>}
        </Section>

        {/* Divination preferences */}
        <Section title="占卜偏好" icon="✦">
          <ToggleRow
            label="啟用逆位牌"
            description="逆位牌提供更深層的能量解讀"
            value={reversedEnabled}
            onToggle={setReversed}
          />
          <ToggleRow
            label="觸覺反饋"
            description="翻牌時震動回饋"
            value={hapticEnabled}
            onToggle={setHaptic}
          />
          <ToggleRow
            label="每日靈性指引"
            description="首頁顯示今日靈訊與月相"
            value={showOracle}
            onToggle={setShowOracle}
          />
        </Section>

        {/* Danger zone */}
        <Section title="資料管理" icon="⚠️">
          <TouchableOpacity onPress={handleClearHistory} style={styles.dangerBtn}>
            <Text style={styles.dangerText}>清除所有占卜歷史</Text>
          </TouchableOpacity>
        </Section>

        {/* About */}
        <Section title="關於" icon="◎">
          <Text style={styles.aboutText}>神秘塔羅 v1.0.0</Text>
          <Text style={styles.aboutText}>由 Claude AI 驅動 · Anthropic</Text>
          <Text style={styles.aboutText}>占卜為心靈參考，不構成任何建議。</Text>
        </Section>
      </ScrollView>
    </SafeAreaView>
  );
}

function Section({ title, icon, children }: { title: string; icon: string; children: React.ReactNode }) {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionIcon}>{icon}</Text>
        <Text style={styles.sectionTitle}>{title}</Text>
      </View>
      <View style={styles.sectionBody}>{children}</View>
    </View>
  );
}

function ToggleRow({ label, description, value, onToggle }: {
  label: string; description: string; value: boolean; onToggle: (v: boolean) => void;
}) {
  return (
    <View style={styles.toggleRow}>
      <View style={styles.toggleText}>
        <Text style={styles.toggleLabel}>{label}</Text>
        <Text style={styles.toggleDesc}>{description}</Text>
      </View>
      <Switch
        value={value}
        onValueChange={onToggle}
        trackColor={{ false: '#333', true: Colors.goldDim }}
        thumbColor={value ? Colors.gold : '#777'}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bgDeep },
  scroll: { paddingHorizontal: 20, paddingBottom: 40 },
  pageTitle: { color: Colors.gold, fontSize: 24, fontWeight: 'bold', letterSpacing: 2, marginVertical: 24 },
  section: { marginBottom: 24 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  sectionIcon: { fontSize: 16 },
  sectionTitle: { color: Colors.textSecondary, fontSize: 13, letterSpacing: 1, fontWeight: 'bold' },
  sectionBody: { backgroundColor: Colors.bgCard, borderRadius: 14, padding: 16, gap: 12 },
  hint: { color: Colors.textMuted, fontSize: 12, lineHeight: 18 },
  keyRow: { flexDirection: 'row', gap: 8 },
  keyInput: {
    flex: 1,
    backgroundColor: Colors.bgElevated,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: Colors.textPrimary,
    fontSize: 13,
    borderWidth: 1,
    borderColor: Colors.positionBorder,
  },
  eyeBtn: {
    backgroundColor: Colors.bgElevated,
    borderRadius: 10,
    paddingHorizontal: 14,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.positionBorder,
  },
  eyeText: { color: Colors.textSecondary, fontSize: 12 },
  keyActions: { flexDirection: 'row', gap: 10 },
  saveBtn: {
    flex: 1,
    backgroundColor: Colors.gold,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  disabledBtn: { opacity: 0.4 },
  saveBtnText: { color: Colors.bgDeep, fontWeight: 'bold', fontSize: 14 },
  clearKeyBtn: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.error,
    justifyContent: 'center',
  },
  clearKeyText: { color: Colors.error, fontSize: 13 },
  keyStatus: { color: Colors.success, fontSize: 12 },
  toggleRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  toggleText: { flex: 1, gap: 2 },
  toggleLabel: { color: Colors.textPrimary, fontSize: 14 },
  toggleDesc: { color: Colors.textMuted, fontSize: 11 },
  dangerBtn: {
    borderWidth: 1,
    borderColor: Colors.error,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  dangerText: { color: Colors.error, fontSize: 14 },
  aboutText: { color: Colors.textMuted, fontSize: 12 },
});
