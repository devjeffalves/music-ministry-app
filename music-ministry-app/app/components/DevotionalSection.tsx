import React, { useEffect, useState } from "react";

import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ActivityIndicator,
    ScrollView,
    Platform, // <<<< NOVIDADE: Importação do Platform
} from "react-native";


interface Devotional {
    day: string;
    title: string;
    verse: string;
    text: string;
    reflection: string;
}

// ------------------------------------------------------------------
// COMPONENTE PRINCIPAL
// ------------------------------------------------------------------

const DevotionalSection: React.FC = () => {
    const [devotional, setDevotional] = useState<Devotional | null>(null);
    const [error, setError] = useState<string>("");
    const [isLoading, setIsLoading] = useState<boolean>(true);

    // LOGICA DE CONEXÃO COM API:
    // 1. Android Emulator usa '10.0.2.2' para referenciar o localhost da máquina host.
    // 2. Dispositivos reais ou iOS precisam do IP da rede local da sua máquina.
    // 3. Em produção, você usaria o domínio real.

    const getApiUrl = () => {
        // ⚠️ ATENÇÃO: Substitua 'SEU_IP_LOCAL' pelo IP da sua máquina na sua rede Wi-Fi (ex: 192.168.1.10).
        const LOCAL_NETWORK_IP = '192.168.1.77';
        const PORT = 3000;
        const ENDPOINT = '/api/devotional/today';

        if (__DEV__) { // __DEV__ é uma variável global do React Native para ambiente de desenvolvimento
            if (Platform.OS === 'android') {
                // Endereço especial para o Android Emulator acessar o localhost da máquina host.
                return `http://10.0.2.2:${PORT}${ENDPOINT}`;
            } else if (Platform.OS === 'ios') {
                // iOS Emulator pode usar 'localhost'
                return `http://localhost:${PORT}${ENDPOINT}`;
            }
            // Fallback para outros ambientes de desenvolvimento (por exemplo, dispositivo físico na mesma rede)
            return `http://${LOCAL_NETWORK_IP}:${PORT}${ENDPOINT}`;
        }

        // URL DE PRODUÇÃO FINAL (Substitua por um domínio HTTPS real)
        // return 'https://seuservicodenuvem.com/api/devotional/today';

        // Mantendo a URL de teste como fallback
        return `http://localhost:${PORT}${ENDPOINT}`;
    };

    const API_URL = getApiUrl();


    const fetchDevotional = async () => {
        setIsLoading(true);
        setError("");
        setDevotional(null);

        try {
            // Usando fetch em vez de axios, que é nativo do React Native
            const response = await fetch(API_URL);

            if (!response.ok) {
                throw new Error(`Erro de rede: ${response.status}`);
            }

            const data: Devotional = await response.json();
            setDevotional(data);
        } catch (err) {
            console.error("Erro ao carregar devocional:", err);
            // Aqui, simulo um devocional padrão caso a API esteja inacessível para evitar tela vazia
            setError("Não foi possível carregar o devocional de hoje. Verifique a conexão com a API.");
            setDevotional({
                day: 'Hoje',
                title: 'A Harmonia do Serviço',
                verse: 'Colossenses 3:23',
                text: 'Tudo o que fizerem, façam de todo o coração, como para o Senhor, e não para os homens.',
                reflection: 'Nosso ministério é um dom e deve ser vivido com excelência, reconhecendo que servimos a um propósito maior.',
            });
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchDevotional();
    }, []);

    return (
        // O View simula o 'div' container, com padding horizontal
        <View style={styles.container}>
            {/* Card de Mensagem Devocional */}
            <View style={styles.card}>
                {/* Header e Botão */}
                <View style={styles.headerContainer}>
                    <Text style={styles.headerTitle}>
                        ✨ Mensagem Devocional
                    </Text>
                    <TouchableOpacity
                        onPress={fetchDevotional}
                        style={styles.refreshButton}
                        disabled={isLoading}
                    >
                        {isLoading
                            ? <ActivityIndicator size="small" color="#FBBF24" />
                            : <Text style={styles.refreshText}>🔄 Nova</Text>
                        }
                    </TouchableOpacity>
                </View>

                {/* Conteúdo Devocional */}
                <View style={styles.contentArea}>
                    {error ? <Text style={styles.errorText}>{error}</Text> : null}

                    {isLoading && !devotional ? (
                        <View style={styles.loadingContainer}>
                            <ActivityIndicator size="large" color="#FBBF24" />
                            <Text style={styles.loadingText}>Carregando devocional...</Text>
                        </View>
                    ) : (
                        devotional ? (
                            <ScrollView style={styles.devotionalContent} contentContainerStyle={styles.scrollContent}>
                                <View style={styles.innerContentCard}>
                                    <Text style={styles.devotionalTitle}>
                                        {devotional.title}
                                    </Text>
                                    <Text style={styles.devotionalText}>{devotional.text}</Text>

                                    <Text style={styles.devotionalVerse}>{devotional.verse}</Text>

                                    {/* Linha Divisória */}
                                    <View style={styles.divider} />

                                    <Text style={styles.reflectionText}>
                                        {devotional.reflection}
                                    </Text>
                                </View>
                            </ScrollView>
                        ) : null
                    )}
                </View>

                {/* Footer */}
                <View style={styles.footerContainer}>
                    <Text style={styles.footerText}>
                        💝 Que Deus abençoe nosso ministério musical
                    </Text>
                </View>
            </View>
        </View>
    );
};

