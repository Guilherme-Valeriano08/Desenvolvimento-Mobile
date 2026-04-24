import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  FlatList, 
  TouchableOpacity, 
  SafeAreaView, 
  ActivityIndicator,
  Alert 
} from 'react-native';
import { db } from './db/client';
import { noticias, Noticia } from './db/schema/noticia';
import { eq, desc } from 'drizzle-orm';
import { useDatabase } from './hooks/useDatabase';
import NoticiaForm from './components/NoticiaForm';

export default function App() {
  const { isReady, error } = useDatabase();
  const [listaNoticias, setListaNoticias] = useState<Noticia[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingNoticia, setEditingNoticia] = useState<Noticia | null>(null);

  const fetchNoticias = async () => {
    try {
      setLoading(true);
      const result = await db.select().from(noticias).orderBy(desc(noticias.id));
      setListaNoticias(result);
    } catch (err) {
      console.error('Erro ao buscar notícias:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isReady) {
      fetchNoticias();
    }
  }, [isReady]);

  const handleAddNoticia = async (data: { titulo: string; conteudo: string; autor: string }) => {
    try {
      if (editingNoticia) {
        await db.update(noticias)
          .set(data)
          .where(eq(noticias.id, editingNoticia.id));
      } else {
        await db.insert(noticias).values({
          ...data,
          dataCriacao: new Date().toISOString(),
        });
      }
      setShowForm(false);
      setEditingNoticia(null);
      fetchNoticias();
    } catch (err) {
      Alert.alert('Erro', 'Não foi possível salvar a notícia.');
      console.error(err);
    }
  };

  const handleDelete = (id: number) => {
    Alert.alert(
      'Confirmar Exclusão',
      'Deseja realmente excluir esta notícia?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Excluir', 
          style: 'destructive',
          onPress: async () => {
            await db.delete(noticias).where(eq(noticias.id, id));
            fetchNoticias();
          }
        }
      ]
    );
  };

  const handleEdit = (noticia: Noticia) => {
    setEditingNoticia(noticia);
    setShowForm(true);
  };

  if (error) {
    return (
      <View style={styles.center}>
        <Text>Erro ao carregar banco de dados: {error.message}</Text>
      </View>
    );
  }

  if (!isReady) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Inicializando banco de dados...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Marketplace - Notícias</Text>
        {!showForm && (
          <TouchableOpacity 
            style={styles.addButton} 
            onPress={() => setShowForm(true)}
          >
            <Text style={styles.addButtonText}>+ Nova</Text>
          </TouchableOpacity>
        )}
      </View>

      {showForm ? (
        <NoticiaForm 
          onSubmit={handleAddNoticia} 
          initialData={editingNoticia}
          onCancel={() => {
            setShowForm(false);
            setEditingNoticia(null);
          }}
        />
      ) : (
        <FlatList
          data={listaNoticias}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={styles.cardContent}>
                <Text style={styles.cardTitle}>{item.titulo}</Text>
                <Text style={styles.cardAuthor}>Por: {item.autor}</Text>
                <Text style={styles.cardText} numberOfLines={3}>{item.conteudo}</Text>
                <Text style={styles.cardDate}>
                  {new Date(item.dataCriacao).toLocaleDateString('pt-BR')}
                </Text>
              </View>
              <View style={styles.cardActions}>
                <TouchableOpacity 
                  style={[styles.actionButton, styles.editButton]} 
                  onPress={() => handleEdit(item)}
                >
                  <Text style={[styles.actionButtonText, { color: '#007AFF' }]}>Editar</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[styles.actionButton, styles.deleteButton]} 
                  onPress={() => handleDelete(item.id)}
                >
                  <Text style={[styles.actionButtonText, { color: '#FF3B30' }]}>Excluir</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
          ListEmptyComponent={
            !loading ? (
              <Text style={styles.emptyText}>Nenhuma notícia cadastrada.</Text>
            ) : null
          }
          refreshing={loading}
          onRefresh={fetchNoticias}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 40,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  loadingText: {
    marginTop: 10,
    color: '#666',
  },
  addButton: {
    backgroundColor: '#34C759',
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 20,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  list: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#eee',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardContent: {
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  cardAuthor: {
    fontSize: 14,
    color: '#007AFF',
    marginBottom: 8,
  },
  cardText: {
    fontSize: 15,
    color: '#444',
    lineHeight: 20,
    marginBottom: 8,
  },
  cardDate: {
    fontSize: 12,
    color: '#999',
  },
  cardActions: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 10,
  },
  actionButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
    marginRight: 10,
  },
  editButton: {
    backgroundColor: '#E5F1FF',
  },
  deleteButton: {
    backgroundColor: '#FFE5E5',
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 50,
    color: '#999',
    fontSize: 16,
  },
});
