import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Header from '../components/Header';
import { useNavigation } from '@react-navigation/native';

const Pill: React.FC<{ label: string; active?: boolean }>=({ label, active }) => (
	<View style={{ paddingHorizontal: 14, paddingVertical: 10, borderRadius: 10, borderWidth: 1, borderColor: active ? '#0EA5E9' : '#E5E7EB', backgroundColor: active ? '#E8F5FF' : '#fff' }}>
		<Text style={{ color: active ? '#0EA5E9' : '#111827' }}>{label}</Text>
	</View>
);

const DeviceRow: React.FC<{ title: string; meta: string; highlight?: boolean }>=({ title, meta, highlight }) => (
	<View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 12, borderRadius: 12, borderWidth: 1, borderColor: '#E5E7EB', marginBottom: 10 }}>
		<View>
			<Text style={{ fontWeight: '700', color: '#111827' }}>{title}</Text>
			<Text style={{ color: highlight ? '#1095F6' : '#6B7280' }}>{meta}</Text>
		</View>
		<View style={{ backgroundColor: '#FEE2E2', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 8 }}>
			<Text style={{ color: '#DC2626' }}>Logout</Text>
		</View>
	</View>
);

const SettingsScreen: React.FC = () => {
	const navigation = useNavigation();
	return (
		<View style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
			<LinearGradient colors={["#F6FBFF", "#EAF4FF"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 340 }} />
			<Header onNotificationPress={() => navigation.navigate('Notifications' as never)} />
			<View style={{ paddingHorizontal: 20 }}>
				<Text style={{ fontWeight: '700', color: '#111827', marginBottom: 12 }}>Settings</Text>
				{/* Daily Water Goal */}
				<View style={styles.card}>
					<Text style={{ fontWeight: '700', marginBottom: 10 }}>Daily Water Goal</Text>
					<View style={{ backgroundColor: '#E8F5FF', borderRadius: 12, padding: 12, marginBottom: 10 }}>
						<Text style={{ fontWeight: '700', color: '#0EA5E9', marginBottom: 4 }}>Recommended for you:</Text>
						<Text>Based on your weight of <Text style={{ fontWeight: '700' }}>70kg</Text> and moderate activity level, we recommend <Text style={{ fontWeight: '700' }}>2.9L</Text>.</Text>
					</View>
					<View style={{ marginBottom: 10 }}>
						<View style={{ height: 4, borderRadius: 2, backgroundColor: '#1095F6', width: '40%' }} />
						<View style={{ height: 18 }} />
						<View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
							<Text>1L</Text>
							<Text>5L</Text>
						</View>
					</View>
					<View style={{ flexDirection: 'row' }}>
						<Pill label="Use recommended" />
						<View style={{ width: 10 }} />
						<Pill label="custom amount" active />
					</View>
				</View>

				{/* Connected devices */}
				<View style={styles.card}>
					<Text style={{ fontWeight: '700', marginBottom: 10 }}>Connected devices (3)</Text>
					<DeviceRow title="X1 Smart watch" meta="last active 12:30PM today" />
					<DeviceRow title="N1 Android (current device)" meta="active now" highlight />
					<DeviceRow title="MacBook Air" meta="last active 10:30AM yesterday" />
				</View>
			</View>
		</View>
	);
};

export default SettingsScreen;

const styles = StyleSheet.create({
	card: {
		borderRadius: 16,
		padding: 16,
		backgroundColor: '#fff',
		elevation: 3,
		shadowColor: '#00000022',
		shadowOpacity: 0.1,
		shadowRadius: 8,
		marginBottom: 12
	}
});
