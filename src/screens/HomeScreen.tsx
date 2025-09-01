import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal, TextInput, Pressable, Platform, Image } from 'react-native';
import { useTheme}  from '../theme/ThemeProvider';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Circle, Defs, LinearGradient as SvgLinearGradient, Stop } from 'react-native-svg';
import { Ionicons } from '@expo/vector-icons';
import Header from '../components/Header';
import { eventBus } from '../utils/EventBus';
import { useNavigation } from '@react-navigation/native';
import NotificationService from '../utils/NotificationService';

const HomeScreen: React.FC = () => {
	const { colors, typography, spacing, radii } = useTheme();
	const navigation = useNavigation();
	const [isGoalOpen, setGoalOpen] = useState<boolean>(false);
	const [targetMl, setTargetMl] = useState<string>('');
	const [frequency, setFrequency] = useState<'today' | 'daily'>('daily');

	const goal = 5000;
	const completed = 2000;
	const progress = completed / goal; // 0.64
	const radius = 90;
	const stroke = 22;
	const normalizedRadius = radius - stroke / 2;
	const circumference = normalizedRadius * 2 * Math.PI;
	const strokeDashoffset = circumference - progress * circumference;

	const quickAdd: number[] = [300, 500, 750];
	const timeline: Array<{ id: string; amount: number; time: string; ago: string }> = [
		{ id: '1', amount: 450, time: '10:30 PM', ago: '2 hours ago' },
		{ id: '2', amount: 300, time: '9:00 PM', ago: '3 hours ago' },
		{ id: '3', amount: 500, time: '11:00 PM', ago: '4 hours ago' },
		{ id: '4', amount: 750, time: '7:00 PM', ago: '5 hours ago' },
		{ id: '5', amount: 1000, time: '4:00 PM', ago: '6 hours ago' },
		{ id: '6', amount: 1250, time: '1:00 PM', ago: '7 hours ago' },
		{ id: '7', amount: 1500, time: '12:00 PM', ago: '8 hours ago' },
		{ id: '8', amount: 1750, time: '11:00 AM', ago: '9 hours ago' },
		{ id: '9', amount: 300, time: '9:00 PM', ago: '3 hours ago' }
	];

	useEffect(() => {
		const off = eventBus.on('open-add', () => setGoalOpen(true));
		return off;
	}, []);

	return (
		<ScrollView contentContainerStyle={{ paddingBottom: 24 }} style={{ flex: 1, backgroundColor: colors.background }}>
			{/* Soft page background gradient */}
			<LinearGradient
				colors={["#F6FBFF", "#EAF4FF"]}
				start={{ x: 0, y: 0 }}
				end={{ x: 1, y: 1 }}
				style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 340 }}
			/>
			<Header onNotificationPress={() => navigation.navigate('Notifications' as never)} />

			<View style={{ paddingHorizontal: 20, paddingTop: 8 }}>
				<Text style={{ color: colors.text, fontSize: 24, fontFamily: 'Poppins_800ExtraBold' }}>Good Morning,</Text>
				<Text style={{ color: colors.text, fontSize: 24, fontFamily: 'Poppins_800ExtraBold', marginBottom: 8 }}>Balaji M!</Text>
				<Text style={{ color: colors.subtleText, marginBottom: 20, fontFamily: 'Poppins_400Regular' }}>Start your day with a glass of water.</Text>

				<View style={{ alignItems: 'center', marginBottom: 20 }}>
					<LinearGradient colors={["#F7FBFF", "#E9F4FF"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ padding: 16, borderRadius: 20 }}>
						<View style={{ width: 240, height: 240, alignItems: 'center', justifyContent: 'center' }}>
							<Svg height="240" width="240">
								<Defs>
									<SvgLinearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
										<Stop offset="0%" stopColor="#1095F6" />
										<Stop offset="100%" stopColor="#0EA5E9" />
									</SvgLinearGradient>
								</Defs>
								{/* Track */}
								<Circle stroke="#E5EEF6" fill="transparent" strokeWidth={stroke} cx="120" cy="120" r={normalizedRadius} />
								{/* Tick marks */}
								<Circle
									stroke="#1ba9ff33"
									fill="transparent"
									strokeWidth={8}
									strokeDasharray="2 8"
									strokeLinecap="round"
									transform={`rotate(-90 120 120)`}
									cx="120"
									cy="120"
									r={normalizedRadius + 1}
								/>
								{/* Progress */}
								<Circle
									stroke="url(#ringGrad)"
									fill="transparent"
									strokeWidth={stroke}
									strokeDasharray={`${circumference} ${circumference}`}
									strokeDashoffset={strokeDashoffset}
									transform={`rotate(-90 120 120)`}
									cx="120"
									cy="120"
									r={normalizedRadius}
								/>
							</Svg>
							{/* Center copy */}
							<View style={{ position: 'absolute', alignItems: 'center' }}>
								<Text style={{ color: colors.text, fontSize: 22, fontWeight: '800' }}>{completed} ML</Text>
								<Text style={{ color: colors.subtleText, fontSize: 12 }}>Completed today</Text>
								<Text style={{ color: colors.subtleText, fontSize: 12 }}>of {goal}ML</Text>
							</View>
							{/* Percentage badge */}
							<View style={{ position: 'absolute', right: 42, top: 66, backgroundColor: '#fff', borderRadius: 18, paddingVertical: 6, paddingHorizontal: 10, elevation: 2, shadowColor: '#00000022', shadowOpacity: 0.1, shadowRadius: 8 }}>
								<Text style={{ color: '#1095F6', fontWeight: '800' }}>{Math.round(progress * 100)}%</Text>
							</View>
						</View>
					</LinearGradient>
				</View>

				<Text style={{ color: colors.text, fontWeight: '800', textAlign: 'center', marginBottom: 12 }}>Quick Add</Text>
				<View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
					{quickAdd.map(q => (
						<TouchableOpacity key={q} activeOpacity={0.9} style={{ flex: 1, marginRight: q !== quickAdd[quickAdd.length - 1] ? 12 : 0 }}>
							<LinearGradient colors={["#0C95DF", "#42BDFF"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ padding: 16, borderRadius: radii.md, alignItems: 'center' }}>
								<Text style={{ color: '#fff', fontWeight: '800' }}>{q} ML</Text>
							</LinearGradient>
						</TouchableOpacity>
					))}
				</View>

				{/* Test Notification Button */}
				<TouchableOpacity 
					onPress={async () => {
						const notificationService = NotificationService.getInstance();
						await notificationService.scheduleLocalNotificationTest();
						alert('Local notification scheduled! It will appear in 2 seconds.');
					}}
					style={{ 
						backgroundColor: '#FF6B6B', 
						padding: 12, 
						borderRadius: 8, 
						alignItems: 'center', 
						marginBottom: 12 
					}}
				>
					<Text style={{ color: '#fff', fontWeight: '600' }}>🔔 Test Local Notification</Text>
				</TouchableOpacity>

				{/* Custom amount input + Add button */}
				<View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 16 }}>
					<View style={{ flex: 1, backgroundColor: '#fff', borderRadius: 12, borderWidth: 1, borderColor: colors.border }}>
						<TextInput
							placeholder="Custom amount (ML)"
							keyboardType="numeric"
							value={targetMl}
							onChangeText={setTargetMl}
							style={{ paddingHorizontal: 14, paddingVertical: Platform.select({ ios: 14, android: 8, default: 10 }) as number }}
						/>
					</View>
					<TouchableOpacity onPress={() => setGoalOpen(true)} activeOpacity={0.9} style={{ marginLeft: 10 }}>
						<View style={{ backgroundColor: '#1095F6', paddingHorizontal: 18, paddingVertical: 12, borderRadius: 10 }}>
							<Text style={{ color: '#fff', fontWeight: '800' }}>Add</Text>
						</View>
					</TouchableOpacity>
				</View>

				<View style={{ backgroundColor: '#fff', borderRadius: 16, padding: 16, elevation: 2, shadowColor: '#00000022', shadowOpacity: 0.1, shadowRadius: 8, shadowOffset: { width: 0, height: 2 } }}>
					<Text style={{ color: colors.text, fontWeight: '700', marginBottom: 8 }}>Today's timeline</Text>
					{timeline.map(item => (
						<View key={item.id} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 12 }}>
							<Ionicons name="water" color={colors.text} />
							<Text style={{ color: colors.text, fontWeight: '700' }}>{item.amount} ML</Text>
							<Text style={{ color: colors.subtleText }}>{item.time} · {item.ago}</Text>
						</View>
					))}
				</View>
			</View>

			{/* Set New Goal Modal */}
			<Modal visible={isGoalOpen} transparent animationType="fade" onRequestClose={() => setGoalOpen(false)}>
				<View style={styles.modalBackdrop}>
					<View style={[styles.modalCard, { backgroundColor: colors.background, borderColor: colors.border }]}> 
						<Text style={[styles.modalTitle, { color: colors.text }]}>Set New Goal</Text>
						<View style={{ backgroundColor: '#fff', borderRadius: 12, borderWidth: 1, borderColor: colors.border, marginBottom: 12 }}>
							<TextInput
								placeholder="Enter target (ML)"
								keyboardType="numeric"
								value={targetMl}
								onChangeText={setTargetMl}
								style={{ paddingHorizontal: 14, paddingVertical: Platform.select({ ios: 14, android: 8, default: 10 }) as number }}
							/>
						</View>
						<Text style={{ color: colors.subtleText, marginBottom: 8 }}>Frequency</Text>
						<View style={{ flexDirection: 'row', marginBottom: 16 }}>
							<Pressable onPress={() => setFrequency('today')} style={({ pressed }) => [styles.chip, { borderColor: colors.border, backgroundColor: frequency === 'today' ? '#fff' : 'transparent', opacity: pressed ? 0.85 : 1 }]}>
								<Text style={{ color: colors.text }}>Today</Text>
							</Pressable>
							<Pressable onPress={() => setFrequency('daily')} style={({ pressed }) => [styles.chip, { borderColor: colors.primary, backgroundColor: frequency === 'daily' ? '#E6F2FF' : 'transparent', opacity: pressed ? 0.85 : 1 }]}>
								<Text style={{ color: colors.text }}>Daily</Text>
							</Pressable>
						</View>

						<View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
							<TouchableOpacity onPress={() => setGoalOpen(false)} activeOpacity={0.9} style={{ flex: 1, marginRight: 10 }}>
								<View style={{ backgroundColor: '#EDEDED', paddingVertical: 14, borderRadius: 12, alignItems: 'center' }}>
									<Text style={{ color: colors.text, fontWeight: '600' }}>Close</Text>
								</View>
							</TouchableOpacity>
							<TouchableOpacity onPress={() => setGoalOpen(false)} activeOpacity={0.9} style={{ flex: 1 }}>
								<View style={{ backgroundColor: colors.primary, paddingVertical: 14, borderRadius: 12, alignItems: 'center' }}>
									<Text style={{ color: '#fff', fontWeight: '700' }}>Save</Text>
								</View>
							</TouchableOpacity>
						</View>
					</View>
				</View>
			</Modal>
		</ScrollView>
	);
};

export default HomeScreen;

const styles = StyleSheet.create({
	modalBackdrop: {
		flex: 1,
		backgroundColor: 'rgba(0,0,0,0.3)',
		alignItems: 'center',
		justifyContent: 'center',
		padding: 20
	},
	modalCard: {
		width: '100%',
		borderRadius: 16,
		borderWidth: 1,
		padding: 16,
		shadowColor: '#00000033',
		shadowOpacity: 0.2,
		shadowRadius: 12,
		shadowOffset: { width: 0, height: 4 },
		elevation: 6
	},
	modalTitle: {
		textAlign: 'center',
		marginBottom: 12,
		fontWeight: '700'
	},
	chip: {
		borderWidth: 1,
		borderRadius: 10,
		paddingVertical: 8,
		paddingHorizontal: 14,
		marginRight: 10
	}
});
