import React, { useState } from 'react';
import {
    StyleSheet,
    ScrollView,
    TextInput,
    Pressable,
    View,
    Alert,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';

interface UserProfile {
    name: string;
    registrationNumber: string;
    email: string;
    phone: string;
    department: string;
    bio: string;
}

export default function ProfileScreen() {
    const colorScheme = useColorScheme();
    const [isEditing, setIsEditing] = useState(false);
    const [profile, setProfile] = useState<UserProfile>({
        name: '',
        registrationNumber: '',
        email: '',
        phone: '',
        department: '',
        bio: '',
    });

    const handleSave = () => {
        if (!profile.name || !profile.registrationNumber) {
            Alert.alert('Required Fields', 'Please fill in at least your name and registration number.');
            return;
        }
        setIsEditing(false);
        Alert.alert('Success', 'Profile updated successfully!');
    };

    const handleCancel = () => {
        setIsEditing(false);
    };

    const inputBackgroundColor = colorScheme === 'dark' ? '#2a2a2a' : '#f5f5f5';
    const inputBorderColor = colorScheme === 'dark' ? '#404040' : '#e0e0e0';
    const inputTextColor = colorScheme === 'dark' ? '#ffffff' : '#000000';

    return (
        <ThemedView style={styles.container}>
            <ThemedView style={styles.header}>
                <View style={styles.headerTop}>
                    <View>
                        <ThemedText type="title" style={styles.headerTitle}>Profile</ThemedText>
                        <ThemedText style={styles.headerSubtitle}>Manage your information</ThemedText>
                    </View>
                    <Pressable
                        style={[
                            styles.editButton,
                            { backgroundColor: Colors[colorScheme ?? 'light'].tint }
                        ]}
                        onPress={() => setIsEditing(!isEditing)}
                    >
                        <IconSymbol
                            size={20}
                            name={isEditing ? "xmark" : "pencil"}
                            color="#fff"
                        />
                    </Pressable>
                </View>
            </ThemedView>

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}
            >
                <ScrollView
                    style={styles.scrollView}
                    showsVerticalScrollIndicator={false}
                >
                    <View style={styles.content}>
                        {/* Avatar Section */}
                        <View style={styles.avatarSection}>
                            <View style={[
                                styles.avatarLarge,
                                { backgroundColor: Colors[colorScheme ?? 'light'].tint }
                            ]}>
                                <ThemedText style={styles.avatarLargeText}>
                                    {profile.name ? profile.name.split(' ').map(n => n[0]).join('').toUpperCase() : '?'}
                                </ThemedText>
                            </View>
                            {isEditing && (
                                <Pressable
                                    style={[
                                        styles.changeAvatarButton,
                                        {
                                            borderColor: colorScheme === 'dark' ? '#000' : '#fff',
                                            shadowColor: '#000',
                                            shadowOffset: { width: 0, height: 2 },
                                            shadowOpacity: 0.3,
                                            shadowRadius: 4,
                                            elevation: 5,
                                        }
                                    ]}
                                >
                                    <IconSymbol size={16} name="camera.fill" color="#fff" />
                                </Pressable>
                            )}
                        </View>

                        {/* Profile Form */}
                        <View style={[
                            styles.formCard,
                            {
                                backgroundColor: colorScheme === 'dark' ? '#1a1a1a' : '#ffffff',
                                borderColor: colorScheme === 'dark' ? '#333' : '#e0e0e0',
                            }
                        ]}>
                            {/* Name Field */}
                            <View style={styles.fieldContainer}>
                                <View style={styles.fieldLabel}>
                                    <IconSymbol
                                        size={20}
                                        name="person.fill"
                                        color={Colors[colorScheme ?? 'light'].icon}
                                    />
                                    <ThemedText style={styles.labelText}>Full Name *</ThemedText>
                                </View>
                                {isEditing ? (
                                    <TextInput
                                        style={[
                                            styles.input,
                                            {
                                                backgroundColor: inputBackgroundColor,
                                                borderColor: inputBorderColor,
                                                color: inputTextColor,
                                            }
                                        ]}
                                        value={profile.name}
                                        onChangeText={(text) => setProfile({ ...profile, name: text })}
                                        placeholder="Enter your full name"
                                        placeholderTextColor={colorScheme === 'dark' ? '#666' : '#999'}
                                    />
                                ) : (
                                    <ThemedText style={styles.valueText}>
                                        {profile.name || 'Not set'}
                                    </ThemedText>
                                )}
                            </View>

                            {/* Registration Number Field */}
                            <View style={styles.fieldContainer}>
                                <View style={styles.fieldLabel}>
                                    <IconSymbol
                                        size={20}
                                        name="number"
                                        color={Colors[colorScheme ?? 'light'].icon}
                                    />
                                    <ThemedText style={styles.labelText}>Registration Number *</ThemedText>
                                </View>
                                {isEditing ? (
                                    <TextInput
                                        style={[
                                            styles.input,
                                            {
                                                backgroundColor: inputBackgroundColor,
                                                borderColor: inputBorderColor,
                                                color: inputTextColor,
                                            }
                                        ]}
                                        value={profile.registrationNumber}
                                        onChangeText={(text) => setProfile({ ...profile, registrationNumber: text })}
                                        placeholder="Enter your registration number"
                                        placeholderTextColor={colorScheme === 'dark' ? '#666' : '#999'}
                                    />
                                ) : (
                                    <ThemedText style={styles.valueText}>
                                        {profile.registrationNumber || 'Not set'}
                                    </ThemedText>
                                )}
                            </View>

                            {/* Email Field */}
                            <View style={styles.fieldContainer}>
                                <View style={styles.fieldLabel}>
                                    <IconSymbol
                                        size={20}
                                        name="envelope.fill"
                                        color={Colors[colorScheme ?? 'light'].icon}
                                    />
                                    <ThemedText style={styles.labelText}>Email</ThemedText>
                                </View>
                                {isEditing ? (
                                    <TextInput
                                        style={[
                                            styles.input,
                                            {
                                                backgroundColor: inputBackgroundColor,
                                                borderColor: inputBorderColor,
                                                color: inputTextColor,
                                            }
                                        ]}
                                        value={profile.email}
                                        onChangeText={(text) => setProfile({ ...profile, email: text })}
                                        placeholder="Enter your email"
                                        placeholderTextColor={colorScheme === 'dark' ? '#666' : '#999'}
                                        keyboardType="email-address"
                                        autoCapitalize="none"
                                    />
                                ) : (
                                    <ThemedText style={styles.valueText}>
                                        {profile.email || 'Not set'}
                                    </ThemedText>
                                )}
                            </View>

                            {/* Phone Field */}
                            <View style={styles.fieldContainer}>
                                <View style={styles.fieldLabel}>
                                    <IconSymbol
                                        size={20}
                                        name="phone.fill"
                                        color={Colors[colorScheme ?? 'light'].icon}
                                    />
                                    <ThemedText style={styles.labelText}>Phone</ThemedText>
                                </View>
                                {isEditing ? (
                                    <TextInput
                                        style={[
                                            styles.input,
                                            {
                                                backgroundColor: inputBackgroundColor,
                                                borderColor: inputBorderColor,
                                                color: inputTextColor,
                                            }
                                        ]}
                                        value={profile.phone}
                                        onChangeText={(text) => setProfile({ ...profile, phone: text })}
                                        placeholder="Enter your phone number"
                                        placeholderTextColor={colorScheme === 'dark' ? '#666' : '#999'}
                                        keyboardType="phone-pad"
                                    />
                                ) : (
                                    <ThemedText style={styles.valueText}>
                                        {profile.phone || 'Not set'}
                                    </ThemedText>
                                )}
                            </View>

                            {/* Department Field */}
                            <View style={styles.fieldContainer}>
                                <View style={styles.fieldLabel}>
                                    <IconSymbol
                                        size={20}
                                        name="building.2.fill"
                                        color={Colors[colorScheme ?? 'light'].icon}
                                    />
                                    <ThemedText style={styles.labelText}>Department</ThemedText>
                                </View>
                                {isEditing ? (
                                    <TextInput
                                        style={[
                                            styles.input,
                                            {
                                                backgroundColor: inputBackgroundColor,
                                                borderColor: inputBorderColor,
                                                color: inputTextColor,
                                            }
                                        ]}
                                        value={profile.department}
                                        onChangeText={(text) => setProfile({ ...profile, department: text })}
                                        placeholder="Enter your department"
                                        placeholderTextColor={colorScheme === 'dark' ? '#666' : '#999'}
                                    />
                                ) : (
                                    <ThemedText style={styles.valueText}>
                                        {profile.department || 'Not set'}
                                    </ThemedText>
                                )}
                            </View>

                            {/* Bio Field */}
                            <View style={styles.fieldContainer}>
                                <View style={styles.fieldLabel}>
                                    <IconSymbol
                                        size={20}
                                        name="text.alignleft"
                                        color={Colors[colorScheme ?? 'light'].icon}
                                    />
                                    <ThemedText style={styles.labelText}>Bio</ThemedText>
                                </View>
                                {isEditing ? (
                                    <TextInput
                                        style={[
                                            styles.input,
                                            styles.textArea,
                                            {
                                                backgroundColor: inputBackgroundColor,
                                                borderColor: inputBorderColor,
                                                color: inputTextColor,
                                            }
                                        ]}
                                        value={profile.bio}
                                        onChangeText={(text) => setProfile({ ...profile, bio: text })}
                                        placeholder="Tell us about yourself"
                                        placeholderTextColor={colorScheme === 'dark' ? '#666' : '#999'}
                                        multiline
                                        numberOfLines={4}
                                    />
                                ) : (
                                    <ThemedText style={styles.valueText}>
                                        {profile.bio || 'Not set'}
                                    </ThemedText>
                                )}
                            </View>
                        </View>

                        {/* Action Buttons */}
                        {isEditing && (
                            <View style={styles.actionButtons}>
                                <Pressable
                                    style={[
                                        styles.button,
                                        styles.cancelButton,
                                        { borderColor: Colors[colorScheme ?? 'light'].tint }
                                    ]}
                                    onPress={handleCancel}
                                >
                                    <ThemedText style={[
                                        styles.buttonText,
                                        { color: Colors[colorScheme ?? 'light'].tint }
                                    ]}>
                                        Cancel
                                    </ThemedText>
                                </Pressable>
                                <Pressable
                                    style={[
                                        styles.button,
                                        styles.saveButton,
                                        { backgroundColor: Colors[colorScheme ?? 'light'].tint }
                                    ]}
                                    onPress={handleSave}
                                >
                                    <ThemedText style={[styles.buttonText, { color: '#fff' }]}>
                                        Save Changes
                                    </ThemedText>
                                </Pressable>
                            </View>
                        )}
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        paddingTop: 60,
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    headerTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    headerTitle: {
        fontSize: 32,
        fontWeight: 'bold',
    },
    headerSubtitle: {
        fontSize: 14,
        opacity: 0.7,
        marginTop: 4,
    },
    editButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 3,
    },
    keyboardView: {
        flex: 1,
    },
    scrollView: {
        flex: 1,
    },
    content: {
        paddingHorizontal: 16,
        paddingBottom: 32,
    },
    avatarSection: {
        alignItems: 'center',
        marginBottom: 32,
        position: 'relative',
    },
    avatarLarge: {
        width: 120,
        height: 120,
        borderRadius: 60,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 5,
    },
    avatarLargeText: {
        color: '#fff',
        fontSize: 48,
        fontWeight: 'bold',
    },
    changeAvatarButton: {
        position: 'absolute',
        bottom: 0,
        right: '35%',
        backgroundColor: '#007AFF',
        width: 36,
        height: 36,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 3,
    },
    formCard: {
        padding: 20,
        borderRadius: 16,
        borderWidth: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
        marginBottom: 20,
    },
    fieldContainer: {
        marginBottom: 24,
    },
    fieldLabel: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 8,
    },
    labelText: {
        fontSize: 14,
        fontWeight: '600',
        opacity: 0.8,
    },
    input: {
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderRadius: 12,
        borderWidth: 1,
        fontSize: 16,
    },
    textArea: {
        minHeight: 100,
        textAlignVertical: 'top',
        paddingTop: 12,
    },
    valueText: {
        fontSize: 16,
        paddingVertical: 8,
        opacity: 0.9,
    },
    actionButtons: {
        flexDirection: 'row',
        gap: 12,
    },
    button: {
        flex: 1,
        paddingVertical: 16,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },
    cancelButton: {
        borderWidth: 2,
    },
    saveButton: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 4,
    },
    buttonText: {
        fontSize: 16,
        fontWeight: '600',
    },
});
