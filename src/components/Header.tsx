import React, { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import NotificationService from '../utils/NotificationService';

type Props = { 
	title?: string; 
	showBack?: boolean; 
	onBack?: () => void;
	onNotificationPress?: () => void;
};

export default function Header({ title, showBack, onBack, onNotificationPress }: Props) {
	const [unreadCount, setUnreadCount] = useState(0);

	useEffect(() => {
		const loadUnreadCount = async () => {
			const notificationService = NotificationService.getInstance();
			const count = await notificationService.getUnreadNotificationCount();
			setUnreadCount(count);
		};

		loadUnreadCount();

		// Update count periodically
		const interval = setInterval(loadUnreadCount, 30000); // Every 30 seconds

		return () => clearInterval(interval);
	}, []);

	return (
		<View style={{ backgroundColor: '#FFFFFF', marginTop: 20, paddingHorizontal: 20, paddingTop: 14, paddingBottom: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
			<View style={{ flexDirection: 'row', alignItems: 'center' }}>
				{showBack && (
					<TouchableOpacity onPress={onBack} style={{ marginRight: 10 }}>
						<Ionicons name="arrow-back" size={24} color="#111827" />
					</TouchableOpacity>
				)}
				<Text style={{ color: '#0EA5E9', fontFamily: 'Poppins_900Black', fontSize: 20 }}>
					{title || 'AQUA'} 
					{!title && <Text style={{ color: '#111827', fontFamily: 'Poppins_800ExtraBold', fontSize: 20 }}> TRACK</Text>}
				</Text>
			</View>
			{!showBack && (
				<View style={{ flexDirection: 'row', alignItems: 'center' }}>
					<TouchableOpacity onPress={onNotificationPress} style={{ position: 'relative' }}>
						<Ionicons name="notifications-outline" size={22} color="#111827" />
						{unreadCount > 0 && (
							<View style={{ 
								position: 'absolute', 
								top: -8, 
								right: -8, 
								backgroundColor: '#EF4444', 
								borderRadius: 10, 
								minWidth: 20, 
								height: 20, 
								justifyContent: 'center', 
								alignItems: 'center',
								borderWidth: 2,
								borderColor: '#FFFFFF'
							}}>
								<Text style={{ 
									color: '#FFFFFF', 
									fontSize: 12, 
									fontWeight: 'bold',
									textAlign: 'center'
								}}>
									{unreadCount > 99 ? '99+' : unreadCount}
								</Text>
							</View>
						)}
					</TouchableOpacity>
					<Image 
						source={require('../../assets/avatar.png')} 
						style={{ width: 28, height: 28, borderRadius: 14, borderColor: '#E5F1FF', borderWidth: 2, marginLeft: 10 }} 
					/>
				</View>
			)}
		</View>
	);
}
