import React from 'react';
import { View, Text, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type Props = { title?: string; showBack?: boolean; onBack?: () => void };

export default function Header({ title, showBack, onBack }: Props) {
	return (
		<View style={{ marginTop: 20, paddingHorizontal: 20, paddingTop: 14, paddingBottom: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
			<Text style={{ color: '#0EA5E9', fontFamily: 'Poppins_900Black', fontSize: 20 }}>AQUA <Text style={{ color: '#111827', fontFamily: 'Poppins_800ExtraBold', fontSize: 20 }}>TRACK</Text></Text>
			<View style={{ flexDirection: 'row', alignItems: 'center' }}>
				<Ionicons name="notifications-outline" size={22} color="#111827" />
				<Image 
					source={require('../../assets/avatar.png')} 
					style={{ width: 28, height: 28, borderRadius: 14, marginLeft: 10 }} 
				/>
			</View>
		</View>
	);
}
