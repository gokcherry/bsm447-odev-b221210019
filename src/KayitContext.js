import { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ANAHTAR = 'kaydedilenOyunlar';

// Kaydedilen oyunları bütün ekranlarla paylaşmak için Context
const KayitContext = createContext();

export function KayitProvider({ children }) {
  const [kayitlar, setKayitlar] = useState([]);
  const [yuklendi, setYuklendi] = useState(false);

  // Uygulama açılınca kayıtları telefondan oku
  useEffect(() => {
    AsyncStorage.getItem(ANAHTAR).then((veri) => {
      if (veri !== null) {
        setKayitlar(JSON.parse(veri));
      }
      setYuklendi(true);
    });
  }, []);

  // Kayıtlar her değiştiğinde telefona yaz
  useEffect(() => {
    if (yuklendi) {
      AsyncStorage.setItem(ANAHTAR, JSON.stringify(kayitlar));
    }
  }, [kayitlar, yuklendi]);

  const kaydet = (oyun) => setKayitlar([...kayitlar, oyun]);
  const cikar = (id) => setKayitlar(kayitlar.filter((o) => o.id !== id));
  const kayitliMi = (id) => kayitlar.some((o) => o.id === id);

  return (
    <KayitContext.Provider value={{ kayitlar, kaydet, cikar, kayitliMi }}>
      {children}
    </KayitContext.Provider>
  );
}

export function useKayitlar() {
  return useContext(KayitContext);
}