// ------------------------------------------------------------------
// STYLESHEET (Estilos adaptados do Tailwind para RN)
// ------------------------------------------------------------------

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 16, // Simula px-4
        paddingVertical: 10,
    },
    card: {
        backgroundColor: '#FFFFFF', // Cor de fundo do card
        borderRadius: 12,
        padding: 16,
        borderWidth: 1,
        borderColor: 'rgba(251, 191, 36, 0.3)', // Cor de borda âmbar suave
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 8, // Elevação para Android
    },
    headerContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#F59E0B', // Cor âmbar forte
    },
    refreshButton: {
        padding: 6,
        borderRadius: 8,
    },
    refreshText: {
        color: '#FBBF24', // Cor âmbar média
        fontSize: 14,
        fontWeight: '500',
    },
    contentArea: {
        minHeight: 200, // Garante que a área de conteúdo não colapse
        alignItems: 'center',
        justifyContent: 'center',
    },
    loadingContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 20,
    },
    loadingText: {
        marginTop: 10,
        color: '#9CA3AF',
        fontSize: 16,
    },
    errorText: {
        color: '#EF4444', // Vermelho para erro
        textAlign: 'center',
        padding: 10,
    },

    // Conteúdo Devocional
    devotionalContent: {
        maxHeight: 400, // Limita a altura do conteúdo para não estourar a tela
    },
    scrollContent: {
        paddingBottom: 10, // Espaçamento interno
    },
    innerContentCard: {
        backgroundColor: 'rgba(251, 191, 36, 0.05)', // Fundo claro âmbar
        borderColor: 'rgba(251, 191, 36, 0.3)',
        borderWidth: 1,
        borderRadius: 8,
        padding: 15,
    },
    devotionalTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#B45309', // Cor âmbar escuro
        textAlign: 'center',
        marginBottom: 8,
    },
    devotionalText: {
        fontSize: 16,
        color: '#374151', // Texto escuro principal
        lineHeight: 22,
        textAlign: 'center',
        marginBottom: 10,
    },
    devotionalVerse: {
        fontSize: 14,
        fontStyle: 'italic',
        color: '#6B7280', // Cor cinza para a referência
        textAlign: 'center',
        marginBottom: 15,
    },
    divider: {
        borderBottomColor: 'rgba(251, 191, 36, 0.2)',
        borderBottomWidth: 1,
        marginVertical: 10,
    },
    reflectionText: {
        fontSize: 15,
        color: '#B45309',
        fontWeight: '500',
        lineHeight: 22,
        textAlign: 'center',
    },

    // Footer
    footerContainer: {
        marginTop: 12,
        paddingTop: 8,
        borderTopWidth: 1,
        borderTopColor: '#E5E7EB', // Linha sutil no topo do footer
        alignItems: 'center',
    },
    footerText: {
        color: '#FBBF24',
        fontSize: 14,
        fontWeight: '500',
    },
});

export default DevotionalSection;