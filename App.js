import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, ScrollView } from 'react-native';
import { pilots } from './pilots';

function StarRating({ count }) {
  return <Text style={styles.stars}>{'⭐'.repeat(count)}</Text>;
}

function InfoRow({ label, value }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

function PilotCard({ pilot }) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.cardHeaderLabel}>SUPER TRUNFO</Text>
        <Text style={styles.cardHeaderTitle}>FÓRMULA 1 🏎️</Text>
      </View>

      <Image source={pilot.image} style={styles.pilotImage} resizeMode="cover" />

      <View style={styles.cardBody}>
        <Text style={styles.pilotName}>{pilot.name}</Text>
        <Text style={styles.pilotDescription}>{pilot.description}</Text>

        <View style={styles.divider} />

        <InfoRow label="Equipe" value={pilot.team} />
        <InfoRow label="País" value={pilot.country} />

        <View style={styles.starsRow}>
          <Text style={styles.starsLabel}>Avaliação</Text>
          <StarRating count={pilot.stars} />
        </View>
      </View>
    </View>
  );
}

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <View style={styles.appHeader}>
        <Text style={styles.appHeaderText}>🏁 SUPER TRUNFO F1</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {pilots.map((pilot) => (
          <PilotCard key={pilot.id} pilot={pilot} />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },

  appHeader: {
    backgroundColor: '#E10600',
    paddingTop: 50,
    paddingBottom: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 4,
    elevation: 6,
  },
  appHeaderText: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
    letterSpacing: 2,
  },

  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingVertical: 20,
    paddingHorizontal: 16,
    alignItems: 'center',
    gap: 24,
  },

  card: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },

  cardHeader: {
    backgroundColor: '#E10600',
    paddingVertical: 10,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardHeaderLabel: {
    color: '#FFCC00',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  cardHeaderTitle: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  pilotImage: {
    width: '100%',
    height: 220,
    backgroundColor: '#ddd',
  },

  cardBody: {
    padding: 16,
  },

  pilotName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1a1a2e',
    marginBottom: 6,
  },
  pilotDescription: {
    fontSize: 13,
    color: '#555',
    lineHeight: 19,
    marginBottom: 12,
  },

  divider: {
    height: 1,
    backgroundColor: '#E10600',
    marginBottom: 12,
    opacity: 0.3,
  },

  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  infoLabel: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#E10600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  infoValue: {
    fontSize: 13,
    color: '#333',
    fontWeight: '500',
    flexShrink: 1,
    textAlign: 'right',
  },

  starsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
    backgroundColor: '#FFF9E6',
    padding: 10,
    borderRadius: 8,
  },
  starsLabel: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#E10600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  stars: {
    fontSize: 18,
  },
});
