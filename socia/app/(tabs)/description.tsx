import React, { useState, useEffect } from 'react';
import { StyleSheet, ScrollView, ActivityIndicator, View, Pressable, Dimensions } from 'react-native';
import { Image } from 'expo-image';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';

const { width } = Dimensions.get('window');

interface ImageData {
    id: string;
    url: string;
    title: string;
    description: string;
    author: string;
    category: string;
}

// Multiple image sources for variety
const IMAGE_SOURCES = [
    { name: 'Picsum Photos', baseUrl: 'https://picsum.photos' },
    { name: 'Lorem Picsum', baseUrl: 'https://picsum.photos' },
];

export default function DescriptionScreen() {
    const colorScheme = useColorScheme();
    const [imageData, setImageData] = useState<ImageData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchImage = async () => {
        setLoading(true);
        setError(null);

        try {
            // Using Picsum Photos API with more variety
            const randomId = Math.floor(Math.random() * 1000);
            const imageUrl = `https://picsum.photos/id/${randomId}/800/600`;

            // Fetch image info from Picsum API
            const response = await fetch(`https://picsum.photos/id/${randomId}/info`);
            const data = await response.json();

            // Enhanced descriptions with more variety
            const categories = [
                'Nature & Landscape',
                'Urban Photography',
                'Abstract Art',
                'Architecture',
                'Wildlife',
                'Portrait',
                'Street Photography',
                'Minimalist',
            ];

            const descriptions = [
                `A stunning visual masterpiece captured by ${data.author}. This image showcases the beauty of photography and the art of capturing moments in time. Every detail tells a story, inviting viewers to explore the depths of creativity.`,
                `An incredible photograph that demonstrates ${data.author}'s exceptional eye for detail and composition. The interplay of light and shadow creates a mesmerizing visual experience that captivates the imagination.`,
                `This captivating image by ${data.author} invites viewers to explore its depths and appreciate the artistry behind the lens. A perfect blend of technical skill and creative vision brings this photograph to life.`,
                `A masterful composition that balances light, shadow, and subject matter perfectly. Brought to you by ${data.author}, this photograph represents the pinnacle of visual storytelling through imagery.`,
                `Experience the world through this unique perspective by ${data.author}. This photograph tells a story without words, evoking emotions and memories through its powerful visual narrative.`,
                `${data.author} presents a breathtaking view that captures the essence of the moment. The careful attention to composition and timing results in an image that resonates with viewers on multiple levels.`,
                `A remarkable piece of visual art by ${data.author} that demonstrates the power of photography to freeze time and preserve beauty. Each element works in harmony to create a cohesive and striking image.`,
                `This extraordinary photograph by ${data.author} showcases the intersection of technical excellence and artistic vision. The result is a timeless image that continues to inspire and captivate.`,
            ];

            const titles = [
                "Captured Moment",
                "Visual Poetry",
                "Through the Lens",
                "Artistic Vision",
                "Photographic Excellence",
                "Frame by Frame",
                "Light and Shadow",
                "Creative Perspective",
                "Timeless Beauty",
                "Moment in Time",
                "Visual Narrative",
                "Artistic Expression",
                "Perfect Composition",
                "Natural Wonder",
                "Urban Exploration",
            ];

            const randomCategory = categories[Math.floor(Math.random() * categories.length)];

            setImageData({
                id: data.id,
                url: data.download_url,
                title: titles[Math.floor(Math.random() * titles.length)],
                description: descriptions[Math.floor(Math.random() * descriptions.length)],
                author: data.author,
                category: randomCategory,
            });

            setLoading(false);
        } catch (err) {
            setError('Failed to load image. Please try again.');
            setLoading(false);
            console.error('Error fetching image:', err);
        }
    };

    useEffect(() => {
        fetchImage();
    }, []);

    return (
        <ThemedView style={styles.container}>
            <ThemedView style={styles.header}>
                <ThemedText type="title" style={styles.headerTitle}>Gallery</ThemedText>
                <ThemedText style={styles.headerSubtitle}>Discover beautiful imagery from around the world</ThemedText>
            </ThemedView>

            <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
                {loading ? (
                    <View style={styles.loadingContainer}>
                        <ActivityIndicator
                            size="large"
                            color={Colors[colorScheme ?? 'light'].tint}
                        />
                        <ThemedText style={styles.loadingText}>Loading beautiful image...</ThemedText>
                    </View>
                ) : error ? (
                    <View style={styles.errorContainer}>
                        <IconSymbol
                            size={64}
                            name="exclamationmark.triangle"
                            color={Colors[colorScheme ?? 'light'].icon}
                        />
                        <ThemedText style={styles.errorText}>{error}</ThemedText>
                        <Pressable
                            style={[
                                styles.retryButton,
                                { backgroundColor: Colors[colorScheme ?? 'light'].tint }
                            ]}
                            onPress={fetchImage}
                        >
                            <ThemedText style={styles.retryButtonText}>Try Again</ThemedText>
                        </Pressable>
                    </View>
                ) : imageData ? (
                    <View style={styles.content}>
                        <View style={[
                            styles.imageCard,
                            {
                                backgroundColor: colorScheme === 'dark' ? '#1a1a1a' : '#ffffff',
                                borderColor: colorScheme === 'dark' ? '#333' : '#e0e0e0',
                            }
                        ]}>
                            <Image
                                source={{ uri: imageData.url }}
                                style={styles.image}
                                contentFit="cover"
                                transition={300}
                            />

                            <View style={styles.imageOverlay}>
                                <View style={styles.badgeContainer}>
                                    <View style={styles.categoryBadge}>
                                        <IconSymbol size={14} name="tag.fill" color="#fff" />
                                        <ThemedText style={styles.badgeText}>{imageData.category}</ThemedText>
                                    </View>
                                    <View style={styles.authorBadge}>
                                        <IconSymbol size={14} name="camera.fill" color="#fff" />
                                        <ThemedText style={styles.badgeText}>{imageData.author}</ThemedText>
                                    </View>
                                </View>
                            </View>
                        </View>

                        <View style={[
                            styles.descriptionCard,
                            {
                                backgroundColor: colorScheme === 'dark' ? '#1a1a1a' : '#ffffff',
                                borderColor: colorScheme === 'dark' ? '#333' : '#e0e0e0',
                            }
                        ]}>
                            <View style={styles.titleRow}>
                                <ThemedText type="subtitle" style={styles.title}>
                                    {imageData.title}
                                </ThemedText>
                                <View style={[
                                    styles.idBadge,
                                    { backgroundColor: colorScheme === 'dark' ? '#2a2a2a' : '#f0f0f0' }
                                ]}>
                                    <ThemedText style={styles.idText}>#{imageData.id}</ThemedText>
                                </View>
                            </View>

                            <ThemedText style={styles.description}>
                                {imageData.description}
                            </ThemedText>

                            <View style={styles.metaInfo}>
                                <View style={styles.metaItem}>
                                    <IconSymbol
                                        size={18}
                                        name="person.circle.fill"
                                        color={Colors[colorScheme ?? 'light'].tint}
                                    />
                                    <View>
                                        <ThemedText style={styles.metaLabel}>Photographer</ThemedText>
                                        <ThemedText style={styles.metaValue}>{imageData.author}</ThemedText>
                                    </View>
                                </View>
                                <View style={styles.metaItem}>
                                    <IconSymbol
                                        size={18}
                                        name="square.grid.2x2.fill"
                                        color={Colors[colorScheme ?? 'light'].tint}
                                    />
                                    <View>
                                        <ThemedText style={styles.metaLabel}>Category</ThemedText>
                                        <ThemedText style={styles.metaValue}>{imageData.category}</ThemedText>
                                    </View>
                                </View>
                            </View>
                        </View>

                        <Pressable
                            style={[
                                styles.refreshButton,
                                { backgroundColor: Colors[colorScheme ?? 'light'].tint }
                            ]}
                            onPress={fetchImage}
                        >
                            <IconSymbol size={20} name="arrow.clockwise" color="#fff" />
                            <ThemedText style={styles.refreshButtonText}>Discover New Image</ThemedText>
                        </Pressable>
                    </View>
                ) : null}
            </ScrollView>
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
    headerTitle: {
        fontSize: 32,
        fontWeight: 'bold',
    },
    headerSubtitle: {
        fontSize: 14,
        opacity: 0.7,
        marginTop: 4,
    },
    scrollView: {
        flex: 1,
    },
    loadingContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 100,
    },
    loadingText: {
        marginTop: 16,
        fontSize: 16,
        opacity: 0.7,
    },
    errorContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 100,
        paddingHorizontal: 40,
    },
    errorText: {
        marginTop: 16,
        fontSize: 16,
        textAlign: 'center',
        opacity: 0.7,
    },
    retryButton: {
        marginTop: 24,
        paddingHorizontal: 32,
        paddingVertical: 12,
        borderRadius: 24,
    },
    retryButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    content: {
        paddingHorizontal: 16,
        paddingBottom: 32,
    },
    imageCard: {
        borderRadius: 20,
        overflow: 'hidden',
        borderWidth: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
        elevation: 5,
        marginBottom: 20,
    },
    image: {
        width: '100%',
        height: width * 0.75,
    },
    imageOverlay: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 16,
    },
    badgeContainer: {
        flexDirection: 'row',
        gap: 8,
        flexWrap: 'wrap',
    },
    categoryBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 16,
        gap: 4,
    },
    authorBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 16,
        gap: 4,
    },
    badgeText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: '600',
    },
    descriptionCard: {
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
    titleRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 12,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        flex: 1,
    },
    idBadge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
        marginLeft: 8,
    },
    idText: {
        fontSize: 12,
        fontWeight: '600',
        opacity: 0.7,
    },
    description: {
        fontSize: 16,
        lineHeight: 24,
        opacity: 0.8,
        marginBottom: 20,
    },
    metaInfo: {
        gap: 16,
        paddingTop: 16,
        borderTopWidth: 1,
        borderTopColor: 'rgba(128, 128, 128, 0.2)',
    },
    metaItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    metaLabel: {
        fontSize: 11,
        opacity: 0.6,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    metaValue: {
        fontSize: 14,
        fontWeight: '600',
        marginTop: 2,
    },
    refreshButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        paddingVertical: 16,
        borderRadius: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 4,
    },
    refreshButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
});
