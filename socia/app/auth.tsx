import React, { useState } from 'react';
import {
    StyleSheet,
    View,
    Pressable,
    Alert,
    ActivityIndicator,
} from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';
import { router } from 'expo-router';

export default function AuthScreen() {
    const colorScheme = useColorScheme();
    const [loading, setLoading] = useState(false);

    const handleGoogleSignIn = async () => {
        setLoading(true);
        try {
            // Simulate authentication process
            // In a real app, you would integrate with Google Sign-In or Firebase
            await new Promise(resolve => setTimeout(resolve, 1500));

            Alert.alert(
                'Success',
                'Authentication successful! You can now access all features.',
                [
                    {
                        text: 'Continue',
                        onPress: () => router.replace('/(tabs)'),
                    },
                ]
            );
        } catch (error) {
            Alert.alert('Error', 'Authentication failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleSkip = () => {
        router.replace('/(tabs)');
    };

    return (
        <ThemedView style={styles.container}>
            <View style={styles.content}>
                {/* Logo/Icon */}
                <View style={[
                    styles.iconContainer,
                    { backgroundColor: Colors[colorScheme ?? 'light'].tint }
                ]}>
                    <IconSymbol size={80} name="person.circle.fill" color="#fff" />
                </View>

                {/* Title */}
                <ThemedText type="title" style={styles.title}>
                    Welcome to Socia
                </ThemedText>
                <ThemedText style={styles.subtitle}>
                    Connect, share, and discover amazing content
                </ThemedText>

                {/* Features List */}
                <View style={styles.featuresList}>
                    <View style={styles.featureItem}>
                        <IconSymbol
                            size={24}
                            name="checkmark.circle.fill"
                            color={Colors[colorScheme ?? 'light'].tint}
                        />
                        <ThemedText style={styles.featureText}>
                            Browse personalized feed
                        </ThemedText>
                    </View>
                    <View style={styles.featureItem}>
                        <IconSymbol
                            size={24}
                            name="checkmark.circle.fill"
                            color={Colors[colorScheme ?? 'light'].tint}
                        />
                        <ThemedText style={styles.featureText}>
                            Discover beautiful imagery
                        </ThemedText>
                    </View>
                    <View style={styles.featureItem}>
                        <IconSymbol
                            size={24}
                            name="checkmark.circle.fill"
                            color={Colors[colorScheme ?? 'light'].tint}
                        />
                        <ThemedText style={styles.featureText}>
                            Manage your profile
                        </ThemedText>
                    </View>
                </View>

                {/* Sign In Button */}
                <Pressable
                    style={[
                        styles.signInButton,
                        {
                            backgroundColor: '#fff',
                            opacity: loading ? 0.7 : 1,
                        }
                    ]}
                    onPress={handleGoogleSignIn}
                    disabled={loading}
                >
                    {loading ? (
                        <ActivityIndicator color="#000" />
                    ) : (
                        <>
                            <View style={styles.googleIcon}>
                                <ThemedText style={styles.googleIconText}>G</ThemedText>
                            </View>
                            <ThemedText style={styles.signInButtonText}>
                                Continue with Google
                            </ThemedText>
                        </>
                    )}
                </Pressable>

                {/* Skip Button */}
                <Pressable
                    style={styles.skipButton}
                    onPress={handleSkip}
                    disabled={loading}
                >
                    <ThemedText style={[
                        styles.skipButtonText,
                        { opacity: loading ? 0.5 : 1 }
                    ]}>
                        Skip for now
                    </ThemedText>
                </Pressable>

                {/* Terms */}
                <ThemedText style={styles.termsText}>
                    By continuing, you agree to our Terms of Service and Privacy Policy
                </ThemedText>
            </View>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        flex: 1,
        paddingHorizontal: 32,
        paddingTop: 80,
        paddingBottom: 40,
        alignItems: 'center',
    },
    iconContainer: {
        width: 140,
        height: 140,
        borderRadius: 70,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 32,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.2,
        shadowRadius: 16,
        elevation: 8,
    },
    title: {
        fontSize: 36,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 12,
    },
    subtitle: {
        fontSize: 16,
        textAlign: 'center',
        opacity: 0.7,
        marginBottom: 48,
    },
    featuresList: {
        width: '100%',
        marginBottom: 48,
        gap: 16,
    },
    featureItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    featureText: {
        fontSize: 16,
        opacity: 0.9,
    },
    signInButton: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 16,
        borderRadius: 16,
        gap: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
        elevation: 5,
        marginBottom: 16,
    },
    googleIcon: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: '#4285F4',
        justifyContent: 'center',
        alignItems: 'center',
    },
    googleIconText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    signInButtonText: {
        color: '#000',
        fontSize: 16,
        fontWeight: '600',
    },
    skipButton: {
        paddingVertical: 12,
        marginBottom: 32,
    },
    skipButtonText: {
        fontSize: 16,
        opacity: 0.7,
    },
    termsText: {
        fontSize: 12,
        textAlign: 'center',
        opacity: 0.5,
        lineHeight: 18,
    },
});
