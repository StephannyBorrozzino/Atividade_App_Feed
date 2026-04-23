import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Image, FlatList } from 'react-native';

import * as ImagePicker from 'expo-image-picker';


/* iniciando a função padrão que será chamada na renderização padrão do aplicativo */
export default function App(){
  const [nome, setNome] = useState(""); 
  const [textPost, setTextPost] = useState(""); 
  const [foto, setFoto] = useState(null); 
  const [posts, setPosts] = useState([]);

  async function tirarFoto(){

    /* Pegar autorização do usuário para usar a camera */
    const permissao = await ImagePicker.requestCameraPermissionsAsync();

    /* Verificando se permissão foi concedida */
    if(!permissao.granted){
      alert("Permissão negada");
      return;
    }

    /* Carregando a camera */
    const resultado = await ImagePicker.launchCameraAsync();

    /* Verificando se a operação foi cancelada, caso não - salva a variavel foto */
    if(!resultado.canceled){
      setFoto(resultado.assets[0].uri);
    }

  }

  /* função para postar a foto no feed */
  function postar(){

    /* Verifica se existe nome e foto carregada */
      if(nome === "" || foto === null){
        alert("Digite o nome e tire uma foto, pequena estrela!");
        return;
      }

    /* Criando o novo Post */
      const novoPost = {
        id: Date.now().toString(),
        nome: nome,
        mensagem: textPost,
        imagem: foto
      };

      /* Salvando o post */
      setPosts([novoPost, ...posts]);

      /* Retornando as variaveis de nome e foto para seu padrão original*/
      setNome("");
      setTextPost("");
      setFoto(null);
  }

  /* */
  function renderizarItem({item}){
      return(
        <View style={styles.card}> 
          <Text style={styles.usuario}>{item.nome}</Text>
          <Text style={styles.textoPostagem}>{item.mensagem}</Text>
          <Image
            source={{uri: item.imagem}}
            style={styles.imagemFeed}
          />
        </View>
      )
  }

/* Onde ocorre a renderização */
  return (
    <View style={styles.container}> 
      <Text style={styles.titulo}>Meu Feed das Estrelas</Text> 
      <Text style={styles.mensagem}>Em uma constelação distânte... O mundo da astrologia e os mapas que desvendam o universo te esperam. Não deixe o céu esperando! ⭐</Text>
      <TextInput 
        style={styles.input}
        placeholder="Digite o seu nome estrela!"
        value={nome}
        onChangeText={setNome}
      /> 

      <TextInput 
        style={styles.input}
        placeholder="Quer falar sobre, estrelinha?"
        value={textPost}
        onChangeText={setTextPost}
      /> 

      /* Criar um Botão para tirar foto */
      <TouchableOpacity
        style={styles.botao}
        onPress={tirarFoto}
      > 
        <Text style={styles.textoBotao}>⭐  Tirar foto  ⭐</Text>
      </TouchableOpacity>

    /* Verifica se há fotos carregadas */
      {
        foto && (
          <View> 
            <Image 
              source={{uri:foto}}
              style={styles.preview}
            />
            
            <TouchableOpacity
            style={styles.botaoPostar}
            onPress={postar}
            >
              <Text style={styles.textoBotao}>Postar</Text>
            </TouchableOpacity>
          </View>
          
        )
      }

      /* Lista de Posts (feed)*/
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={renderizarItem}
      />
    </View>
  )
}

/* Inicia o StyleSheet */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    backgroundColor: "#23202F"
  },
  titulo: {
    color: "#f2f2f2",
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 50,
    marginBottom: 20
  },
  mensagem: {
    textAlign: "center",
    color: "#E7EAEB",
    fontSize: 16,
    marginBottom: 20
  },
  input: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 12
  },
  botao: {
    backgroundColor: "#243C84",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 20
  },
  textoBotao: {
    fontWeight: "bold",
    color: "#f2f2f2"
  },
  preview: {
    width: "100%",
    height: 240,
    borderRadius: 10,
    marginBottom: 15
  },
  botaoPostar: {
    backgroundColor: "#6B1CA7",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 20
  },
  card: {
    backgroundColor: "#f2f2f2",
    padding: 10,
    borderRadius: 10,
    marginBottom: 15
  },
  usuario: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10
  },
  imagemFeed: {
    width: "100%",
    height: 270,
    borderRadius: 10
  },
  textoPostagem: {
    fontSize: 16,
    marginBottom: 10
  }
})