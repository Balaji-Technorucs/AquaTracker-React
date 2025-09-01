import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../theme/ThemeProvider';
import Header from '../components/Header';
import Svg, { Path, Line, Rect, Circle } from 'react-native-svg';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const Bar: React.FC<{ value: number; active?: boolean }> = ({ value, active }) => {
	const height = Math.max(16, Math.min(220, value));
	return (
		<View style={{ alignItems: 'center' }}>
			<View
				style={{
					width: 30,
					height,
					borderRadius: 8,
					backgroundColor: active ? '#1095F6' : '#DDE9F7'
				}}
			/>
		</View>
	);
};

const HistoryScreen: React.FC = () => {
	const { colors } = useTheme();
	const navigation = useNavigation();
	return (
		<ScrollView style={{ flex: 1, backgroundColor: colors.background }} contentContainerStyle={{ paddingBottom: 28 }}>
			<LinearGradient colors={["#F6FBFF", "#EAF4FF"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 360 }} />
			<Header onNotificationPress={() => navigation.navigate('Notifications' as never)} />
			<View style={{ paddingHorizontal: 20 }}>
				<Text style={{ fontWeight: '800', color: colors.text, fontSize: 18, marginBottom: 10 }}>Hydration history</Text>
				{/* Subheader */}
				<View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
					<Text style={{ color: '#6B7280' }}>Last week</Text>
					<View style={{ flexDirection: 'row', backgroundColor: '#F1F5F9', borderRadius: 20, padding: 4 }}>
						<View style={[styles.segment, { backgroundColor: 'transparent' }]}><Text style={styles.segmentText}>Day</Text></View>
						<View style={[styles.segment, { backgroundColor: '#1095F6' }]}><Text style={[styles.segmentText, { color: '#fff', fontWeight: '800' }]}>Week</Text></View>
						<View style={[styles.segment, { backgroundColor: 'transparent' }]}><Text style={styles.segmentText}>Month</Text></View>
					</View>
				</View>

				{/* Chart card */}
				<LinearGradient colors={["#FFFFFF", "#F4F8FF"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={[styles.card, styles.chartCard] }>
					<View style={{ height: 240 }}>
						{(() => {
							const max = 500;
							const values = [300, 420, 450, 500, 520, 490];
							const chartHeight = 180;
							const baselineY = 210;
							const leftPadding = 40;
							const barWidth = 30;
							const colGap = 18;

							// x centers for each bar
							const centers = values.map((_, i) => leftPadding + 10 + i * (barWidth + colGap) + barWidth / 2);
							const yFromVal = (v: number) => baselineY - Math.max(6, (v / max) * chartHeight);

							// Build smooth quadratic path through centers
							let d = `M ${centers[0]} ${yFromVal(values[0])}`;
							for (let i = 0; i < centers.length - 1; i++) {
								const x_mid = (centers[i] + centers[i + 1]) / 2;
								const y_mid = (yFromVal(values[i]) + yFromVal(values[i + 1])) / 2;
								d += ` Q ${centers[i]}, ${yFromVal(values[i])} ${x_mid}, ${y_mid}`;
							}
							// finish to last point
							d += ` T ${centers[centers.length - 1]} ${yFromVal(values[values.length - 1])}`;

							const wedIndex = 2;
							const wedX = centers[wedIndex];
							const wedY = yFromVal(values[wedIndex]);

							return (
								<Svg width="100%" height="100%" viewBox="0 0 320 240" preserveAspectRatio="xMidYMid meet">
									{/* Axes */}
									<Line x1={leftPadding} y1={20} x2={leftPadding} y2={baselineY} stroke="#E5E7EB" strokeWidth="1" />
									<Line x1={leftPadding} y1={baselineY} x2={310} y2={baselineY} stroke="#E5E7EB" strokeWidth="1" />
									{/* Gridlines */}
									<Line x1={leftPadding} y1={baselineY - (250 / max) * chartHeight} x2={310} y2={baselineY - (250 / max) * chartHeight} stroke="#EEF2F7" strokeWidth="1" />
									<Line x1={leftPadding} y1={baselineY - (500 / max) * chartHeight} x2={310} y2={baselineY - (500 / max) * chartHeight} stroke="#EEF2F7" strokeWidth="1" />

									{/* Bars */}
									{values.map((v, i) => {
										const h = Math.max(6, (v / max) * chartHeight);
										const x = leftPadding + 10 + i * (barWidth + colGap);
										const y = baselineY - h;
										return (
											<Rect key={i} x={x} y={y} width={barWidth} height={h} rx={8} ry={8} fill={i === 2 ? '#1095F6' : '#DDE9F7'} />
										);
									})}

									{/* Curve through centers */}
									<Path d={d} stroke="#1095F6" strokeWidth="2" fill="none" opacity="0.7" />
									{/* Dot at WED */}
									<Circle cx={wedX} cy={wedY} r={4} fill="#1095F6" />
								</Svg>
							);
						})()}

						{/* Y-axis labels (outside SVG for crisp text) */}
						<View style={{ position: 'absolute', left: 8, bottom: 24 }}>
							<Text style={{ fontSize: 10, color: '#94A3B8' }}>0</Text>
						</View>
						<View style={{ position: 'absolute', left: 4, bottom: 116 }}>
							<Text style={{ fontSize: 10, color: '#94A3B8' }}>250</Text>
						</View>
						<View style={{ position: 'absolute', left: 4, top: 12 }}>
							<Text style={{ fontSize: 10, color: '#94A3B8' }}>500</Text>
						</View>
						{/* Tooltip over WED */}
						<View style={{ position: 'absolute', left: '46%', top: 6, backgroundColor: '#fff', borderRadius: 10, paddingVertical: 4, paddingHorizontal: 8, elevation: 2, shadowColor: '#00000022', shadowOpacity: 0.1, shadowRadius: 6 }}>
							<Text style={{ fontWeight: '700', color: '#111827' }}>450 ML</Text>
						</View>
					</View>
				</LinearGradient>

				{/* Insights */}
				{/* More Insights container with two items */}
				<LinearGradient colors={["#FFFFFF", "#F7FAFF"]} style={[styles.card, { marginTop: 14 }]}> 
					<View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10 }}>
						<Ionicons name="flash-outline" size={18} color="#94A3B8" />
						<Text style={{ marginLeft: 8, color: '#6B7280', fontWeight: '700' }}>More Insights</Text>
					</View>
					<View style={{ flexDirection: 'row' }}>
						<LinearGradient colors={["#0C95DF", "#6BBEEA"]} style={[styles.insightPill, { marginRight: 12 }]}> 
							<Text style={{ fontWeight: '900', color: '#fff', fontSize: 18 }}>5.50 Lts</Text>
							<Text style={{ color: '#E6F4FF' }}>Most liters drunk per day</Text>
						</LinearGradient>
						<View style={[styles.insightPill, { backgroundColor: '#F7F9FA', borderWidth: 1, borderColor: '#EEEEEE' }]}> 
							<Text style={{ fontWeight: '900', color: '#1E6E99', fontSize: 18 }}>3 Lts</Text>
							<Text style={{ color: '#1E6E99' }}>Daily drinking average</Text>
						</View>
					</View>
				</LinearGradient>

				{/* Weekly rewind */}
				<LinearGradient colors={["#FFFFFF", "#F7FAFF"]} style={[styles.card, { marginTop: 14 }]}> 
					<Text style={{ color: colors.subtleText, marginBottom: 10, fontWeight: '700' }}>Weekly rewind</Text>
					{[
						{ amount: '3000 ML', goal: '3000 ML', note: 'Target completed', tone: '#0C95DF' },
						{ amount: '2500 ML', goal: '3000 ML', note: '500 ML missed', tone: '#EF4444' }
					].map((row, i) => (
						<View key={i} style={{ paddingVertical: 12, borderBottomWidth: i === 1 ? 0 : 1, borderColor: '#EEF2F7', flexDirection: 'row', justifyContent: 'space-between' }}>
							<Text style={{ fontWeight: '700', color: row.tone }}>{row.amount} <Text style={{ color: colors.text }}>/ {row.goal}</Text></Text>
							<Text style={{ color: colors.subtleText }}>{row.note}</Text>
						</View>
					))}
				</LinearGradient>
			</View>
		</ScrollView>
	);
};

export default HistoryScreen;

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
	},
	chartCard: {
		overflow: 'hidden'
	},
	insightCard: {
		borderWidth: 1,
		borderColor: '#E6EFFA'
	},
	axisText: {
		fontSize: 10,
		color: '#94A3B8',
		marginTop: 6
	},
	segment: {
		paddingHorizontal: 12,
		paddingVertical: 6,
		borderRadius: 16,
		marginHorizontal: 2
	},
	segmentText: {
		fontSize: 12,
		color: '#111827'
	},
	insightPill: {
		flex: 1,
		borderRadius: 14,
		paddingVertical: 16,
		paddingHorizontal: 16
	}
});
