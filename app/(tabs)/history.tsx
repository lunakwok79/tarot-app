import React from 'react';
import { FlatList, View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useHistoryStore } from '../../src/stores/historyStore';
import { Colors } from '../../src/constants/theme';
import { ReadingHistoryEntry } from '../../src/types/reading';

function HistoryItem({ entry, onDelete }: { entry: ReadingHistoryEntry; onDelete: () => void }) {
  const date = new Date(entry.createdAt);
  const dateStr = `${date.getMonth() + 1}/${date.getDate()} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;

  const answerColors: Record<string, string> = { '是': '#86EFAC', '否': '#FCA5A5', '也許': '#FCD34D' };

  return (
    <View style={styles.item}>
      <View style={styles.itemHeader}>
        <View style={styles.spreadBadge}>
          <Text style={styles.spreadLabel}>{entry.spreadLabelZh}</Text>
        </View>
        {entry.yesNoAnswer && (
          <Text style={[styles.yesNo, { color: answerColors[entry.yesNoAnswer] }]}>
            {entry.yesNoAnswer}
          </Text>
        )}
        <Text style={styles.date}>{dateStr}</Text>
      </View>

      {entry.question ? (
        <Text style={styles.question}>「{entry.question}」</Text>
      ) : (
        <Text style={styles.questionMuted}>無特定問題</Text>
      )}

      <Text style={styles.cards}>{entry.cardNames.join(' · ')}</Text>
      <Text style={styles.preview}>{entry.interpretationPreview}…</Text>

      <TouchableOpacity onPress={onDelete} style={styles.deleteBtn}>
        <Text style={styles.deleteText}>刪除</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function HistoryScreen() {
  const entries = useHistoryStore((s) => s.entries);
  const removeEntry = useHistoryStore((s) => s.removeEntry);
  const clearHistory = useHistoryStore((s) => s.clearHistory);

  const confirmDelete = (id: string) => {
    Alert.alert('刪除記錄', '確定要刪除這次占卜記錄嗎？', [
      { text: '取消', style: 'cancel' },
      { text: '刪除', style: 'destructive', onPress: () => removeEntry(id) },
    ]);
  };

  const confirmClear = () => {
    Alert.alert('清除所有記錄', '確定要清除所有占卜歷史嗎？此操作無法復原。', [
      { text: '取消', style: 'cancel' },
      { text: '全部清除', style: 'destructive', onPress: clearHistory },
    ]);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>占卜歷史</Text>
        {entries.length > 0 && (
          <TouchableOpacity onPress={confirmClear}>
            <Text style={styles.clearBtn}>清除全部</Text>
          </TouchableOpacity>
        )}
      </View>

      {entries.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyEmoji}>📜</Text>
          <Text style={styles.emptyText}>尚無占卜記錄</Text>
          <Text style={styles.emptySubtext}>完成第一次占卜後，記錄將會在此顯示</Text>
        </View>
      ) : (
        <FlatList
          data={entries}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <HistoryItem entry={item} onDelete={() => confirmDelete(item.id)} />
          )}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bgDeep },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 20, paddingVertical: 20,
  },
  title: { color: Colors.gold, fontSize: 22, fontWeight: 'bold', letterSpacing: 2 },
  clearBtn: { color: Colors.error, fontSize: 13 },
  list: { paddingHorizontal: 20, gap: 12, paddingBottom: 24 },
  item: {
    backgroundColor: Colors.bgCard,
    borderRadius: 14,
    padding: 16,
    gap: 8,
    borderWidth: 1,
    borderColor: 'rgba(212,175,55,0.15)',
  },
  itemHeader: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  spreadBadge: {
    backgroundColor: 'rgba(212,175,55,0.15)',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  spreadLabel: { color: Colors.gold, fontSize: 11 },
  yesNo: { fontWeight: 'bold', fontSize: 14 },
  date: { color: Colors.textMuted, fontSize: 11, marginLeft: 'auto' },
  question: { color: Colors.textPrimary, fontSize: 13, fontStyle: 'italic' },
  questionMuted: { color: Colors.textMuted, fontSize: 12 },
  cards: { color: Colors.crystal, fontSize: 12 },
  preview: { color: Colors.textSecondary, fontSize: 12, lineHeight: 18 },
  deleteBtn: { alignSelf: 'flex-end' },
  deleteText: { color: Colors.textMuted, fontSize: 11 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  emptyEmoji: { fontSize: 48 },
  emptyText: { color: Colors.textSecondary, fontSize: 18 },
  emptySubtext: { color: Colors.textMuted, fontSize: 13, textAlign: 'center', paddingHorizontal: 40 },
});
