import React, { useState } from 'react';
import {
  IonContent,
  IonPage,
  IonButton,
  IonInput,
  IonRange,
  IonItem,
  IonLabel,
  IonCheckbox,
  IonIcon,
  IonToast,
} from '@ionic/react';
import { copyOutline } from 'ionicons/icons';

import './Home.css';

const Home: React.FC = () => {
  const [longueur, setLongueur] = useState<number>(16);
  const [majuscule, setMajuscule] = useState<boolean>(true);
  const [chiffres, setChiffres] = useState<boolean>(true);
  const [symboles, setSymboles] = useState<boolean>(true);
  const [motDePasse, setMotDePasse] = useState<string>('');
  const [animation, setAnimation] = useState<boolean>(false);
  const [copieToast, setCopieToast] = useState<boolean>(false);

  const genererMotDePasse = () => {
    const minuscules = 'abcdefghijklmnopqrstuvwxyz';
    const majuscules = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numeros = '0123456789';
    const caracteresSpeciaux = '!@#$%^&*()_+~`|}{[]:;?><,./-=\\';

    let caracteres = minuscules;
    if (majuscule) caracteres += majuscules;
    if (chiffres) caracteres += numeros;
    if (symboles) caracteres += caracteresSpeciaux;

    let mot = '';
    for (let i = 0; i < longueur; i++) {
      const index = Math.floor(Math.random() * caracteres.length);
      mot += caracteres[index];
    }

    setMotDePasse(mot);
    setAnimation(true);
    setTimeout(() => setAnimation(false), 300);
  };

  const copierMotDePasse = async () => {
    if (motDePasse) {
      await navigator.clipboard.writeText(motDePasse);
      setCopieToast(true);
    }
  };

  return (
    <IonPage>
      <IonContent className="main-container futuriste" fullscreen>
        <div className="password-box">
          <h1>My Password </h1>

          <div className="password-wrapper">
            <IonInput
              readonly
              className={`password-display ${animation ? 'pulse' : ''}`}
              value={motDePasse}
            ></IonInput>
            <IonButton fill="clear" onClick={copierMotDePasse} className="copy-button">
              <IonIcon icon={copyOutline} />
            </IonButton>
          </div>

          <IonButton expand="block" onClick={genererMotDePasse} className="generate-button">
            Générer un mot de passe
          </IonButton>

          <IonItem>
            <IonLabel>
              Longueur : <strong>{longueur}</strong>
            </IonLabel>
            <IonRange
              min={4}
              max={10}
              value={longueur}
              onIonChange={(e) => setLongueur(e.detail.value as number)}
            />
          </IonItem>

          <IonItem lines="none">
            <IonCheckbox
              slot="start"
              checked={majuscule}
              onIonChange={(e) => setMajuscule(e.detail.checked)}
            />
            <IonLabel>Inclure des majuscules</IonLabel>
          </IonItem>

          <IonItem lines="none">
            <IonCheckbox
              slot="start"
              checked={chiffres}
              onIonChange={(e) => setChiffres(e.detail.checked)}
            />
            <IonLabel>Inclure des chiffres</IonLabel>
          </IonItem>

          <IonItem lines="none">
            <IonCheckbox
              slot="start"
              checked={symboles}
              onIonChange={(e) => setSymboles(e.detail.checked)}
            />
            <IonLabel>Inclure des symboles</IonLabel>
          </IonItem>
        </div>

        <IonToast
          isOpen={copieToast}
          message="Mot de passe copié"
          duration={1500}
          onDidDismiss={() => setCopieToast(false)}
        />
      </IonContent>
    </IonPage>
  );
}

export default Home;