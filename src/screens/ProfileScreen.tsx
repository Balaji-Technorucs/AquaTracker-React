import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Header from '../components/Header';
import { useNavigation } from '@react-navigation/native';

const ProfileScreen: React.FC = () => {
	const navigation = useNavigation();
	return (
		<View style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
			<LinearGradient colors={["#F6FBFF", "#EAF4FF"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 340 }} />
			<Header onNotificationPress={() => navigation.navigate('Notifications' as never)} />
			<View style={{ paddingHorizontal: 20 }}>
				<Text style={{ fontWeight: '700', color: '#111827', marginBottom: 12 }}>My Profile</Text>
				<LinearGradient colors={["#FFFFFF", "#F4F8FF"]} style={styles.card}>
					<View style={{ alignItems: 'center', marginBottom: 12 }}>
						<Image 
							source={require('../../assets/avatar.png')}
							style={{ 
								width: 96, 
								height: 96, 
								borderRadius: 48,
								borderWidth: 3,
								borderColor: '#E5F1FF'
							}} 
						/>
						<Text style={{ fontFamily: 'Poppins_800ExtraBold', color: '#111827', fontSize: 18 }}>Balaji M</Text>
						<Text style={{ fontFamily: 'Poppins_400Regular', color: '#6B7280', marginBottom: 10 }}>Joined Mar 2025</Text>
						<View style={{ paddingVertical: 8, paddingHorizontal: 12, borderRadius: 12, borderWidth: 1, borderColor: '#E5E7EB' }}>
							<Text>Scan & Add device</Text>
						</View>
					</View>

					<Text style={styles.sectionTitle}>My details</Text>
					{[
						{ label: 'Username', value: '@Balaji' },
						{ label: 'Email', value: 'Balaji@Technorucs.com' },
						{ label: 'Date of Birth', value: '17-02-2004' },
						{ label: 'Age', value: '21' },
						{ label: 'Weight (Kg)', value: '59' },
						{ label: 'Activity Level', value: 'Moderate (some exercise)' },
						{ label: 'Hydration rate (daily basis)', value: '6.3 / 10', accent: true }
					].map((row, i) => (
						<View key={i} style={styles.row}> 
							<Text style={styles.rowLabel}>{row.label}</Text>
							<Text style={[styles.rowValue, row.accent && { color: '#1095F6', fontWeight: '700' }]}>{row.value}</Text>
						</View>
					))}

					<View style={{ marginTop: 12, alignItems: 'flex-start' }}>
						<View style={{ backgroundColor: '#0F172A0D', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 10 }}>
							<Text>Edit details</Text>
						</View>
					</View>
				</LinearGradient>
			</View>
		</View>
	);
};

export default ProfileScreen;

const styles = StyleSheet.create({
	card: {
		borderRadius: 16,
		padding: 16,
		backgroundColor: '#fff',
		elevation: 3,
		shadowColor: '#00000022',
		shadowOpacity: 0.1,
		shadowRadius: 8
	},
	sectionTitle: {
		color: '#6B7280',
		marginBottom: 8,
		fontWeight: '700'
	},
	row: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		paddingVertical: 8,
		borderBottomWidth: 1,
		borderColor: '#EEF2F7'
	},
	rowLabel: {
		color: '#6B7280'
	},
	rowValue: {
		color: '#111827',
		fontWeight: '600'
	}
});
